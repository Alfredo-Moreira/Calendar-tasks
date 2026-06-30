# Kiosk Mode

A touch-friendly, display-optimized mode designed for shared household screens (e.g., a tablet on the kitchen wall). Kiosk mode strips the UI down to three swipeable views with minimal interaction — only task completion is allowed.

## Activation Flow

```mermaid
sequenceDiagram
    participant H as Head of Household
    participant App as Next.js App
    participant DB as MongoDB
    participant D as Display Device

    H->>D: Signs into app on device
    H->>App: Navigates to Settings → Enable Kiosk Mode
    App->>DB: Create kiosk session (householdId, activatedBy, deviceToken)
    App->>D: Redirect to /kiosk
    D->>D: Kiosk mode active (locked UI)

    Note over D,App: Navigation is locked — exiting kiosk forces re-auth

    D->>App: User attempts to leave /kiosk
    App->>App: Destroy session, redirect to /login
    H->>D: Must re-authenticate to regain full access
```

## Kiosk Views

The kiosk UI is a full-screen, tab-based layout with three swipeable views. Navigation uses large touch-friendly tabs at the bottom.

| View | Content | Allowed Interactions |
|------|---------|---------------------|
| **Dashboard** | Today's agenda summary — upcoming events + pending tasks | View only |
| **Calendar** | Weekly/daily calendar view with all synced members' events | View only, swipe to change day/week |
| **Tasks** | Household task list grouped by assignee | Mark tasks as completed |

## Kiosk Routes

| Page | Route | Description |
|------|-------|-------------|
| Kiosk Dashboard | `/kiosk` | Today's agenda summary |
| Kiosk Calendar | `/kiosk/calendar` | Weekly/daily calendar view |
| Kiosk Tasks | `/kiosk/tasks` | Task list with complete buttons |

## Key Behaviors

- **No navigation outside kiosk** — the app shell hides the header, settings, sidebar, and browser chrome hints (via `manifest.json` for PWA standalone mode).
- **Exit = forced re-auth** — any attempt to navigate away from `/kiosk/*` routes (back button, URL change, tab close + reopen) destroys the kiosk session and redirects to `/login`. The head must sign in again to re-enable kiosk or access the full app.
- **No timeout** — the kiosk session persists indefinitely until explicitly exited.
- **Touch-optimized** — larger tap targets, no hover states, swipe gestures for view switching.
- **Auto-refresh** — the kiosk polls for updated data on a short interval (e.g., every 5 minutes) to stay current without a manual refresh.

## Data Model

```mermaid
erDiagram
    KIOSK_SESSION {
        ObjectId _id
        ObjectId householdId
        ObjectId activatedBy
        String deviceToken
        Boolean active
        Date createdAt
    }

    HOUSEHOLD ||--o{ KIOSK_SESSION : "has kiosk sessions"
    USER ||--o{ KIOSK_SESSION : "activated by"
```

## Implementation Details

- **Middleware guard** — Next.js middleware checks for a valid `kiosk_session` cookie on all `/kiosk/*` routes. If missing or invalid, redirect to `/login`.
- **Exit trap** — a `beforeunload` listener warns on tab close. On route change outside `/kiosk/*`, middleware destroys the session server-side and clears the cookie.
- **PWA support** — a `manifest.json` entry with `"display": "standalone"` allows the kiosk to run as a full-screen app when added to a tablet home screen, hiding browser UI entirely.
