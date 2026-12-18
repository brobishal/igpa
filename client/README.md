# The Institute for Government and Public Affairs — website

Next.js (App Router), Tailwind CSS and shadcn/ui. Run everything from this `client/` folder.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```

## Folders
- `app/` — pages (App Router)
- `components/` — page building blocks; `components/ui/` is shadcn
- `content/` — all text and records; a CMS can replace these files later
- `public/` — logo and maps

## Editing content
- `content/data.ts` — focus areas, projects, people, publications
- `content/site.ts` — contact details, menu, partners, events, sample media

## Settings
| Variable | Effect |
| --- | --- |
| `NEWSLETTER_WEBHOOK_URL` | Where sign-ups are sent. Without it the form says sign-up is not connected. |
