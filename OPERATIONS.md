# Academy operations

This runbook describes checks to configure before public launch. No external uptime monitor or production backup/restore rehearsal has been configured from this repository.

## Uptime and readiness

- Configure an external uptime monitor to request `GET https://<academy-origin>/api/health` every five minutes and alert the on-call operator after repeated non-200 responses.
- A `200` with `{"status":"ok"}` means the app can query at least one published course from Supabase. A `503` means Supabase configuration, connectivity or published course data is unavailable. The endpoint does not expose credentials or diagnose other dependencies.
- Add a separate homepage HTTP check if you need to distinguish a web-server outage from a Supabase/catalog outage. The health endpoint itself is not a substitute for application error tracking.
- Keep monitor credentials and notification destinations in the monitoring provider, not in this repository or client-side environment variables.

## Supabase backups

- Confirm which automated backup and point-in-time recovery features are available for the production Supabase plan, their retention window and restore procedure. Record the verified schedule and retention in the deployment team's private operations system.
- Before applying a schema migration, review it and record the deployment time. Keep migrations in source control and apply them in order.
- If an independent backup is required, arrange an encrypted database export using an approved operator account and protected storage. Do not put database dumps, user data or service-role credentials in Git, CI artifacts or support tickets.

## Restore rehearsal

Before launch and after material database changes:

1. Create or select an isolated staging Supabase project; never rehearse a restore against production.
2. Restore a recent backup or apply the base schema, Academy learning-record migration and course seed to staging using the documented recovery procedure.
3. Configure staging-only Supabase keys and redirect URLs. Verify email confirmation, sign-in, password recovery, progress save/read, private-request access controls and `/api/health`.
4. Record the backup timestamp, elapsed restore time, migration/seed result and any gaps in the private operations log. Remove test accounts and data under the team's retention process.
5. Resolve failures and repeat the rehearsal before relying on the backup as a recovery measure.

No live monitoring, production backup schedule or staging restore has been verified by this code change; deployment access and operator configuration are required.
