package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/gorilla/websocket"
)

func TestCounterStorePersistenceAndConcurrency(t *testing.T) {
	dataFile := filepath.Join(t.TempDir(), "counter.json")

	store, err := NewCounterStore(dataFile, 100, 20*time.Millisecond)
	if err != nil {
		t.Fatalf("NewCounterStore failed: %v", err)
	}
	if got := store.Snapshot().Count; got != 100 {
		t.Fatalf("expected initial count 100, got %d", got)
	}

	// Concurrent increments
	const workers = 20
	const perWorker = 25
	var wg sync.WaitGroup
	wg.Add(workers)
	for i := 0; i < workers; i++ {
		go func() {
			defer wg.Done()
			for j := 0; j < perWorker; j++ {
				store.Increment(1)
			}
		}()
	}
	wg.Wait()

	if err := store.Close(); err != nil {
		t.Fatalf("store.Close failed: %v", err)
	}

	// Reload from disk to verify atomic persistence
	reloaded, err := NewCounterStore(dataFile, 0, 20*time.Millisecond)
	if err != nil {
		t.Fatalf("reload NewCounterStore failed: %v", err)
	}
	defer func() { _ = reloaded.Close() }()

	want := int64(100 + workers*perWorker)
	if got := reloaded.Snapshot().Count; got != want {
		t.Fatalf("expected persisted count %d, got %d", want, got)
	}
}

func TestHTTPAndWebSocketBroadcast(t *testing.T) {
	dataFile := filepath.Join(t.TempDir(), "counter.json")
	store, err := NewCounterStore(dataFile, 42, 20*time.Millisecond)
	if err != nil {
		t.Fatalf("NewCounterStore failed: %v", err)
	}
	defer func() { _ = store.Close() }()

	hub := NewHub(store)
	defer hub.CloseAll()

	limiter := NewRateLimiter(5, time.Minute)
	defer limiter.Close()

	cfg := Config{
		AllowedOrigins: []string{"*"},
		TrustProxy:     true,
	}
	srv := NewServer(cfg, store, hub, limiter)
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	// 1. Check GET /api/v1/hat/count
	resp, err := http.Get(ts.URL + "/api/v1/hat/count")
	if err != nil {
		t.Fatalf("GET count failed: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200, got %d", resp.StatusCode)
	}
	var initial countResponse
	if err := json.NewDecoder(resp.Body).Decode(&initial); err != nil {
		t.Fatalf("decode failed: %v", err)
	}
	if initial.Count != 42 {
		t.Fatalf("expected count 42, got %d", initial.Count)
	}

	// 2. Connect WebSocket to /api/v1/hat/ws
	wsURL := "ws" + strings.TrimPrefix(ts.URL, "http") + "/api/v1/hat/ws"
	conn, _, err := websocket.DefaultDialer.Dial(wsURL, nil)
	if err != nil {
		t.Fatalf("WS dial failed: %v", err)
	}
	defer conn.Close()

	_ = conn.SetReadDeadline(time.Now().Add(3 * time.Second))
	var initMsg WSMessage
	if err := conn.ReadJSON(&initMsg); err != nil {
		t.Fatalf("read init WS message failed: %v", err)
	}
	if initMsg.Type != "init" || initMsg.Count != 42 || initMsg.Online != 1 {
		t.Fatalf("unexpected init WS message: %+v", initMsg)
	}

	// 3. POST /api/v1/hat/increment and verify WS broadcast
	incResp, err := http.Post(ts.URL+"/api/v1/hat/increment", "application/json", nil)
	if err != nil {
		t.Fatalf("POST increment failed: %v", err)
	}
	incResp.Body.Close()
	if incResp.StatusCode != http.StatusOK {
		t.Fatalf("expected 200 on increment, got %d", incResp.StatusCode)
	}

	_ = conn.SetReadDeadline(time.Now().Add(3 * time.Second))
	var incMsg WSMessage
	if err := conn.ReadJSON(&incMsg); err != nil {
		t.Fatalf("read increment WS message failed: %v", err)
	}
	if incMsg.Type != "increment" || incMsg.Count != 43 || incMsg.Delta != 1 {
		t.Fatalf("unexpected increment WS message: %+v", incMsg)
	}

	// 4. Verify rate limiter kicks in after 5 total increments
	for i := 0; i < 4; i++ {
		r, err := http.Post(ts.URL+"/api/v1/hat/increment", "application/json", nil)
		if err != nil {
			t.Fatalf("increment %d failed: %v", i, err)
		}
		r.Body.Close()
		if r.StatusCode != http.StatusOK {
			t.Fatalf("expected 200 on hit %d, got %d", i+2, r.StatusCode)
		}
	}

	blockedResp, err := http.Post(ts.URL+"/api/v1/hat/increment", "application/json", nil)
	if err != nil {
		t.Fatalf("rate-limited request failed: %v", err)
	}
	blockedResp.Body.Close()
	if blockedResp.StatusCode != http.StatusTooManyRequests {
		t.Fatalf("expected 429 on 6th hit, got %d", blockedResp.StatusCode)
	}
}
