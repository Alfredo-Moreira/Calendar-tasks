# Mobile-First Design

This app is **mobile-first**. Household members will primarily interact with it on their phones — checking today's schedule, completing tasks, or glancing at the week ahead. Desktop and tablet are secondary viewports that receive a progressively enhanced layout.

## Design Guidelines

| Principle | Implementation |
|-----------|---------------|
| **Touch targets** | Minimum 44x44px tap areas on all interactive elements |
| **Thumb-zone navigation** | Primary actions and navigation anchored to the bottom of the screen |
| **Single-column layouts** | Content stacks vertically on mobile; multi-column grids only activate at `md` (768px+) breakpoints |
| **Progressive disclosure** | Show summaries by default, expand detail on tap — avoid information overload on small screens |
| **Responsive typography** | Base font sizes optimized for mobile readability, scaled up with Tailwind's `sm`/`md`/`lg` utilities |
| **Minimal input** | Favor taps over typing — toggle switches, date pickers, and pre-filled selects where possible |
| **Offline awareness** | Graceful degradation when connectivity is spotty — show cached data and queue task completions |

## Tailwind Breakpoint Strategy

All styles are written **mobile-first** (no prefix = mobile). Larger breakpoints layer on additional layout:

```
Default (0px+)   → Single column, stacked layout, bottom nav
sm (640px+)      → Minor spacing/font adjustments
md (768px+)      → Two-column layouts, side-by-side panels
lg (1024px+)     → Full desktop layout, sidebar navigation
xl (1280px+)     → Max-width container, expanded calendar grid
```

## Responsive Layout per Page

| Page | Mobile | Tablet (md+) | Desktop (lg+) |
|------|--------|-------------|----------------|
| Dashboard | Stacked cards: today's events → tasks | Two-column: events left, tasks right | Sidebar nav + two-column content |
| Calendar | Day view default, swipe to navigate | Week view default | Month view with day detail panel |
| Tasks | Full-width task cards, swipe to complete | Two-column grouped by assignee | Three-column kanban-style option |
| Settings | Stacked form sections | Side nav + form panel | Same as tablet |
| Kiosk | Same as mobile with larger touch targets | Full-screen tab views | N/A (kiosk targets tablets) |

## PWA as the Distribution Strategy

There are **no native apps**. The PWA is the only mobile experience. This means it must feel native — installable from the browser, full-screen with no address bar, and responsive enough that users never miss a native app.

| PWA Capability | Purpose |
|----------------|---------|
| `display: standalone` | Hides browser chrome for a native feel |
| Home screen install prompt | Primary onboarding step after first login |
| Service worker | Cache static assets for fast loads and basic offline support |
| `theme_color` / `background_color` | Match splash screen and status bar to app branding |
| App icons (192px, 512px) | Crisp home screen icons on all devices |

### manifest.json

```json
{
  "name": "Household Calendar",
  "short_name": "HouseCal",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#ffffff",
  "background_color": "#ffffff",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```
