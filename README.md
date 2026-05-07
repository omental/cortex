# Tuntu Buntu Website

Official Next.js website and admin platform for Tuntu Buntu, a premium digital product studio / tech company brand. This codebase combines a public-facing marketing site with an internal admin backend for content, projects, leads, and operational workflows.

## Key Features

- Public website built with the Next.js App Router
- Premium marketing pages for Home, Services, Projects, Contact, and Start a Project
- Dedicated service overview and detail pages for:
  - SaaS Platforms
  - AI Integration
  - Websites
  - Apps
- Lead capture flows for contact inquiries and detailed project requests
- Server-side email notifications using Nodemailer
- Admin backend for managing:
  - posts
  - projects
  - users
  - SEO settings
  - invoices
  - contact submissions
  - project requests
- Prisma ORM with PostgreSQL
- Typed routes enabled in Next.js
- Framer Motion-driven UI animation across public pages

## Tech Stack

- Next.js 15 App Router
- React 19
- TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL
- Nodemailer
- Framer Motion
- Lucide React
- Tiptap

## Project Structure

```text
app/
  (public)/              Public website routes
    blog/
    contact/
    projects/
    services/
    start-a-project/
    page.tsx             Home page
  admin/                 Admin dashboard and internal tools
  api/                   Server-side API routes
  login/                 Admin login

components/
  admin/                 Admin UI
  auth/                  Auth-related components
  editor/                Tiptap editor UI
  home/                  Homepage sections
  layout/                Shared layout wrappers
  public/                Public page components

hooks/                   React hooks
lib/                     Utilities, Prisma, auth, mail, data helpers
prisma/                  Prisma schema, migrations, seed script
public/                  Static assets
styles/                  Global styles
types/                   Shared TypeScript types
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd tuntubuntu
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Then update the values in `.env.local` for your machine and services.

### 4. Generate Prisma client

```bash
npx prisma generate
```

### 5. Apply database migrations

```bash
npx prisma migrate dev
```

### 6. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000`.

### 7. Build for production

```bash
npm run build
npm run start
```

## Environment Variables

Only use server-side secrets in local env files. Do not commit real credentials.

Example variables currently used by the codebase:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB_NAME?schema=public"
AUTH_SECRET="replace-with-a-long-random-secret"

SMTP_HOST="mail.example.com"
SMTP_PORT="587"
SMTP_USER="smtp-user"
SMTP_PASS="smtp-password"
SMTP_FROM="noreply@example.com"
CONTACT_TO="inbox@example.com"
```

### Variable Notes

- `DATABASE_URL`: PostgreSQL connection string used by Prisma
- `AUTH_SECRET`: HMAC secret used for admin session signing
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`: SMTP credentials for server-side mail sending
- `SMTP_FROM`: Sender address for outgoing notification emails
- `CONTACT_TO`: Internal destination inbox for contact and project request notifications

## Available Scripts

Based on `package.json`:

- `npm run dev` — start the local Next.js development server
- `npm run build` — create a production build
- `npm run start` — run the production build
- `npm run lint` — run Next.js ESLint checks
- `npm run typecheck` — run TypeScript without emitting files
- `npm run prisma:generate` — generate Prisma client
- `npm run prisma:migrate` — run Prisma development migrations
- `npm run prisma:studio` — open Prisma Studio
- `npm run db:seed` — run the Prisma seed script

## Public Pages Overview

- `/` — Home page with premium hero, services, featured projects, and company messaging
- `About` — currently presented as a section on the Home page, not a standalone route
- `/services` — services overview page
- `/services/saas-platforms` — SaaS Platforms service page
- `/services/ai-integration` — AI Integration service page
- `/services/websites` — Websites service page
- `/services/apps` — Apps service page
- `/projects` — public projects listing
- `/projects/[slug]` — project detail pages
- `/blog` — public blog listing
- `/blog/[slug]` — blog detail pages
- `/contact` — general inquiry/contact form
- `/start-a-project` — detailed project intake form

## Admin / Backend Overview

The project includes an internal admin area built in the same Next.js application.

Current admin sections include:

- `/admin`
- `/admin/posts`
- `/admin/projects`
- `/admin/users`
- `/admin/seo`
- `/admin/settings`
- `/admin/invoices`
- `/admin/contact-submissions`
- `/admin/project-requests`

Supporting backend functionality includes:

- cookie-based admin authentication
- Prisma-powered CRUD/data access
- server actions for admin workflows
- API routes for public form submissions
- email notifications for inbound leads

## Database Notes

This project uses Prisma with PostgreSQL.

Current schema areas include:

- users and authentication
- posts
- projects
- site settings
- global SEO settings
- invoices and invoice payments
- contact submissions
- project requests

Useful commands:

```bash
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

Migrations are stored in `prisma/migrations`.

## Deployment Notes

- Configure all required environment variables in your hosting platform
- Ensure PostgreSQL is available in the target environment
- Run Prisma migrations before or during deployment
- SMTP credentials must remain server-side only
- Build with:

```bash
npm run build
```

This project is suitable for deployment on platforms that support Next.js App Router and Node.js server execution.

## Planned Improvements

The following areas appear prepared in the codebase and may be expanded over time:

- richer content/editor workflows in the admin
- broader media/menu/page management functionality
- further analytics/reporting features in admin
- production deployment hardening and operational documentation

## License

No license file is currently present in the repository. Unless a license is added, treat this project as proprietary/internal use by default.

## Author / Company

Built for Tuntu Buntu.

If you are using this repository as the official company website, update this section with the final organization name, repository URL, and public contact/deployment details as needed.
