import type { NavItem, Profile } from '../types'

export const navigation: NavItem[] = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'skills', labelKey: 'nav.skills' },
  { id: 'education', labelKey: 'nav.education' },
  { id: 'contact', labelKey: 'nav.contact' },
]

// English source text. The Khmer versions of the visible strings live in
// app/i18n/km.ts; this file stays English because it also feeds the SEO tags.
export const profile: Profile = {
  name: 'Chim Vine',
  role: 'Full-Stack Developer',
  headline:
    'I build web applications, REST APIs and admin dashboards — from the database through to deployment.',
  summary: [
    'I’m a full-stack developer and Computer Science student specializing in Software Engineering at the Cambodia Academy of Digital Technology (CADT). I build web applications, REST APIs, admin dashboards and database-driven systems, and the deployment workflows that ship them — using React, NestJS, Node.js, PostgreSQL, MySQL, Docker and CI/CD.',
    'At Bongkert Solution I’ve contributed to production platforms for the private and public sector, among them a delivery platform, a Ministry of Interior association management system and a Khmer/English map service. Before that I interned at Phillip Bank, rebuilding the static Phillip Trustee website into a dynamic content-management platform.',
  ],
  location: 'Phnom Penh, Cambodia',
  availability: 'Open to full-stack and frontend roles',
  heroPortrait: '/profile-hero.jpg',
  github: 'https://github.com/Vine168',
}
