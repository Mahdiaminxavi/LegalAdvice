# LegalAdvice

An independent, Bangladesh-focused legal information and guidance website.

## Frontend

- Next.js 16 App Router
- React 19 and TypeScript
- Responsive, Bangla-first interface
- Human-centred editorial layout and accessible navigation
- Server-side contact API with optional Resend email delivery

## Included routes

- Home
- Legal practice areas
- Business setup and registration
- Licences, registrations and approvals
- Legal knowledge resources
- About
- Contact
- Privacy information

## Local development

Use Node.js 22 or newer.

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Contact form configuration

The contact form API sends email through Resend. Configure these server-side environment variables in Vercel or your local environment:

- `RESEND_API_KEY`: Resend API key. Keep it secret.
- `CONTACT_TO_EMAIL`: destination inbox.
- `CONTACT_FROM_EMAIL`: sender address verified with Resend.

Do not commit credentials or expose them through `NEXT_PUBLIC_` variables. Until all three values are configured, the API intentionally returns a service-unavailable response. Test a real enquiry after configuring them.

The API validates fields and includes a honeypot field. Add a Vercel Firewall/WAF rate limit before public launch to reduce automated abuse.

## Legal content and editorial policy

The current topic lists are starter taxonomy and general orientation, not verified legal guidance. Before publishing operational advice, verify every statute, amendment, rule, licence requirement, fee, deadline, form, authority and procedure against current official Bangladesh sources and qualified legal professionals. The website is not a substitute for legal advice.

## Current scope and known limitations

This repository is an independent frontend foundation, not yet a full legal-services platform.

Not implemented:

- Database, CMS or administrator dashboard
- User accounts, authentication or role-based access
- Functional Bangla/English language switching
- Search across verified legislation, judgments or official notices
- Dedicated detail pages for every menu topic
- Live licence/registration workflows, fee calculations or application tracking
- Automated legal-source updates and editorial review workflow

The contact form UI and API route are implemented; email delivery requires the Resend environment variables above. Menu topic links currently lead to their parent topic pages. The privacy information page is starter content and must be reviewed against the site's final data practices before launch.

## Quality checks

GitHub Actions validates dependency security with `npm audit --audit-level=low`, runs ESLint, and builds the production Next.js application on pushes to `development` and pull requests targeting `development` or `main`.

A committed npm lockfile is still recommended for deterministic installs. Review the generated Vercel build and configure environment variables before enabling production traffic.

## Branch and deployment safety

- Development work is committed to the `development` branch.
- `main` remains separate for review.
- No production deployment, domain change, or production secret configuration is authorized by this repository workflow.
