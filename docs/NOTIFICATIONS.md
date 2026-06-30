# Push Notifications

PWA push notifications keep household members informed without opening the app.

## Notification Triggers

| Event | Who receives | Timing |
|-------|-------------|--------|
| Task assigned to you | Assignee | Immediate |
| Task completed | Task creator | Immediate |
| Calendar event reminder | Event owner | 15 min before event |
| Daily agenda digest | All members | Morning (configurable) |

## Implementation

- **Web Push API** + service worker for delivery
- **Subscription management** — each device registers a push subscription on login, stored in MongoDB linked to the user
- **Notification preferences** — users can toggle notification types on/off in settings
- Notifications are sent server-side via the `web-push` npm package using VAPID keys

## Data Model

```mermaid
erDiagram
    PUSH_SUBSCRIPTION {
        ObjectId _id
        ObjectId userId
        ObjectId householdId
        String endpoint
        String p256dh
        String auth
        Date createdAt
    }

    USER ||--o{ PUSH_SUBSCRIPTION : "has subscriptions"
```

## Environment Variables

```
VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_EMAIL=
```
