# Chim Vine — Portfolio

Personal portfolio of Chim Vine, Full-Stack Developer (Phnom Penh, Cambodia).
Built with Nuxt 4, Vue 3, TypeScript and Tailwind CSS 4. Every page is
prerendered to static HTML; the contact form is the only server code.

## Features

- **Projects with case studies.** Each project has its own page at `/projects/<id>`
  (overview, what I built, an architecture diagram, stack, optional screenshots).
- **Explore by technology.** Filter the project grid by technology, or pick a
  skill in the Skills section to jump to the projects that used it.
- **⌘K / Ctrl+K command palette** (also `/`): jump to sections and projects,
  copy the email, switch theme or language.
- **Dark mode**, following the OS until the visitor picks one; no flash on load.
- **English / Khmer** interface switch, remembered per visitor.
- **Working contact form** that emails via Resend, falling back to the visitor's
  mail client when the email provider is not configured.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Script              | What it does                                         |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | Dev server with HMR                                  |
| `npm run build`     | Production build: prerendered pages + `/api/contact` |
| `npm run preview`   | Serve the production build locally                   |
| `npm run typecheck` | Type-check the whole project (`vue-tsc`)             |

## Deployment (Vercel)

`vercel.json` sets the build command to `npm run build`. Nitro's Vercel preset
serves all pages and images as static files and deploys `/api/contact` as a
serverless function.

Environment variables (see `.env.example`):

| Variable               | Purpose                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `NUXT_PUBLIC_SITE_URL` | Canonical domain for canonical URLs, Open Graph tags, sitemap, robots   |
| `NUXT_RESEND_API_KEY`  | Enables the contact form's email delivery (from resend.com)             |
| `NUXT_CONTACT_TO`      | Inbox that receives messages (defaults to the email in `data/contact`)  |
| `NUXT_CONTACT_FROM`    | Sender on a domain verified in Resend, e.g. `Portfolio <hi@domain.com>` |
| `NUXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional Cloudflare Turnstile check (set with the secret key) |
| `NUXT_TURNSTILE_SECRET_KEY`      | Optional; verifies the Turnstile token on the server          |
| `NUXT_TELEGRAM_BOT_TOKEN`        | Optional Telegram alert per message (token from @BotFather)   |
| `NUXT_TELEGRAM_CHAT_ID`          | Optional; your chat id with that bot                          |

Without `NUXT_RESEND_API_KEY` the API answers 503 and the form opens the
visitor's mail client instead, so messages are never silently lost. Resend's
default sender (`onboarding@resend.dev`) only delivers to the email address of
the Resend account itself.

Spam protection on `/api/contact`: a hidden honeypot field, a minimum fill time
(submissions under 3 seconds are dropped), and in-memory rate limits (3 messages
per visitor per 10 minutes, 20 per hour overall; per serverless instance, so
best effort). Turnstile is added on top when both of its keys are set; the site
key is built into the static pages, so redeploy after changing it.

Delivery: each message goes by email (Resend) and/or Telegram, whichever is
configured; the send succeeds if at least one channel delivers.

## Link previews, CV and page transitions

- **Link previews:** `npm run og` (also run by `npm run build`) renders a
  1200×630 card per project plus one for the home page into `public/og/`
  (`scripts/og-images.mjs`). They are generated, not committed.
- **CV download:** put the PDF at `public/files/chim-vine-cv.pdf`; the download
  buttons (hero, contact section, ⌘K menu) appear on the next build.
- **Page transitions:** View Transitions (`experimental.viewTransition`); a
  clicked project title glides into the case-study heading
  (`composables/useProjectMorph.ts`).

## Editing content

Content lives in `app/data/*.ts` — updating the portfolio means editing data,
not markup.

- **Experience and projects:** `app/data/experience.ts`. Experience is grouped by
  employer; an item with a `caseStudy` also becomes a project card and a
  `/projects/<id>` page. Add `screenshots` (images in `public/`) and `links`
  to a case study as you have them — those sections only render when present.
  `featured: true` gives a project a large card at the top of the grid.
- **Interface text:** `app/i18n/en.ts` (English) and `app/i18n/km.ts` (Khmer).
  Every English key must exist in Khmer; the type checker enforces it. Project
  write-ups stay in English in both languages.

## Structure

```
app/
├── assets/css/main.css     Design tokens (light + dark), base styles, effects
├── components/
│   ├── contact/            Contact channels and the form
│   ├── education/          Education card and its detail modal
│   ├── experience/         Employer group on the timeline
│   ├── layout/             Header and footer
│   ├── projects/           Project card, cover, architecture diagram
│   ├── sections/           One component per home-page section
│   └── ui/                 Primitives: button, modal, tags, command palette, toast
├── composables/            Locale, theme, palette, filter, contact form, scroll-spy…
├── data/                   Site content as typed data
├── i18n/                   English and Khmer interface text
├── layouts/                Page shell
├── pages/                  Home and /projects/[slug]
├── plugins/                v-reveal, v-spotlight, saved preferences
└── types/                  Shared TypeScript interfaces
server/api/contact.post.ts  Contact form → email (Resend)
shared/                     Code used by both app and server
public/                     Images and icons served as-is
```

## Notes

- Icons are bundled at build time from `@iconify-json/lucide` and
  `@iconify-json/simple-icons`; nothing is fetched from a CDN at runtime.
- Fonts match the BongKert Delivery web app: **Figtree** for Latin text and
  **Kantumruy Pro** for Khmer, both variable fonts self-hosted from
  `@fontsource-variable/*` (`app/assets/css/fonts.css`). Each is limited to its
  script with `unicode-range`, so the Khmer file only downloads when Khmer text
  is on screen.
- Images are optimised by `@nuxt/image` (WebP, responsive sizes) during the build.
