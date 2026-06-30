# Testing Strategy

## Tools & Layers

| Layer | Tool | Scope |
|-------|------|-------|
| **Unit** | Vitest | Utility functions, permission helpers, data transformations |
| **Component** | Vitest + React Testing Library | UI components in isolation (calendar cells, task cards, forms) |
| **Integration** | Vitest | API route handlers with mocked MongoDB and Google API |
| **E2E** | Playwright | Full user flows — login, create household, add members, sync calendar, complete tasks, kiosk mode |

## Guidelines

- **API routes** — test happy paths, auth/role enforcement, and error cases
- **Calendar sync** — mock Google Calendar API responses; verify upsert logic, token refresh, and error handling
- **Kiosk mode** — E2E tests for activation, navigation lock, and exit re-auth
- **Mobile responsiveness** — Playwright tests run at mobile viewport sizes to catch layout issues
- **CI** — all tests run on every PR via GitHub Actions; E2E runs against a preview deployment
