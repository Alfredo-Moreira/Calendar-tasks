# Calendar Sync

## Sync Strategy

### Sync window
- **From:** Start of current day (UTC midnight)
- **To:** 1 year from today

### Sync triggers
- **Daily (Vercel Cron)** — runs automatically once per day
- **User-triggered** — any synced user can trigger a manual sync from the app via `POST /api/calendar/sync`

### Daily sync process
- Runs once daily via `vercel.json` cron configuration
- Iterates over all users where `calendarSync = true` and `inviteStatus = accepted`
- Calls Google Calendar API `events.list` with the sync window
- Upserts events into `calendar_events` collection (keyed on `userId + googleEventId`)
- Refreshes expired OAuth tokens automatically using stored `refreshToken`

## Cron Configuration

```json
{
  "crons": [
    {
      "path": "/api/cron/sync-calendars",
      "schedule": "0 5 * * *"
    },
    {
      "path": "/api/cron/cleanup",
      "schedule": "0 6 * * *"
    }
  ]
}
```

## Cleanup Cron

Runs daily after sync to keep the database lean:

- Deletes `calendar_events` where `startTime < today`
- Deletes `tasks` where `status = completed` and `completedAt < 30 days ago`

## Color Coding

Each household member is automatically assigned a distinct color when added. This color is used across the calendar views to visually distinguish whose events are whose.

### Color assignment

- Colors are drawn from a predefined palette of 8-10 high-contrast, accessible colors
- Assigned in order as members are added (first member gets color 1, second gets color 2, etc.)
- Stored on the `USER` document as a `colorIndex` field
- The palette is designed to be distinguishable for common color vision deficiencies

### Usage

| Location | How color is applied |
|----------|---------------------|
| Calendar events | Left border / dot indicator in the member's color |
| Calendar legend | Member name + color swatch, toggleable to show/hide their events |
| Task cards | Small color dot next to assignee name |
| Kiosk views | Same color coding as standard views |
