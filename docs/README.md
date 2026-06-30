# Household Calendar & Tasks

A household calendar synchronization and task management platform built with Next.js. The app allows a household to aggregate Google Calendar events from multiple family members into a single unified view, alongside a shared task list for household coordination.

## Core Principles

- **Household-centric** — one household, multiple members with role-based access
- **Google-only auth** — simple onboarding via Google OAuth
- **Read-only calendar sync** — pull events from Google Calendar, never push back
- **Daily + on-demand sync** — Vercel Cron runs daily, users can also trigger a manual sync
- **Lightweight data retention** — only today to 1 year ahead
- **Mobile-first, PWA-only** — no native apps; every screen is designed for small screens first, installable as a PWA

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth | NextAuth.js (Google provider) |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Calendar API | Google Calendar API v3 (read-only) |
| Email | Resend or SendGrid (invite emails) |
| Deployment | Vercel |
| Cron | Vercel Cron Jobs |
| Diagrams | Mermaid |

## Documentation

| Document | Description |
|----------|-------------|
| [Architecture](./ARCHITECTURE.md) | High-level system diagram, data model, project structure |
| [Authentication & Authorization](./AUTH.md) | Google OAuth, roles & permissions, invite flow |
| [Calendar Sync](./CALENDAR.md) | Sync strategy, cron jobs, color coding, cleanup |
| [Tasks](./TASKS.md) | Task management features, CRUD, assignment |
| [Kiosk Mode](./KIOSK.md) | Display mode activation, views, exit behavior |
| [Mobile-First Design](./MOBILE_FIRST.md) | Responsive strategy, PWA, breakpoints, layout guidelines |
| [Push Notifications](./NOTIFICATIONS.md) | Web Push setup, triggers, subscription management |
| [API Reference](./API.md) | All API routes with methods, descriptions, and auth requirements |
| [Error Handling & Monitoring](./ERROR_HANDLING.md) | Client/server error strategy, logging, monitoring |
| [Testing](./TESTING.md) | Testing strategy, tools, CI pipeline |
| [Security](./SECURITY.md) | Token storage, cron protection, invite security, kiosk sessions |
| [MVP Phasing](./MVP_PHASING.md) | Phased rollout plan with feature breakdown and Gantt chart |

## Environment Variables

```
# Auth
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# Database
MONGODB_URI=

# Email
EMAIL_API_KEY=
EMAIL_FROM=

# Cron
CRON_SECRET=

# Push Notifications
VAPID_PUBLIC_KEY=
VAPID_PRIVATE_KEY=
VAPID_EMAIL=
```
