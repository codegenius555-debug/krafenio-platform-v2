# KRAFENIO Platform

KRAFENIO is a Next.js application containing the public corporate website and an early internal platform foundation.

## Technology stack

- Node.js 26.x
- pnpm 10.14.0
- Next.js 15.5.28
- React 19
- TypeScript 5.9.2
- Tailwind CSS 4.1.13
- PostgreSQL
- Prisma 6.15.0

## Local development

1. Install Node.js 26.x and PostgreSQL.
2. Create a local PostgreSQL database.
3. Copy `.env.example` to `.env` and set a local `DATABASE_URL`, a strong `AUTH_SECRET`, `APP_URL`, and seed administrator values.
4. Install dependencies and prepare Prisma:

   ```bash
   corepack enable
   corepack prepare pnpm@10.14.0 --activate
   pnpm install --frozen-lockfile
   pnpm prisma generate
   pnpm prisma db push
   pnpm db:seed
   pnpm dev
   ```

5. Open `http://localhost:3000`.

`prisma db push` is included here only as a local-development convenience. Do not run it automatically as part of a production build or deployment. Review the existing production database and migration history before applying schema changes.

## Build and run

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

The `build` script generates Prisma Client and builds the Next.js application. Production database migrations must be planned and applied separately after the production schema and migration history have been reconciled.

## Public website

The public website contains eight routes:

- `/` — Home
- `/about` — About KRAFENIO
- `/services` — Engineering capabilities
- `/industries` — Target industry areas
- `/careers` — Culture and career inquiries
- `/contact` — Business inquiry form
- `/privacy` — Privacy policy draft
- `/terms` — Terms of use draft

The public interface uses the Modern Clarity design direction: white navigation, navy and indigo hero panels, cyan accents, restrained outline icons, responsive card layouts, and a dark footer. Shared content is centralized in `src/data/site-content.ts`.

### Contact inquiry handling

The public contact form collects a name, email address, message, and optional company, service category, timeframe, and budget range. The server validates the fields independently of browser validation, checks the request origin, enforces a request-size limit, applies a honeypot, and uses an idempotency key to prevent accidental duplicate records. Submissions are stored in the PostgreSQL `Inquiry` model before email notifications are attempted.

The endpoint applies a best-effort in-memory rate limit of five requests per IP key in a 15-minute window. This limiter is local to one Node.js process and is not shared across application instances. It relies on the trusted reverse proxy setting `x-real-ip` or appending the client address to `x-forwarded-for`. Configure a shared or edge rate limiter before scaling horizontally or treating this as the only production abuse control.

Optional email notifications use the Resend API without an additional runtime dependency. Configure these server-side environment variables to enable an internal notification and a sender acknowledgement:

- `RESEND_API_KEY` — Resend API key.
- `CONTACT_FROM_EMAIL` — sender address on a domain verified with Resend.
- `CONTACT_TO_EMAIL` — monitored company mailbox for new enquiries.

If email configuration is absent or delivery fails, the enquiry remains saved. Its notification status is visible to administrators in `/workspace/inquiries`. Do not add these secrets to source control or expose them to browser code.

Users with the `SUPER_ADMIN` or `ADMIN` role can review the latest 100 enquiries and update their lead status in the internal workspace. Statuses are New, Reviewing, Awaiting Information, In Discussion, Qualified, and Closed. The workspace also displays whether email notifications were accepted by the provider, partially accepted, failed, or are not configured.

The new inquiry fields require a database schema update before the updated form is deployed. For local development, run `pnpm prisma db push` after reviewing the schema. For production, back up the database and reconcile its existing schema and migration history before preparing and applying a reviewed migration; do not rely on an automatic production `db push`. The privacy page remains a draft. Confirm the legal entity, applicable jurisdiction, actual service providers, retention period, and privacy wording before publication.

## Company content and publication rules

- Do not publish unverified founding dates, developer counts, client logos, testimonials, project outcomes, certifications, legal registrations, or guarantees.
- Do not publish confidential founder or personnel information.
- Careers content must not invent job vacancies.
- The Privacy and Terms pages are drafts. Confirm the legal entity, jurisdiction, actual hosting and database providers, cookies/analytics, data-retention schedule, and legal wording before treating them as final policies.

## Existing platform status

The internal workspace, authentication, Prisma schema, and client portal have been retained. The workspace layout now redirects client-only accounts to `/portal` and restricts the company-wide workspace to internal management roles. This is a narrow access-control correction, not a complete authorization audit. Individual module permissions, employee self-service, recruitment workflows, document storage, notifications, audit integration, MFA, password reset, distributed rate limiting, and comprehensive automated tests remain separate work.

## Deployment notes

The original project documentation referenced Render. Confirm the actual production host and its runtime configuration before deploying. Set `DATABASE_URL`, `AUTH_SECRET`, and `APP_URL` as server-side environment variables. Never commit or distribute `.env` files. Do not overwrite a working production database or run schema changes until its current schema and migration history have been backed up and reconciled.
