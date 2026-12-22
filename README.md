# LegalAdvice

An independent Bangladesh-focused legal information and services website.

## Frontend stack

- Next.js 15 App Router
- React 19
- TypeScript
- Responsive CSS design system
- Lucide icons
- Bangla-first interface
- Responsive navigation with desktop mega menus and mobile navigation

## Included pages

- Home
- Legal practice areas
- Business setup and registration
- Licences, registrations and approvals
- Legal knowledge resources
- About
- Contact
- Privacy policy

## Local development

1. Install Node.js 20.9 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if required.
4. Run `npm run dev` and open http://localhost:3000.
5. Run `npm run build` before considering deployment.

## Legal content policy

The current categories and descriptions are starter content, not verified legal guidance. Before publication, verify every statute, rule, licence requirement, fee, deadline, form, authority and procedure against current official Bangladesh sources and qualified legal professionals. The website is not a substitute for legal advice.

## Branch and deployment safety

- Development work is committed to the `development` branch.
- `main` remains separate for review.
- No deployment provider, production domain, production secret, or production workflow is configured or authorized by this starter.


## Current implementation status

This repository currently contains a frontend foundation and informational page templates. It is not yet a complete production legal-services platform.

Not implemented yet:

- Database, CMS or administrator dashboard
- User accounts, authentication or role-based access
- Working contact submission endpoint or email delivery
- Functional Bangla/English language switch (the current header label is informational only)
- Search across verified legislation, judgments or official notices
- Live licence/registration workflows, fee calculations or application tracking
- Automated legal-source updates and editorial review workflow

The contact page is informational and does not submit messages. Menu topic links currently lead to their parent topic pages. Do not represent listed legal categories as verified legal advice or publish operational requirements without official-source and lawyer review.

## Quality checks

GitHub Actions runs ESLint and a Next.js production build on pushes to the development branch and pull requests targeting development or main. A committed npm lockfile is still required for fully reproducible dependency installation.
