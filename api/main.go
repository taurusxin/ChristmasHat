package main

import (
	"context"
	"encoding/json"
	"log"
	"net"
	"net/http"
	"os"
	"os/signal"
	"strconv"
	"strings"
	"syscall"
	"time"

	"github.com/gorilla/websocket"
)

type Config struct {
	Port           string
	DataFile       string
	InitialCount   int64
	AllowedOrigins []string
	TrustProxy     bool
}

func loadConfig() Config {
	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "8080"
	}

	dataFile := strings.TrimSpace(os.Getenv("DATA_FILE"))
	if dataFile == "" {
		dataFile = "./data/counter.json"
	}

	var initialCount int64
	if raw := strings.TrimSpace(os.Getenv("INITIAL_COUNT")); raw != "" {
		if parsed, err := strconv.ParseInt(raw, 10, 64); err == nil && parsed >= 0 {
			initialCount = parsed
		}
	}

	originsRaw := strings.TrimSpace(os.Getenv("ALLOWED_ORIGINS"))
	var allowedOrigins []string
	if originsRaw == "" || originsRaw == "*" {
		allowedOrigins = []string{"*"}
	} else {
		for _, part := range strings.Split(originsRaw, ",") {
			if trimmed := strings.TrimSpace(part); trimmed != "" {
				allowedOrigins = append(allowedOrigins, trimmed)
			}
		}
	}

	trustProxy := true
	if raw := strings.TrimSpace(os.Getenv("TRUST_PROXY")); strings.EqualFold(raw, "false") || raw == "0" {
		trustProxy = false
	}

	return Config{
		Port:           port,
		DataFile:       dataFile,
		InitialCount:   initialCount,
		AllowedOrigins: allowedOrigins,
		TrustProxy:     trustProxy,
	}
}

type Server struct {
	cfg     Config
	store   *CounterStore
	hub     *Hub
	limiter *RateLimiter
	upgrader websocket.Upgrader
}

func NewServer(cfg Config, store *CounterStore, hub *Hub, limiter *RateLimiter) *Server {
	s := &Server{
		cfg:     cfg,
		store:   store,
		hub:     hub,
		limiter: limiter,
	}
	s.upgrader = websocket.Upgrader{
		ReadBufferSize:  1024,
		WriteBufferSize: 1024,
		CheckOrigin: func(r *http.Request) bool {
			return s.isOriginAllowed(r.Header.Get("Origin"))
		},
	}
	return s
}

func (s *Server) isOriginAllowed(origin string) bool {
	if origin == "" {
		return true
	}
	for _, allowed := range s.cfg.AllowedOrigins {
		if allowed == "*" || strings.EqualFold(allowed, origin) {
			return true
		}
	}
	return false
}

func (s *Server) withCORS(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if origin != "" && s.isOriginAllowed(origin) {
			if len(s.cfg.AllowedOrigins) == 1 && s.cfg.AllowedOrigins[0] == "*" {
				w.Header().Set("Access-Control-Allow-Origin", "*")
			} else {
				w.Header().Set("Access-Control-Allow-Origin", origin)
				w.Header().Set("Vary", "Origin")
			}
		}
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next(w, r)
	}
}

func (s *Server) clientIP(r *http.Request) string {
	if s.cfg.TrustProxy {
		if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
			if first := strings.TrimSpace(strings.Split(xff, ",")[0]); first != "" {
				return first
			}
		}
		if xri := strings.TrimSpace(r.Header.Get("X-Real-IP")); xri != "" {
			return xri
		}
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

type countResponse struct {
	Count     int64     `json:"count"`
	Online    int       `json:"online"`
	UpdatedAt time.Time `json:"updatedAt"`
}

func writeJSON(w http.ResponseWriter, status int, payload any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(payload)
}

func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"status": "ok",
		"online": s.hub.OnlineCount(),
	})
}

func (s *Server) handleGetCount(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}
	snap := s.store.Snapshot()
	writeJSON(w, http.StatusOK, countResponse{
		Count:     snap.Count,
		Online:    s.hub.OnlineCount(),
		UpdatedAt: snap.UpdatedAt,
	})
}

func (s *Server) handleIncrement(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		w.WriteHeader(http.StatusMethodNotAllowed)
		return
	}

	if s.limiter != nil && !s.limiter.Allow(s.clientIP(r)) {
		writeJSON(w, http.StatusTooManyRequests, map[string]string{
			"error": "rate limit exceeded",
		})
		return
	}

	snap := s.store.Increment(1)
	s.hub.BroadcastIncrement(snap, 1)

	writeJSON(w, http.StatusOK, countResponse{
		Count:     snap.Count,
		Online:    s.hub.OnlineCount(),
		UpdatedAt: snap.UpdatedAt,
	})
}

func (s *Server) handleWebSocket(w http.ResponseWriter, r *http.Request) {
	conn, err := s.upgrader.Upgrade(w, r, nil)
	if err != nil {
		log.Printf("[ws] upgrade failed: %v", err)
		return
	}
	s.hub.Register(conn)
}

func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/v1/hat/health", s.withCORS(s.handleHealth))
	mux.HandleFunc("/api/v1/hat/count", s.withCORS(s.handleGetCount))
	mux.HandleFunc("/api/v1/hat/increment", s.withCORS(s.handleIncrement))
	mux.HandleFunc("/api/v1/hat/ws", s.handleWebSocket)
	return mux
}

func main() {
	cfg := loadConfig()

	store, err := NewCounterStore(cfg.DataFile, cfg.InitialCount, 500*time.Millisecond)
	if err != nil {
		log.Fatalf("[main] failed to initialize store: %v", err)
	}
	defer func() {
		if err := store.Close(); err != nil {
			log.Printf("[main] failed to flush store on shutdown: %v", err)
		}
	}()

	hub := NewHub(store)
	limiter := NewRateLimiter(30, time.Minute)
	defer limiter.Close()

	srv := NewServer(cfg, store, hub, limiter)
	httpServer := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 10 * time.Second,
	}

	go func() {
		log.Printf("[main] ChristmasHat counter API listening on :%s (data: %s, current count: %d)",
			cfg.Port, cfg.DataFile, store.Snapshot().Count)
		if err := httpServer.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("[main] listen error: %v", err)
		}
	}()

	sigCh := make(chan os.Signal, 1)
	signal.Notify(sigCh, syscall.SIGINT, syscall.SIGTERM)
	<-sigCh

	log.Println("[main] shutting down gracefully...")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	hub.CloseAll()
	if err := httpServer.Shutdown(ctx); err != nil {
		log.Printf("[main] server shutdown error: %v", err)
	}
	if err := store.Close(); err != nil {
		log.Printf("[main] final store flush error: %v", err)
	}
	log.Println("[main] shutdown complete")
}
