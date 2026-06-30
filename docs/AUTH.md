# Authentication & Authorization

## User Roles & Permissions

| Role | Calendar Sync | Manage Members | Manage Tasks | Requires Invite |
|------|--------------|----------------|--------------|-----------------|
| **Head of Household** | Yes (own calendar) | Full control (add/remove/promote) | Full CRUD + assign | Yes (Google OAuth) |
| **Adult (synced)** | Yes | No | Full CRUD + assign | Yes (email invite → Google OAuth) |
| **Adult (no sync)** | No | No | Full CRUD + assign | No (added by head) |
| **Child / Dependent** | No | No | View + complete assigned tasks | No (added by head) |

### Role details

- **Multiple heads** are supported. The household creator is the first head and can promote other adults to co-head status.
- **Adults with calendar sync** must accept an email invite and authenticate with Google to grant calendar read access.
- **Non-synced members** (adults without calendar, children) are created directly by a head — no invite or OAuth required.

## Google OAuth Flow

```mermaid
sequenceDiagram
    participant U as User
    participant App as Next.js App
    participant GA as Google OAuth
    participant DB as MongoDB

    U->>App: Click "Sign in with Google"
    App->>GA: Redirect to Google OAuth
    GA->>App: Auth code callback
    App->>GA: Exchange code for tokens
    GA-->>App: access_token + refresh_token
    App->>DB: Upsert user record
    App->>App: Create session (NextAuth.js)
    App-->>U: Redirect to dashboard

    Note over App,DB: First-time users create a new household or join via invite
```

## Invite Flow (Adults with Calendar Sync)

```mermaid
sequenceDiagram
    participant H as Head of Household
    participant App as Next.js App
    participant E as Email Service
    participant I as Invited User
    participant GA as Google OAuth

    H->>App: Add member (email, role, calendarSync=true)
    App->>E: Send invite email with token
    App->>App: Create user record (inviteStatus=pending)
    E-->>I: Receive invite email
    I->>App: Click invite link
    App->>GA: Google OAuth (with calendar scope)
    GA-->>App: Tokens granted
    App->>App: Link user, store tokens, inviteStatus=accepted
    App-->>I: Redirect to household dashboard
```

### Invite rules

- Invite tokens are single-use, signed JWTs with a 7-day expiry
- Only heads of household can send invites
- The invite email contains a link to `/invite/[token]` which validates the token and initiates Google OAuth
- After OAuth, the user is linked to the existing pending user record in the household
