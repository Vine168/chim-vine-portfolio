import { existsSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import { contactChannels, email } from './app/data/contact'
import { projects } from './app/data/projects'
import { themeBootScript } from './shared/theme'

// Icon names that come from data files, or are picked in script, are invisible
// to the static scanner, so they are collected here and pre-bundled with the
// scanned ones.
const dataIcons = [
  ...contactChannels.map((channel) => channel.icon),
  ...projects.flatMap((project) => [
    ...(project.cover?.icon ? [project.cover.icon] : []),
    ...(project.caseStudy.links?.map((link) => link.icon) ?? []),
  ]),
  // Command palette and theme toggle.
  'lucide:house',
  'lucide:hash',
  'lucide:folder-git-2',
  'lucide:sun',
  'lucide:moon',
  'lucide:languages',
  'lucide:copy',
  'lucide:corner-down-left',
  'lucide:loader-circle',
  'lucide:send',
  'lucide:file-down',
]

// Set NUXT_PUBLIC_SITE_URL in the deployment environment to the real domain.
const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://chim-vine-portfolio.vercel.app'

// CV download: drop the PDF at this path and the buttons appear on the next
// build (hero, contact section, ⌘K menu). Without the file they stay hidden.
const cvPath = '/files/chim-vine-cv.pdf'
const cvUrl = existsSync(new URL(`./public${cvPath}`, import.meta.url)) ? cvPath : ''

const projectRoutes = projects.map((project) => `/projects/${project.id}`)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
  ],

  css: ['~/assets/css/main.css'],

  // Folders group components by role; the component name stays the file name
  // (HeroSection, not SectionsHeroSection).
  components: [{ path: '~/components', pathPrefix: false }],

  vite: {
    plugins: [tailwindcss()],
  },

  site: {
    url: siteUrl,
    name: 'Chim Vine — Full-Stack Developer',
  },

  runtimeConfig: {
    // Server-only; set as NUXT_RESEND_API_KEY / NUXT_CONTACT_TO / NUXT_CONTACT_FROM.
    // Without an API key the contact form falls back to the visitor's mail client.
    resendApiKey: '',
    contactTo: email,
    contactFrom: 'Portfolio <onboarding@resend.dev>',
    // Optional Cloudflare Turnstile check on the contact form; set both keys
    // (NUXT_TURNSTILE_SECRET_KEY / NUXT_PUBLIC_TURNSTILE_SITE_KEY) or neither.
    turnstileSecretKey: '',
    // Optional Telegram notification for each contact message.
    telegramBotToken: '',
    telegramChatId: '',
    public: { siteUrl, turnstileSiteKey: '', cvUrl },
  },

  app: {
    head: {
      link: [
        // Google's search-result icon wants a size that's a multiple of 48px.
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '512x512', href: '/favicon.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f6f5f1', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#121210', media: '(prefers-color-scheme: dark)' },
        // Google Search Console ownership check; must stay for the property to remain verified.
        { name: 'google-site-verification', content: 'uYKfbTO21J2W3guVX66f7l6FRnPJ35BKDH1QcYMWUd8' },
      ],
      // Runs before first paint: applies the saved / OS theme without a flash.
      script: [{ innerHTML: themeBootScript, tagPosition: 'head' }],
    },
  },

  // Icons ship inside the bundle: no Iconify API calls, no icon endpoint,
  // which also means they render in the prerendered HTML.
  icon: {
    mode: 'svg',
    provider: 'none',
    clientBundle: { scan: true, icons: dataIcons, sizeLimitKb: 256 },
  },

  // Pinned to IPX. Left on "auto", @nuxt/image switches to Vercel's runtime
  // optimiser when building on Vercel; its /_vercel/image URLs 404 during
  // prerendering and fail the build. IPX writes images out as static files.
  image: {
    provider: 'ipx',
    format: ['webp'],
    quality: 80,
    densities: [1, 2],
  },

  // Every page is prerendered to static HTML (crawlers get full markup); only
  // /api/contact runs as a serverless function.
  nitro: {
    prerender: { crawlLinks: true, routes: ['/', '/404.html', ...projectRoutes] },
  },

  sitemap: {
    urls: projectRoutes,
  },

  typescript: {
    strict: true,
  },

  // Cross-fades between pages and lets a project title glide into its case
  // study (composables/useProjectMorph.ts). Skipped for reduced motion and in
  // browsers without the View Transitions API.
  experimental: {
    viewTransition: true,
  },
})
