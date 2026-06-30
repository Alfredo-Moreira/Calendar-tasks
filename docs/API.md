# API Reference

All API routes are Next.js App Router route handlers located under `app/api/`.

## Auth

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/api/auth/[...nextauth]` | NextAuth.js Google provider | Public |

## Household

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/household` | Create household | Authenticated |
| GET | `/api/household` | Get current household | Member |
| PATCH | `/api/household` | Update household name | Head |

## Members

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/api/household/members` | List members | Member |
| POST | `/api/household/members` | Add member (invite or direct) | Head |
| PATCH | `/api/household/members/[id]` | Update member role/sync | Head |
| DELETE | `/api/household/members/[id]` | Remove member | Head |
| POST | `/api/household/members/[id]/promote` | Promote to head | Head |

## Calendar

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/api/calendar/events` | Get events (filterable by date range, user) | Member |
| POST | `/api/calendar/sync` | Trigger manual sync for current user | Synced user |

## Tasks

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/api/tasks` | List tasks (filterable) | Member |
| POST | `/api/tasks` | Create task | Adult+ |
| PATCH | `/api/tasks/[id]` | Update task | Adult+ or assignee |
| DELETE | `/api/tasks/[id]` | Delete task | Adult+ |

## Kiosk

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/kiosk/activate` | Activate kiosk mode on current device | Head |
| POST | `/api/kiosk/deactivate` | Deactivate kiosk session (exit trap) | Kiosk session |
| GET | `/api/kiosk/session` | Validate current kiosk session | Kiosk session |

## Cron

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/cron/sync-calendars` | Daily calendar sync | Cron secret |
| POST | `/api/cron/cleanup` | Daily data cleanup | Cron secret |

## Invite

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| GET | `/api/invite/[token]` | Validate & accept invite | Public |

## Auth Levels

| Level | Description |
|-------|-------------|
| **Public** | No authentication required |
| **Authenticated** | Valid NextAuth session required |
| **Member** | Authenticated + belongs to the household |
| **Head** | Authenticated + `role = head` in the household |
| **Adult+** | Authenticated + `role = head` or `role = adult` |
| **Synced user** | Authenticated + `calendarSync = true` and `inviteStatus = accepted` |
| **Kiosk session** | Valid kiosk device token cookie |
| **Cron secret** | `CRON_SECRET` verified via `Authorization` header |
