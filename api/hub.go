package main

import (
	"encoding/json"
	"log"
	"sync"
	"time"

	"github.com/gorilla/websocket"
)

const (
	wsWriteWait  = 10 * time.Second
	wsPongWait   = 60 * time.Second
	wsPingPeriod = 30 * time.Second
	wsMaxMsgSize = 512
)

// WSMessage is broadcast over WebSocket on init, increment, or online count changes.
type WSMessage struct {
	Type      string    `json:"type"`
	Count     int64     `json:"count"`
	Delta     int64     `json:"delta,omitempty"`
	Online    int       `json:"online"`
	UpdatedAt time.Time `json:"updatedAt"`
}

type wsClient struct {
	hub  *Hub
	conn *websocket.Conn
	send chan []byte
}

// Hub maintains active WebSocket connections and broadcasts counter updates in real time.
type Hub struct {
	mu      sync.RWMutex
	clients map[*wsClient]struct{}
	store   *CounterStore
}

func NewHub(store *CounterStore) *Hub {
	return &Hub{
		clients: make(map[*wsClient]struct{}),
		store:   store,
	}
}

func (h *Hub) OnlineCount() int {
	h.mu.RLock()
	defer h.mu.RUnlock()
	return len(h.clients)
}

func (h *Hub) Register(conn *websocket.Conn) *wsClient {
	client := &wsClient{
		hub:  h,
		conn: conn,
		send: make(chan []byte, 32),
	}

	h.mu.Lock()
	h.clients[client] = struct{}{}
	online := len(h.clients)
	h.mu.Unlock()

	snap := h.store.Snapshot()
	// Send initial snapshot directly to the newly connected client.
	if payload, err := json.Marshal(WSMessage{
		Type:      "init",
		Count:     snap.Count,
		Online:    online,
		UpdatedAt: snap.UpdatedAt,
	}); err == nil {
		select {
		case client.send <- payload:
		default:
		}
	}

	// Notify other clients about updated online viewer count.
	h.broadcastExcept(WSMessage{
		Type:      "online",
		Count:     snap.Count,
		Online:    online,
		UpdatedAt: snap.UpdatedAt,
	}, client)

	go client.writePump()
	go client.readPump()

	return client
}

func (h *Hub) unregister(client *wsClient) {
	h.mu.Lock()
	if _, ok := h.clients[client]; !ok {
		h.mu.Unlock()
		return
	}
	delete(h.clients, client)
	close(client.send)
	online := len(h.clients)
	h.mu.Unlock()

	snap := h.store.Snapshot()
	h.Broadcast(WSMessage{
		Type:      "online",
		Count:     snap.Count,
		Online:    online,
		UpdatedAt: snap.UpdatedAt,
	})
}

func (h *Hub) BroadcastIncrement(snap CounterSnapshot, delta int64) {
	h.Broadcast(WSMessage{
		Type:      "increment",
		Count:     snap.Count,
		Delta:     delta,
		Online:    h.OnlineCount(),
		UpdatedAt: snap.UpdatedAt,
	})
}

func (h *Hub) Broadcast(msg WSMessage) {
	h.broadcastExcept(msg, nil)
}

func (h *Hub) broadcastExcept(msg WSMessage, exclude *wsClient) {
	payload, err := json.Marshal(msg)
	if err != nil {
		log.Printf("[hub] marshal error: %v", err)
		return
	}

	var slowClients []*wsClient

	h.mu.RLock()
	for client := range h.clients {
		if client == exclude {
			continue
		}
		select {
		case client.send <- payload:
		default:
			slowClients = append(slowClients, client)
		}
	}
	h.mu.RUnlock()

	for _, client := range slowClients {
		_ = client.conn.Close()
		h.unregister(client)
	}
}

// CloseAll gracefully closes all active WebSocket connections during server shutdown.
func (h *Hub) CloseAll() {
	h.mu.Lock()
	clients := make([]*wsClient, 0, len(h.clients))
	for c := range h.clients {
		clients = append(clients, c)
		delete(h.clients, c)
		close(c.send)
	}
	h.mu.Unlock()

	for _, c := range clients {
		_ = c.conn.WriteControl(
			websocket.CloseMessage,
			websocket.FormatCloseMessage(websocket.CloseGoingAway, "server shutting down"),
			time.Now().Add(time.Second),
		)
		_ = c.conn.Close()
	}
}

func (c *wsClient) readPump() {
	defer func() {
		c.hub.unregister(c)
		_ = c.conn.Close()
	}()

	c.conn.SetReadLimit(wsMaxMsgSize)
	_ = c.conn.SetReadDeadline(time.Now().Add(wsPongWait))
	c.conn.SetPongHandler(func(string) error {
		return c.conn.SetReadDeadline(time.Now().Add(wsPongWait))
	})

	for {
		// Clients don't need to send data; read loop handles ping/pong and disconnect detection.
		if _, _, err := c.conn.ReadMessage(); err != nil {
			break
		}
	}
}

func (c *wsClient) writePump() {
	ticker := time.NewTicker(wsPingPeriod)
	defer func() {
		ticker.Stop()
		_ = c.conn.Close()
	}()

	for {
		select {
		case message, ok := <-c.send:
			_ = c.conn.SetWriteDeadline(time.Now().Add(wsWriteWait))
			if !ok {
				_ = c.conn.WriteMessage(websocket.CloseMessage, []byte{})
				return
			}
			if err := c.conn.WriteMessage(websocket.TextMessage, message); err != nil {
				return
			}
		case <-ticker.C:
			_ = c.conn.SetWriteDeadline(time.Now().Add(wsWriteWait))
			if err := c.conn.WriteMessage(websocket.PingMessage, nil); err != nil {
				return
			}
		}
	}
}
