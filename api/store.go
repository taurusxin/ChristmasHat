package main

import (
	"encoding/json"
	"errors"
	"log"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// CounterSnapshot represents the persisted state on disk and in API responses.
type CounterSnapshot struct {
	Count     int64     `json:"count"`
	UpdatedAt time.Time `json:"updatedAt"`
}

// CounterStore manages the in-memory counter with debounced atomic JSON persistence.
type CounterStore struct {
	mu           sync.RWMutex
	filePath     string
	count        int64
	updatedAt    time.Time
	dirty        bool
	flushDelay   time.Duration
	flushTimer   *time.Timer
	stopCh       chan struct{}
	flushNowCh   chan chan error
	closed       bool
}

// NewCounterStore loads existing state from filePath (or seeds initialCount if not found).
func NewCounterStore(filePath string, initialCount int64, flushDelay time.Duration) (*CounterStore, error) {
	if flushDelay <= 0 {
		flushDelay = 500 * time.Millisecond
	}

	dir := filepath.Dir(filePath)
	if dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return nil, err
		}
	}

	s := &CounterStore{
		filePath:   filePath,
		count:      initialCount,
		updatedAt:  time.Now().UTC(),
		flushDelay: flushDelay,
		stopCh:     make(chan struct{}),
		flushNowCh: make(chan chan error, 1),
	}

	if err := s.load(); err != nil {
		return nil, err
	}

	go s.flushLoop()
	return s, nil
}

func (s *CounterStore) load() error {
	data, err := os.ReadFile(s.filePath)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			// Persist initial seed file so operators can see where data is stored.
			return s.writeAtomically(CounterSnapshot{
				Count:     s.count,
				UpdatedAt: s.updatedAt,
			})
		}
		return err
	}

	var snap CounterSnapshot
	if err := json.Unmarshal(data, &snap); err != nil {
		return err
	}

	s.count = snap.Count
	if snap.UpdatedAt.IsZero() {
		s.updatedAt = time.Now().UTC()
	} else {
		s.updatedAt = snap.UpdatedAt
	}
	return nil
}

// Snapshot returns the current counter value and timestamp.
func (s *CounterStore) Snapshot() CounterSnapshot {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return CounterSnapshot{
		Count:     s.count,
		UpdatedAt: s.updatedAt,
	}
}

// Increment atomically adds delta (typically 1) and schedules an atomic disk flush.
func (s *CounterStore) Increment(delta int64) CounterSnapshot {
	if delta <= 0 {
		delta = 1
	}

	s.mu.Lock()
	s.count += delta
	s.updatedAt = time.Now().UTC()
	s.dirty = true
	snap := CounterSnapshot{
		Count:     s.count,
		UpdatedAt: s.updatedAt,
	}

	if !s.closed {
		if s.flushTimer == nil {
			s.flushTimer = time.AfterFunc(s.flushDelay, func() {
				if err := s.flushIfDirty(); err != nil {
					log.Printf("[store] debounced flush error: %v", err)
				}
			})
		}
	}
	s.mu.Unlock()

	return snap
}

func (s *CounterStore) flushLoop() {
	ticker := time.NewTicker(30 * time.Second)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			if err := s.flushIfDirty(); err != nil {
				log.Printf("[store] periodic flush error: %v", err)
			}
		case done := <-s.flushNowCh:
			done <- s.flushIfDirty()
		case <-s.stopCh:
			return
		}
	}
}

func (s *CounterStore) flushIfDirty() error {
	s.mu.Lock()
	if s.flushTimer != nil {
		s.flushTimer.Stop()
		s.flushTimer = nil
	}
	if !s.dirty {
		s.mu.Unlock()
		return nil
	}
	snap := CounterSnapshot{
		Count:     s.count,
		UpdatedAt: s.updatedAt,
	}
	s.dirty = false
	s.mu.Unlock()

	if err := s.writeAtomically(snap); err != nil {
		// Restore dirty flag so the next cycle retries persistence.
		s.mu.Lock()
		s.dirty = true
		s.mu.Unlock()
		return err
	}
	return nil
}

func (s *CounterStore) writeAtomically(snap CounterSnapshot) error {
	payload, err := json.MarshalIndent(snap, "", "  ")
	if err != nil {
		return err
	}
	payload = append(payload, '\n')

	tmpPath := s.filePath + ".tmp"
	f, err := os.OpenFile(tmpPath, os.O_WRONLY|os.O_CREATE|os.O_TRUNC, 0o644)
	if err != nil {
		return err
	}

	if _, err := f.Write(payload); err != nil {
		_ = f.Close()
		_ = os.Remove(tmpPath)
		return err
	}
	if err := f.Sync(); err != nil {
		_ = f.Close()
		_ = os.Remove(tmpPath)
		return err
	}
	if err := f.Close(); err != nil {
		_ = os.Remove(tmpPath)
		return err
	}

	return os.Rename(tmpPath, s.filePath)
}

// Close flushes any pending dirty state to disk and stops background routines.
func (s *CounterStore) Close() error {
	s.mu.Lock()
	if s.closed {
		s.mu.Unlock()
		return nil
	}
	s.closed = true
	if s.flushTimer != nil {
		s.flushTimer.Stop()
		s.flushTimer = nil
	}
	s.mu.Unlock()

	err := s.flushIfDirty()
	close(s.stopCh)
	return err
}
