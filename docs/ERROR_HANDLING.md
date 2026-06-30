# Error Handling & Monitoring

## Client-Side

- **React Error Boundaries** — wrap each major page section (calendar, tasks, settings) so a failure in one doesn't crash the whole app
- **Toast notifications** — surface API errors to the user with actionable messages (e.g., "Calendar sync failed — tap to retry")
- **Optimistic updates with rollback** — task completions and other quick actions update the UI immediately and revert on failure

## Server-Side

- **Structured logging** — all API routes log request/response metadata in JSON format (timestamp, route, userId, householdId, status code, duration)
- **Google API error handling** — token refresh failures trigger a notification to the user to re-authenticate; invalid calendar responses are logged and skipped without breaking the sync for other users
- **Cron job resilience** — sync and cleanup crons process users independently; one user's failure doesn't block others. Failed syncs are logged and retried on the next run.

## Monitoring

| Concern | Approach |
|---------|----------|
| Uptime | Vercel's built-in analytics + health check endpoint (`/api/health`) |
| Errors | Vercel log drain or Sentry for error tracking |
| Cron success | Each cron run logs a summary (users synced, events upserted, errors) |
| API latency | Vercel analytics for route-level performance |
