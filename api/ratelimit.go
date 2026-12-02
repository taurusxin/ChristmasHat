package main

import (
	"sync"
	"time"
)

// RateLimiter implements a lightweight per-IP sliding-window limiter.
type RateLimiter struct {
	mu       sync.Mutex
	window   time.Duration
	maxHits  int
	records  map[string][]time.Time
	stopCh   chan struct{}
}

func NewRateLimiter(maxHits int, window time.Duration) *RateLimiter {
	rl := &RateLimiter{
		window:  window,
		maxHits: maxHits,
		records: make(map[string][]time.Time),
		stopCh:  make(chan struct{}),
	}
	go rl.cleanupLoop()
	return rl
}

func (rl *RateLimiter) Allow(key string) bool {
	now := time.Now()
	cutoff := now.Add(-rl.window)

	rl.mu.Lock()
	defer rl.mu.Unlock()

	hits := rl.records[key]
	kept := hits[:0]
	for _, ts := range hits {
		if ts.After(cutoff) {
			kept = append(kept, ts)
		}
	}

	if len(kept) >= rl.maxHits {
		rl.records[key] = kept
		return false
	}

	rl.records[key] = append(kept, now)
	return true
}

func (rl *RateLimiter) cleanupLoop() {
	ticker := time.NewTicker(5 * time.Minute)
	defer ticker.Stop()

	for {
		select {
		case <-ticker.C:
			cutoff := time.Now().Add(-rl.window)
			rl.mu.Lock()
			for k, hits := range rl.records {
				kept := hits[:0]
				for _, ts := range hits {
					if ts.After(cutoff) {
						kept = append(kept, ts)
					}
				}
				if len(kept) == 0 {
					delete(rl.records, k)
				} else {
					rl.records[k] = kept
				}
			}
			rl.mu.Unlock()
		case <-rl.stopCh:
			return
		}
	}
}

func (rl *RateLimiter) Close() {
	close(rl.stopCh)
}
