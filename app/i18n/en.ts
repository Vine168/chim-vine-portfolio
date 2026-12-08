import { profile } from '../data/profile'

/**
 * Interface text in English — the source of truth for every message key.
 * `{name}` placeholders are filled in by t(key, { name: value }).
 *
 * Project and experience write-ups are not here: they stay in English in
 * app/data and are shown as-is in both languages.
 */
export const en = {
  'meta.skip': 'Skip to content',

  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.experience': 'Experience',
  'nav.skills': 'Skills',
  'nav.education': 'Education',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Open menu',
  'nav.closeMenu': 'Close menu',
  'nav.search': 'Search',
  'nav.themeToDark': 'Switch to dark mode',
  'nav.themeToLight': 'Switch to light mode',
  'nav.language': 'Switch language',

  'profile.role': profile.role,
  'profile.location': profile.location,
  'profile.availability': profile.availability,
  'profile.headline': profile.headline,
  'profile.summary.0': profile.summary[0]!,
  'profile.summary.1': profile.summary[1]!,

  'hero.intro':
    'Full-stack developer in Phnom Penh, building web apps, REST APIs and admin dashboards for private and public sector clients.',
  'hero.titleLead': 'I build web products end to end,',
  'hero.titleRest': 'from the database to deployment.',
  'hero.selected': 'Selected work',
  'hero.ctaProjects': 'View projects',
  'hero.ctaContact': 'Get in touch',
  'cv.download': 'Download CV',
  'hero.explore': 'or press {key} to explore',

  'about.eyebrow': 'About',
  'about.title': 'A developer who works across the whole stack.',
  'about.based': 'Based in',
  'about.code': 'Code',
  'about.localTime': 'Local time',
  'about.studying': 'Studying',
  'about.studyingValue': 'BSc Computer Science, Software Engineering',
  'about.building': 'Building',
  'about.buildingValue':
    'An offline-first study app helping Grade 12 students revise for the national exam.',
  'about.teaching': 'Teaching',
  'about.teachingValue': 'Maths for secondary and high-school students, since 2023.',
  'about.languages': 'Languages',
  'about.languagesValue': 'Khmer (native) · English (professional)',

  'projects.eyebrow': 'Work',
  'projects.title': 'Work I’ve shipped',
  'projects.description':
    'Production platforms, an internship and personal projects. Filter by technology, or open a project for the full case study.',
  'projects.all': 'All',
  'projects.filterLabel': 'Filter projects by technology',
  'projects.showing': '{count} of {total} projects use {tech}',
  'projects.clear': 'Clear filter',
  'projects.caseStudy': 'Case study',
  'projects.view': 'View case study',

  'experience.eyebrow': 'Experience',
  'experience.title': 'Where I have worked',
  'experience.description':
    'Roles and the projects inside them, most recent first. Projects with a case study open their own page.',
  'experience.projects': 'Projects',

  'skills.eyebrow': 'Skills',
  'skills.title': 'Technologies I work with',
  'skills.description': 'Pick a technology to see the projects where I used it.',
  'skills.usedIn': 'Show {count} projects using {tech}',

  'education.eyebrow': 'Education',
  'education.title': 'Academic background',
  'education.description': 'Formal study plus the competitions and certifications alongside it.',
  'education.details': 'Details',
  'education.detailsAbout': 'about {school}',
  'education.courses': 'Key courses',
  'education.achievements': 'Achievements',
  'education.close': 'Close',

  'references.eyebrow': 'References',
  'references.title': 'People who can speak to my work',
  'references.description': 'Contact details are shared on request — send me a message below.',

  'contact.eyebrow': 'Contact',
  'contact.title': 'Have a role or a project in mind? Let’s talk.',
  'contact.description':
    'I’m open to full-stack and frontend roles, freelance work and collaboration. The fastest way to reach me is email or Telegram.',
  'contact.details': 'Contact details',
  'contact.direct': 'Or write to me directly',
  'contact.copy': 'Copy email address',
  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.address': 'Address',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'contact.telegram': 'Telegram',

  'form.name': 'Name',
  'form.email': 'Email',
  'form.message': 'Message',
  'form.send': 'Send message',
  'form.sending': 'Sending…',
  'form.privacy': 'Goes straight to my inbox. Your details are only used to reply.',
  'form.sent': 'Thanks — your message is on its way. I’ll reply by email.',
  'form.mailto': 'Your email app should now be open with the message ready to send.',
  'form.failed': 'Something went wrong sending that. Please email me directly at {email}.',
  'form.limited': 'You’ve sent a few messages already. Please try again in a few minutes, or email me directly at {email}.',
  'form.unverified': 'I couldn’t confirm you’re not a bot. Please try again, or email me directly at {email}.',
  'form.errorName': 'Please enter your name.',
  'form.errorEmail': 'Please enter your email address.',
  'form.errorEmailInvalid': 'Please enter a valid email address.',
  'form.errorMessage': 'Please write a short message.',
  'form.errorTooLong': 'That’s a little long — please keep it under {max} characters.',

  'footer.built': 'Built with Nuxt and Tailwind CSS.',
  'footer.top': 'Back to top',

  'palette.label': 'Command menu',
  'palette.placeholder': 'Search sections, projects and actions…',
  'palette.empty': 'No results for “{query}”',
  'palette.navigate': 'Go to',
  'palette.projects': 'Projects',
  'palette.actions': 'Actions',
  'palette.links': 'Links',
  'palette.home': 'Home',
  'palette.copyEmail': 'Copy email address',
  'palette.toggleTheme': 'Toggle dark mode',
  'palette.switchLanguage': 'ប្ដូរទៅភាសាខ្មែរ (Switch to Khmer)',
  'palette.hintNavigate': 'navigate',
  'palette.hintSelect': 'select',
  'palette.hintClose': 'close',
  'toast.emailCopied': 'Email address copied',

  'case.back': 'All projects',
  'case.overview': 'Overview',
  'case.built': 'What I built',
  'case.architecture': 'Architecture',
  'case.architectureNote': 'How the pieces fit together, from the people using it to where it runs.',
  'case.stack': 'Stack',
  'case.role': 'Role',
  'case.period': 'Timeline',
  'case.company': 'Company',
  'case.screenshots': 'Screenshots',
  'case.links': 'Links',
  'case.previous': 'Previous project',
  'case.next': 'Next project',
  'case.ctaTitle': 'Building something similar?',
  'case.ctaBody': 'I’m open to full-stack and frontend roles, freelance work and collaboration.',
  'case.englishOnly': '',

  'error.label': 'Error {code}',
  'error.notFoundTitle': 'This page does not exist',
  'error.notFoundBody': 'The page you were looking for has moved or never existed.',
  'error.genericTitle': 'Something went wrong',
  'error.genericBody': 'An unexpected error occurred. Please try again.',
  'error.back': 'Back to the portfolio',
}

export type MessageKey = keyof typeof en
