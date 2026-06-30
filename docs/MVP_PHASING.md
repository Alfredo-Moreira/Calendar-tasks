# MVP Phasing

## Phase 1 — Core (MVP)

The minimum to make the app usable for a single household.

| Feature | Details |
|---------|---------|
| Google OAuth login | Sign in, create household |
| Household creation | Name, first head of household |
| Member management | Add/remove members (all types), promote to head |
| Calendar sync | Connect Google Calendar, daily + manual sync, read-only |
| Calendar view | Mobile-first day/week view with auto color coding per member |
| Task CRUD | Create, edit, delete, assign, complete tasks (title, assignee, status, due date, priority, category, description) |
| Task list view | Filterable by assignee, status, priority |
| Dashboard | Today's agenda + upcoming tasks summary |
| Invite flow | Email invite for adults with calendar sync |
| Vercel Cron | Daily sync + cleanup jobs |
| PWA | Installable, standalone mode, basic service worker |
| Mobile-first UI | Tailwind responsive layouts, bottom nav |

## Phase 2 — Kiosk & Notifications

| Feature | Details |
|---------|---------|
| Kiosk mode | Activate from settings, locked UI, exit re-auth, three swipeable views |
| Push notifications | Task assignment, task completion, event reminders |
| Notification preferences | Per-user toggles for notification types |

## Phase 3 — Polish & Reliability

| Feature | Details |
|---------|---------|
| Error boundaries | Graceful failure isolation per page section |
| Monitoring & logging | Structured logs, health endpoint, Sentry integration |
| Testing suite | Unit, component, integration, E2E with CI pipeline |
| Offline support | Service worker caching, queued task completions |
| Daily agenda digest | Morning push notification with the day's schedule |

## Gantt Chart

```mermaid
gantt
    title MVP Phasing
    dateFormat  YYYY-MM-DD
    section Phase 1 — Core
        Auth + Household          :p1a, 2026-02-17, 7d
        Member Management         :p1b, after p1a, 5d
        Calendar Sync             :p1c, after p1a, 7d
        Calendar UI               :p1d, after p1c, 5d
        Tasks CRUD + UI           :p1e, after p1b, 7d
        Dashboard                 :p1f, after p1d, 3d
        Invite Flow               :p1g, after p1b, 4d
        Cron Jobs                 :p1h, after p1c, 3d
        PWA Setup                 :p1i, after p1f, 3d
    section Phase 2 — Kiosk + Notifications
        Kiosk Mode                :p2a, after p1i, 7d
        Push Notifications        :p2b, after p1i, 5d
        Notification Preferences  :p2c, after p2b, 3d
    section Phase 3 — Polish
        Error Handling            :p3a, after p2a, 3d
        Monitoring + Logging      :p3b, after p3a, 3d
        Testing Suite             :p3c, after p2a, 7d
        Offline Support           :p3d, after p3b, 4d
```
