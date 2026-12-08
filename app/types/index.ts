import type { MessageKey } from '../i18n/en'

export interface NavItem {
  id: string
  /** Key into the i18n messages, e.g. `nav.about`. */
  labelKey: MessageKey
}

export interface Profile {
  name: string
  role: string
  headline: string
  summary: string[]
  location: string
  availability: string
  /** Square portrait shown in the hero and used as the Open Graph image. */
  heroPortrait: string
  github: string
}

export interface Education {
  id: string
  period: string
  school: string
  degree: string
  summary: string
  detail?: string
  image: string
  courses: string[]
  achievements: string[]
}

/** How a project is pictured on its card and case-study header. */
export interface Cover {
  /** Image in public/. Leave out to show `icon` instead. */
  src?: string
  /** `cover` crops photos to fill; `contain` shows logos whole. */
  fit: 'cover' | 'contain'
  /** Any CSS background, shown behind logos and icons. */
  background: string
  icon?: string
  /** Logos that are small or square look better smaller than the frame. */
  compact?: boolean
  /** Wide banners fill the frame's width instead of being inset. */
  wide?: boolean
}

export interface ArchitectureLayer {
  label: string
  nodes: string[]
}

export interface CaseStudy {
  /** One line for the project card. */
  tagline: string
  /** The brief: what the product is and what it needed. */
  context: string
  architecture: ArchitectureLayer[]
  featured?: boolean
  links?: { label: string; href: string; icon: string }[]
  /** Screenshots in public/. The gallery only renders when there are some. */
  screenshots?: { src: string; alt: string; caption?: string }[]
}

/** One project or engagement inside an experience group. */
export interface ExperienceItem {
  id: string
  period: string
  role: string
  project: string
  summary: string
  stack: string[]
  highlights: string[]
  cover?: Cover
  /** Items with a case study get a project card and a /projects/<id> page. */
  caseStudy?: CaseStudy
}

/** An employer (or self-directed work) and the projects done there. */
export interface ExperienceGroup {
  id: string
  company: string
  role: string
  period: string
  summary?: string
  icon: string
  items: ExperienceItem[]
}

export interface Project extends ExperienceItem {
  company: string
  caseStudy: CaseStudy
}

export interface Skill {
  name: string
  // Iconify name, or `image` for a logo that ships as a file in public/.
  icon?: string
  image?: string
}

export interface SkillGroup {
  id: string
  title: string
  description: string
  skills: Skill[]
}

export interface ContactChannel {
  /** Key into the i18n messages for the visible label. */
  labelKey: MessageKey
  label: string
  value: string
  // Omitted for details that are not a link, such as the address.
  href?: string
  icon: string
  external?: boolean
}

export interface Reference {
  name: string
  title: string
  organization: string
  // Publish only with the referee's consent: the site is public and indexed.
  phone?: string
  email?: string
}
