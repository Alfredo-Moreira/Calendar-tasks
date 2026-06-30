# Architecture

## High-Level System Diagram

```mermaid
graph TB
    subgraph Client
        UI[Next.js App - Tailwind CSS]
    end

    subgraph Vercel
        API[Next.js API Routes]
        CRON[Vercel Cron Jobs]
    end

    subgraph External
        GAUTH[Google OAuth 2.0]
        GCAL[Google Calendar API]
        EMAIL[Email Service - Resend / SendGrid]
    end

    subgraph Database
        MONGO[(MongoDB Atlas)]
    end

    UI -->|requests| API
    API -->|auth| GAUTH
    API -->|read events| GCAL
    API -->|read/write| MONGO
    CRON -->|daily sync| API
    CRON -->|cleanup| MONGO
    API -->|send invites| EMAIL
```

## Data Model

```mermaid
erDiagram
    HOUSEHOLD {
        ObjectId _id
        String name
        String inviteCode
        Date createdAt
        Date updatedAt
    }

    USER {
        ObjectId _id
        ObjectId householdId
        String email
        String name
        String avatarUrl
        String role "head | adult | child"
        Boolean calendarSync
        Int colorIndex
        String googleId
        String accessToken
        String refreshToken
        Date tokenExpiry
        String inviteStatus "pending | accepted | none"
        Date createdAt
        Date updatedAt
    }

    CALENDAR_EVENT {
        ObjectId _id
        ObjectId householdId
        ObjectId userId
        String googleEventId
        String title
        String description
        String location
        DateTime startTime
        DateTime endTime
        Boolean allDay
        String recurrence
        String status "confirmed | tentative | cancelled"
        Date syncedAt
        Date createdAt
    }

    TASK {
        ObjectId _id
        ObjectId householdId
        ObjectId createdBy
        ObjectId assignedTo
        String title
        String description
        String priority "low | medium | high"
        String category
        String status "pending | in_progress | completed"
        Date dueDate
        Date completedAt
        Date createdAt
        Date updatedAt
    }

    KIOSK_SESSION {
        ObjectId _id
        ObjectId householdId
        ObjectId activatedBy
        String deviceToken
        Boolean active
        Date createdAt
    }

    PUSH_SUBSCRIPTION {
        ObjectId _id
        ObjectId userId
        ObjectId householdId
        String endpoint
        String p256dh
        String auth
        Date createdAt
    }

    HOUSEHOLD ||--o{ USER : "has members"
    HOUSEHOLD ||--o{ CALENDAR_EVENT : "has events"
    HOUSEHOLD ||--o{ TASK : "has tasks"
    HOUSEHOLD ||--o{ KIOSK_SESSION : "has kiosk sessions"
    USER ||--o{ CALENDAR_EVENT : "owns events"
    USER ||--o{ TASK : "assigned to"
    USER ||--o{ TASK : "created by"
    USER ||--o{ KIOSK_SESSION : "activated by"
    USER ||--o{ PUSH_SUBSCRIPTION : "has subscriptions"
```

## Indexes

| Collection | Index | Purpose |
|---|---|---|
| `users` | `{ googleId: 1 }` unique sparse | OAuth lookup |
| `users` | `{ householdId: 1, role: 1 }` | Member listing |
| `calendar_events` | `{ householdId: 1, startTime: 1, endTime: 1 }` | Calendar queries |
| `calendar_events` | `{ userId: 1, googleEventId: 1 }` unique | Dedup on sync |
| `tasks` | `{ householdId: 1, status: 1 }` | Task listing |
| `tasks` | `{ assignedTo: 1, status: 1 }` | User task view |

## Project Structure

```
app/                          # Next.js monorepo root
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── invite/[token]/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Household dashboard (calendar view)
│   │   ├── calendar/page.tsx     # Full calendar view
│   │   ├── tasks/page.tsx        # Task list
│   │   └── settings/
│   │       ├── page.tsx          # Household settings
│   │       └── members/page.tsx  # Member management
│   ├── kiosk/
│   │   ├── layout.tsx            # Kiosk shell (no header/sidebar, exit trap)
│   │   ├── page.tsx              # Kiosk dashboard
│   │   ├── calendar/page.tsx     # Kiosk calendar view
│   │   └── tasks/page.tsx        # Kiosk task list (completable)
│   ├── api/
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── household/
│   │   ├── calendar/
│   │   ├── tasks/
│   │   ├── kiosk/
│   │   ├── cron/
│   │   └── invite/
│   ├── layout.tsx
│   └── globals.css
├── lib/
│   ├── db/
│   │   ├── connect.ts            # MongoDB connection
│   │   └── models/
│   │       ├── household.ts
│   │       ├── user.ts
│   │       ├── calendarEvent.ts
│   │       └── task.ts
│   ├── auth/
│   │   └── options.ts            # NextAuth config
│   ├── google/
│   │   └── calendar.ts           # Google Calendar API client
│   ├── email/
│   │   └── invite.ts             # Invite email sender
│   └── utils/
│       └── permissions.ts        # Role-based access helpers
├── components/
│   ├── ui/                       # Shared UI components
│   ├── calendar/                 # Calendar view components
│   ├── tasks/                    # Task list components
│   └── household/                # Member management components
├── public/
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── vercel.json
```

## UI Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Google sign-in, create or join household |
| Accept Invite | `/invite/[token]` | Invite landing → Google OAuth |
| Dashboard | `/` | Today's agenda + upcoming tasks summary |
| Calendar | `/calendar` | Monthly/weekly calendar with all synced members |
| Tasks | `/tasks` | Filterable task list (by assignee, status, priority, category) |
| Settings | `/settings` | Household name, preferences |
| Members | `/settings/members` | Add/remove/promote members, toggle sync |
| Kiosk Dashboard | `/kiosk` | Today's agenda (touch-optimized, view only) |
| Kiosk Calendar | `/kiosk/calendar` | Weekly/daily calendar (swipeable, view only) |
| Kiosk Tasks | `/kiosk/tasks` | Task list (tap to complete) |
