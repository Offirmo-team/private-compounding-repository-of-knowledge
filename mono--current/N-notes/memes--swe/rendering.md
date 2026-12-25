

| Mode | HTML generated | Per-request server work | Freshness | Initial load | Best for | Main trade-off |
|---|---|---:|---|---|---|---|
| **CSR** | In browser | ❌ | 🟢 Live | 🔴 Usually slower | Apps, dashboards, highly interactive/private UI | Little/no useful HTML until JS runs |
| **SSR** | On every request | ✅ High | 🟢 Live | 🟢 Fast HTML | Personalized/dynamic pages | Server compute + latency every request |
| **SSG** | At build time | ❌ | 🔴 Build-time snapshot | 🟢 Excellent | Docs, marketing, mostly-static content | Content becomes stale until rebuild |
| **ISR** | Build time + periodically/on demand | 🟡 Occasionally | 🟡 Near-fresh | 🟢 Excellent | Content sites, product/catalog pages | Cache invalidation/regeneration complexity |
| **PPR** | Static shell ahead of time + dynamic parts later | 🟡 Partial | 🟢/🟡 Mixed | 🟢 Excellent | Pages mixing static + dynamic content | More complex rendering model |



```
                    WHEN IS HTML GENERATED?

CSR       Browser
            │
            └── request → JS → render

SSR       Request
            │
            └── request → server render → HTML

SSG       Build
            │
            └── render → static HTML ─────→ request

ISR       Build                       Later
            │                           │
            └── static HTML ← regenerate
                       │
                       └──────────────→ request

PPR       Build                         Request
            │                              │
            ├── static shell ──────────────┤
            │                              └── dynamic parts
            └──────────────────────────────→ browser
```
