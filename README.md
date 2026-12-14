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

The contact endpoint validates and limits the request body, checks the request origin when an Origin header is present, applies a honeypot field, and uses a best-effort in-memory per-process rate limit before storing inquiries in PostgreSQL. The rate limiter allows five requests per IP key in a 15-minute window and is not shared across application instances. It relies on the trusted reverse proxy setting `x-real-ip` or appending the client address to `x-forwarded-for`. Add an edge or shared-store rate limiter before scaling or relying on it as the only production abuse control.

The endpoint stores an inquiry; it does not send email or promise a response time.

## Company content and publication rules

- Do not publish unverified founding dates, developer counts, client logos, testimonials, project outcomes, certifications, legal registrations, or guarantees.
- Do not publish confidential founder or personnel information.
- Careers content must not invent job vacancies.
- The Privacy and Terms pages are drafts. Confirm the legal entity, jurisdiction, actual hosting and database providers, cookies/analytics, data-retention schedule, and legal wording before treating them as final policies.

## Existing platform status

The internal workspace, authentication, Prisma schema, and client portal have been retained. The workspace layout now redirects client-only accounts to `/portal` and restricts the company-wide workspace to internal management roles. This is a narrow access-control correction, not a complete authorization audit. Individual module permissions, employee self-service, recruitment workflows, document storage, notifications, audit integration, MFA, password reset, distributed rate limiting, and comprehensive automated tests remain separate work.

## Deployment notes

The original project documentation referenced Render. Confirm the actual production host and its runtime configuration before deploying. Set `DATABASE_URL`, `AUTH_SECRET`, and `APP_URL` as server-side environment variables. Never commit or distribute `.env` files. Do not overwrite a working production database or run schema changes until its current schema and migration history have been backed up and reconciled.
