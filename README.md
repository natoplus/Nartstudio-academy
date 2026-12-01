# Nartstudio Academy

Self-paced creative learning for aspiring artists, illustrators, storytellers, designers and independent creators. The Academy is part of the Nartstudio ecosystem and remains useful to Pylothouse creators without being limited to comics.

## Pages

- `/` - Academy overview, guides, featured courses and plans
- `/courses` and `/courses/[slug]` - searchable course library and lessons
- `/plans` - free and proposed Premium plans
- `/sign-up`, `/sign-in`, `/forgot-password`, `/reset-password` and `/account` - email-confirmed password accounts, recovery and saved progress
- `/mentorship` - private, authenticated mentorship requests
- `/guides` and `/guides/[slug]` - practical creator guides
- `/tracks` and `/tracks/[slug]` - self-paced learning paths
- `/worksheet` - chapter planner with local save and text export
- `/legal/privacy` and `/legal/terms` - Academy privacy notice and draft terms
- `/api/health` - readiness check for the published course catalog

## Connect to the Nartstudio Supabase project

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the existing Nartstudio Supabase project. The browser anon/publishable key is expected to be public; **never put a service-role key in this app or any `NEXT_PUBLIC_` variable**.
2. In the Supabase SQL Editor, run `../supabase/migrations/20261126183400_academy_learning_platform.sql` from the workspace root.
3. Apply `supabase/migrations/20261201130000_academy_learning_records.sql` in this repository. It adds the `completed_at` field used for course completion records.
4. Then run `../supabase/seeds/academy-courses.sql`. It adds 20 original, structured courses (10 complete free mini-courses and 10 premium full courses), further-reading links, local procedural artwork seeds, and plan details. The seed can be run again safely.
5. In Supabase Auth settings, enable email confirmations for the Email provider. Set the deployed Academy origin as the Site URL and add the origin plus these paths to the redirect URL allowlist: `/sign-in?confirmed=1` for confirmation and `/reset-password?recovery=1` for password recovery. Add the equivalent `http://localhost:3000` URLs for local testing. Configure and verify the Auth email provider and templates; confirmation must not automatically leave a usable signed-in session.
6. Set `NEXT_PUBLIC_ACADEMY_SITE_URL` to the canonical production origin (for example `https://academy.example.com`, with no path or trailing slash). Sitemap, robots and canonical metadata use this value; `/sitemap.xml` and `/robots.txt` return 503 until it is valid.
7. Install and start the Academy:

```bash
npm install
npm run dev
```

Run `npm run typecheck` and `npm test` before submitting changes. The GitHub Actions workflow runs those checks and a production build on Node 24.

Free course descriptions and sample lessons are public. Premium course metadata is visible to everyone, but only preview lessons are public until an active membership is recorded. Supabase Row Level Security protects course lessons, memberships, progress and private forms. Users can read and write only their own progress and requests; membership changes are reserved for trusted server-side billing/admin operations.

## Free and Premium

The suggested launch model is **Free** (10 complete mini-courses and public guides) plus **Premium** (all 10 deeper project-based courses, with suggested pricing of **US$9/month** or **US$79/year**). Those amounts are planning recommendations, not researched market guarantees. The current UI collects optional Premium early-access interest only: checkout and recurring billing are deliberately **not live**, and no payment is taken.

Stripe's subscription guidance notes that subscription changes arrive asynchronously and recommends a server-side webhook that verifies incoming events. When billing is approved, use hosted Checkout and a verified webhook (or equivalent provider flow) to update `academy_memberships`; never let browser code grant its own Premium access. See the [Stripe Checkout guide](https://docs.stripe.com/checkout/quickstart) and [subscription webhook guide](https://docs.stripe.com/billing/subscriptions/webhooks). A payment provider account, keys, webhook deployment and confirmation of pricing are still required before launch.

Mentorship requests require a free account and are stored privately for manual review. Submission does not promise mentor availability, book a session or start a paid service.

## Content sources and usage

Course exercises and explanations are original. Each course links to selected further reading from educational and primary sources (including W3C WAI, Adobe, Khan Academy/Pixar, Google Search Central, Blender, Creative Commons and the US Copyright Office). Links are references, not reproduced course material; copyright and licensing lessons are educational and are not legal advice. Course cover illustrations are generated as local SVG graphics, so no remote image service is required.

The chapter planner keeps its draft in this browser and does not upload it. Account progress and submitted requests use Supabase. If local browser storage is unavailable, the planner remains usable for the current visit and reports the limitation.

## Launch operations and legal review

See [OPERATIONS.md](./OPERATIONS.md) for readiness monitoring, Supabase backup and restore rehearsal steps. Monitoring and a staging restore rehearsal still need to be configured and performed by the deployment operator.

The Academy privacy notice and terms are implementation-based drafts, not legal advice. Before launch, confirm the legal operator, privacy contact and retention schedule; review Supabase/email/hosting processor settings; and have the notices reviewed for applicable UK privacy and consumer-law requirements. No governing-law jurisdiction is specified in the draft terms.
