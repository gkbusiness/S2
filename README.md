# BusinessOS — starter website

This repository contains a new, root-level React + TypeScript + Vite frontend foundation for BusinessOS.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Important implementation status

This is **Phase 1: public website UI foundation**. It includes:
- Responsive, sidebar-free public homepage
- Light visual theme
- English/Hindi text toggle for the homepage
- Responsive top navigation
- Interactive platform tabs
- Illustrative dashboard preview, explicitly labelled as sample/demo data
- Demo enquiry interaction that does not send or store data

It does **not** yet include:
- Supabase project configuration or database schema
- Authentication, customer signup, or role-based access control
- Admin, owner, staff, or customer dashboards backed by real data
- AI services or agent execution
- CRM, billing, payments, chat, or live integrations
- Production privacy, terms, refund, or security workflows

Do not present those planned capabilities as released functionality. Implement them in later phases with proper backend security, authorization, validation, and tests.

## Repository layout

All files are intentionally placed in the repository root. No `src/` or other folders are required by this starter configuration.

## Notes

- The Google Fonts import is optional and can be replaced with locally hosted/open-source fonts.
- No API key or paid service is required to run this frontend.
- A custom domain, hosting, email delivery, database usage, storage, and payment processing may introduce costs depending on provider and usage.
