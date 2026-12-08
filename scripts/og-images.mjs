/**
 * Generates the link-preview ("Open Graph") images: public/og/home.png and
 * public/og/<project-id>.png, 1200×630, in the site's paper/ink/cobalt style.
 *
 * Runs before every build (see "build" in package.json), so the images always
 * match the data files. Satori lays the card out as SVG; sharp, which the
 * build already uses for @nuxt/image, turns it into a PNG.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createJiti } from 'jiti'
import satori from 'satori'
import sharp from 'sharp'

const root = fileURLToPath(new URL('..', import.meta.url))
const outDir = `${root}public/og`

// The data files are TypeScript; jiti (already used by Nuxt) loads them as is.
const jiti = createJiti(import.meta.url)
const { projects } = await jiti.import(`${root}app/data/projects.ts`)
const { profile } = await jiti.import(`${root}app/data/profile.ts`)
const { en } = await jiti.import(`${root}app/i18n/en.ts`)

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://chim-vine-portfolio.vercel.app'
const siteLabel = siteUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

const font = (weight) =>
  readFile(`${root}node_modules/@fontsource/figtree/files/figtree-latin-${weight}-normal.woff`)
const fonts = [
  { name: 'Figtree', data: await font(400), weight: 400, style: 'normal' },
  { name: 'Figtree', data: await font(500), weight: 500, style: 'normal' },
  { name: 'Figtree', data: await font(600), weight: 600, style: 'normal' },
]

// Same tokens as app/assets/css/main.css.
const color = {
  paper: '#f6f5f1',
  ink: '#151412',
  muted: '#6e6a61',
  faint: '#8a857a',
  line: '#dcd8ce',
  brand: '#2e43e0',
}

/** Minimal element factory in the shape Satori expects. */
const h = (type, style, ...children) => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.flat() },
})

const card = (...children) =>
  h(
    'div',
    {
      // Satori adds padding outside the size, so size the content box.
      width: 1200 - 2 * 72,
      height: 630 - 2 * 64,
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '64px 72px',
      background: color.paper,
      color: color.ink,
      fontFamily: 'Figtree',
    },
    ...children,
  )

const topRow = (right) =>
  h(
    'div',
    { justifyContent: 'space-between', alignItems: 'center', fontSize: 24 },
    h('div', { fontWeight: 600 }, profile.name),
    h('div', { color: color.muted }, right),
  )

const bottomRow = (left, right) =>
  h(
    'div',
    {
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: 32,
      borderTop: `2px solid ${color.ink}`,
      paddingTop: 22,
      fontSize: 24,
    },
    left,
    h('div', { color: color.muted, flexShrink: 0 }, right),
  )

function projectCard(project, index) {
  const title = project.project
  const titleSize = title.length > 30 ? 64 : title.length > 20 ? 76 : 92
  return card(
    topRow(`Case study · ${String(index + 1).padStart(2, '0')}`),
    h(
      'div',
      { flexDirection: 'column', gap: 24 },
      h(
        'div',
        { fontSize: titleSize, fontWeight: 500, letterSpacing: -2, lineHeight: 1.04 },
        title,
      ),
      h(
        'div',
        { fontSize: 34, color: color.muted, lineHeight: 1.3, maxWidth: 960 },
        project.caseStudy.tagline,
      ),
    ),
    bottomRow(
      h('div', { color: color.brand, flexWrap: 'wrap' }, project.stack.slice(0, 6).join('  ·  ')),
      `${project.company} · ${siteLabel}`,
    ),
  )
}

async function homeCard() {
  const portrait = await sharp(`${root}public${profile.heroPortrait}`)
    .resize(300, 300)
    .grayscale()
    .jpeg({ quality: 85 })
    .toBuffer()

  return card(
    topRow(`${profile.role} · ${profile.location}`),
    h(
      'div',
      { justifyContent: 'space-between', alignItems: 'flex-end', gap: 56 },
      h(
        'div',
        {
          flexDirection: 'column',
          fontSize: 68,
          fontWeight: 500,
          letterSpacing: -1.8,
          lineHeight: 1.06,
          flex: 1,
        },
        h('div', {}, en['hero.titleLead']),
        h('div', { color: color.faint }, en['hero.titleRest']),
      ),
      {
        type: 'img',
        props: {
          src: `data:image/jpeg;base64,${portrait.toString('base64')}`,
          width: 260,
          height: 260,
          style: { borderRadius: 4, objectFit: 'cover' },
        },
      },
    ),
    bottomRow(
      h('div', { alignItems: 'center', gap: 12 }, [
        h('div', { width: 12, height: 12, borderRadius: 12, background: color.brand }),
        h('div', {}, profile.availability),
      ]),
      siteLabel,
    ),
  )
}

async function render(element, file) {
  const svg = await satori(element, { width: 1200, height: 630, fonts })
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`${outDir}/${file}`)
}

await mkdir(outDir, { recursive: true })
await render(await homeCard(), 'home.png')
await Promise.all(projects.map((project, index) => render(projectCard(project, index), `${project.id}.png`)))
console.log(`[og] wrote ${projects.length + 1} images to public/og/`)
