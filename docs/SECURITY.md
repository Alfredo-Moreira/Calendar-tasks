# Security

## Token Storage

- **OAuth tokens** are stored encrypted in MongoDB; refresh tokens are used to obtain new access tokens without re-auth.

## Cron Protection

- **Cron endpoints** are protected with a `CRON_SECRET` environment variable verified against the `Authorization` header (Vercel sets this automatically).

## Invite Security

- **Invite tokens** are single-use, signed JWTs with a 7-day expiry.

## Role Enforcement

- **Role checks** are enforced at the API route level via middleware helpers.

## Rate Limiting

- **Rate limiting** on invite and auth endpoints to prevent abuse.

## Kiosk Sessions

- **Kiosk sessions** use a signed device token stored in an HTTP-only cookie. Navigating away from `/kiosk/*` destroys the session server-side, forcing full re-authentication to access the app again.
