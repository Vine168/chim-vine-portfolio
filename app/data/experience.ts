import type { ExperienceGroup, ExperienceItem } from '../types'

/*
 * Experience, grouped by employer. Most recent first — the timeline and the
 * project grid render in array order.
 *
 * An item with a `caseStudy` also becomes a project card and gets its own page
 * at /projects/<id>. Case-study text sticks to what the work involved; add
 * outcomes (numbers, users, launch dates) and `screenshots` as you have them.
 */
export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'bongkert-solution',
    company: 'Bongkert Solution',
    role: 'Full-Stack Developer',
    period: 'Dec 2025 – Sep 2026',
    summary:
      'Production platforms for private and public sector clients: delivery, government services, media, subscriptions and maps.',
    icon: 'lucide:building-2',
    items: [
      {
        id: 'bongkert-delivery',
        period: 'Jul – Sep 2026',
        role: 'Full-Stack Developer',
        project: 'BongKert Delivery',
        summary: 'A delivery platform made up of customer, driver and admin applications.',
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Docker', 'Portainer', 'CI/CD'],
        highlights: [
          'Developed features across the customer, driver and admin applications.',
          'Built REST APIs using NestJS, Prisma and PostgreSQL.',
          'Implemented delivery order, user and driver management workflows.',
          'Supported deployment using Docker, Portainer and CI/CD.',
          'Integrated the frontend applications with backend services and resolved API issues.',
        ],
        cover: {
          src: '/experience/bongkert-delivery.jpg',
          fit: 'contain',
          // The logo file has a white background, so the frame matches it.
          background: '#ffffff',
        },
        caseStudy: {
          featured: true,
          tagline: 'Customer, driver and admin apps running on one NestJS backend.',
          context:
            'BongKert Delivery serves three groups of people: customers who place orders, drivers who carry them out and the admins who run day-to-day operations. Each group has its own application, and all three run on one shared backend, so an order created by a customer is the same record a driver picks up and an admin oversees.',
          architecture: [
            { label: 'Clients', nodes: ['Customer app', 'Driver app', 'Admin dashboard'] },
            { label: 'API', nodes: ['NestJS REST API'] },
            { label: 'Data', nodes: ['Prisma ORM', 'PostgreSQL'] },
            { label: 'Delivery', nodes: ['Docker', 'Portainer', 'CI/CD'] },
          ],
        },
      },
      {
        id: 'association-public-digital-service',
        period: 'May – Jul 2026',
        role: 'Full-Stack Developer',
        project: 'Association Public Digital Service',
        summary: 'An association management platform for the Ministry of Interior.',
        stack: ['NestJS', 'Prisma', 'PostgreSQL', 'ABA PayWay'],
        highlights: [
          'Developed features for the Ministry of Interior’s association management platform.',
          'Implemented multi-user and multi-organization management.',
          'Integrated ABA PayWay payment and transaction workflows.',
          'Developed file import/export and administrative forms.',
          'Maintained and debugged APIs using NestJS, Prisma and PostgreSQL.',
        ],
        cover: {
          src: '/experience/association-public-digital-service.png',
          // A wide banner: shown whole (cropping cuts the Khmer title).
          fit: 'contain',
          wide: true,
          background: '#1d3327',
        },
        caseStudy: {
          featured: true,
          tagline: 'Multi-organization management and ABA PayWay payments for a ministry.',
          context:
            'A public digital service built for the Ministry of Interior to manage associations. One platform holds many organizations, each with many users, and covers the administrative side end to end: forms, bulk file import and export, and fee payments through ABA PayWay.',
          architecture: [
            { label: 'Users', nodes: ['Organization users', 'Ministry admins'] },
            { label: 'API', nodes: ['NestJS REST API', 'Multi-organization access'] },
            { label: 'Data', nodes: ['Prisma ORM', 'PostgreSQL'] },
            { label: 'Integrations', nodes: ['ABA PayWay', 'File import / export'] },
          ],
        },
      },
      {
        id: 'moi-tv',
        period: 'Mar – May 2026',
        role: 'Full-Stack Developer',
        project: 'MOI TV',
        summary: 'Feature work and maintenance on the MOI TV admin dashboard and backend.',
        stack: ['React', 'NestJS'],
        highlights: [
          'Developed and maintained admin dashboard features using React.',
          'Built and integrated backend APIs using NestJS.',
          'Worked on authentication, database operations and API integration.',
          'Fixed bugs and improved existing platform functionality.',
        ],
        cover: {
          src: '/experience/moi-tv.png',
          fit: 'contain',
          background: '#ffffff',
        },
        caseStudy: {
          tagline: 'Admin dashboard features and NestJS APIs for a media platform.',
          context:
            'MOI TV is run from an admin dashboard backed by a NestJS API. My work covered both sides: new dashboard features, the endpoints behind them, authentication and database work, and fixes to existing functionality.',
          architecture: [
            { label: 'Admin', nodes: ['React dashboard'] },
            { label: 'API', nodes: ['NestJS REST API', 'Authentication'] },
            { label: 'Data', nodes: ['Database'] },
          ],
        },
      },
      {
        id: 'feng-shui',
        period: 'Jan – Mar 2026',
        role: 'Full-Stack Developer',
        project: 'Feng Shui Project',
        summary:
          'A feng shui platform with subscriptions, promotions and payments, run from an admin dashboard.',
        stack: ['React', 'Express', 'Prisma', 'MySQL', 'Docker', 'Portainer'],
        highlights: [
          'Developed the admin dashboard and backend APIs using React, Express, Prisma and MySQL.',
          'Implemented authentication, user management and role-based permissions.',
          'Integrated subscriptions, promotions and payment workflows.',
          'Supported deployment and application management using Docker and Portainer.',
        ],
        cover: {
          src: '/experience/feng-shui.jpg',
          fit: 'contain',
          background: '#2b2b2b',
        },
        caseStudy: {
          tagline: 'Subscriptions, promotions and payments, managed from one dashboard.',
          context:
            'A feng shui platform whose business runs on subscriptions, promotions and payments. The admin dashboard is where staff manage users and their permissions, and where that commercial side is configured.',
          architecture: [
            { label: 'Admin', nodes: ['React dashboard'] },
            { label: 'API', nodes: ['Express REST API', 'Role-based permissions'] },
            { label: 'Data', nodes: ['Prisma ORM', 'MySQL'] },
            { label: 'Business', nodes: ['Subscriptions', 'Promotions', 'Payments'] },
            { label: 'Delivery', nodes: ['Docker', 'Portainer'] },
          ],
        },
      },
      {
        id: 'roktenh-map-service',
        period: 'Dec 2025 – Jan 2026',
        role: 'Frontend Developer',
        project: 'RokTenh Map Service',
        summary: 'A map service with routing, geocoding and place search, in Khmer and English.',
        stack: ['Next.js', 'React', 'TypeScript'],
        highlights: [
          'Developed responsive map interfaces using Next.js, React and TypeScript.',
          'Integrated APIs for routing, geocoding and place search.',
          'Implemented authentication, API key management and request logs.',
          'Added Khmer/English localization and a responsive UI.',
        ],
        cover: {
          src: '/experience/roktenh-map-service.png',
          fit: 'contain',
          compact: true,
          background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        },
        caseStudy: {
          tagline: 'Routing, geocoding and place search, in Khmer and English.',
          context:
            'RokTenh is a map service offering routing, geocoding and place search. I worked on the web front end: the map interfaces people use day to day, and the developer-facing side where users sign in, manage API keys and review their request logs.',
          architecture: [
            { label: 'Web', nodes: ['Next.js app', 'Khmer / English UI'] },
            { label: 'Map APIs', nodes: ['Routing', 'Geocoding', 'Place search'] },
            { label: 'Developer', nodes: ['Authentication', 'API keys', 'Request logs'] },
          ],
        },
      },
    ],
  },
  {
    id: 'phillip-bank',
    company: 'Phillip Bank',
    role: 'Web Developer Intern',
    period: 'May – Aug 2025',
    summary: 'Four-month internship with Phillip Bank’s web development team.',
    icon: 'lucide:landmark',
    items: [
      {
        id: 'phillip-trustee',
        period: 'May – Aug 2025',
        role: 'Web Developer Intern',
        project: 'Phillip Trustee Website',
        summary: 'Rebuilt a static website into a dynamic content-management platform.',
        stack: ['Nuxt', 'NestJS', 'Prisma', 'PostgreSQL'],
        highlights: [
          'Rebuilt a static website into a dynamic content-management platform.',
          'Developed frontend and backend features using Nuxt, NestJS, Prisma and PostgreSQL.',
          'Implemented authentication, RBAC and admin content management.',
          'Improved website maintainability and administrative workflows.',
        ],
        cover: {
          src: '/experience/phillip-bank.png',
          fit: 'cover',
          background: '#1e3a8a',
        },
        caseStudy: {
          tagline: 'A static bank website rebuilt as a content-managed platform.',
          context:
            'Phillip Trustee’s website was static. During a four-month internship with Phillip Bank’s web team, I worked on rebuilding it as a dynamic platform with an admin area, so the people who maintain the site manage its content themselves, with role-based access controlling who can change what.',
          architecture: [
            { label: 'Web', nodes: ['Nuxt website', 'Admin CMS'] },
            { label: 'API', nodes: ['NestJS REST API', 'Auth + RBAC'] },
            { label: 'Data', nodes: ['Prisma ORM', 'PostgreSQL'] },
          ],
        },
      },
    ],
  },
  {
    id: 'cadt-capstone',
    company: 'CADT — Capstone Project',
    role: 'Frontend Developer',
    period: 'Jan – Apr 2025',
    icon: 'lucide:graduation-cap',
    items: [
      {
        id: 'cadt-capstone',
        period: 'Jan – Apr 2025',
        role: 'Frontend Developer',
        project: 'Pregnancy management web application',
        summary:
          'Team capstone project: a management system for tracking pregnancy records and appointments.',
        stack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
        highlights: [
          'Owned the user interface: responsive layouts, form flows and component structure.',
          'Integrated the front end with the team’s REST API and handled loading and error states.',
          'Collaborated with the backend developers on the API contract.',
        ],
        cover: {
          src: '/experience/cadt-capstone.png',
          fit: 'cover',
          background: '#f1f5f9',
        },
        caseStudy: {
          tagline: 'A team-built system for pregnancy records and appointments.',
          context:
            'Our capstone team built a web application for tracking pregnancy records and appointments. I owned the user interface and its integration with the REST API the backend developers on the team were building.',
          architecture: [
            { label: 'Web', nodes: ['React UI', 'Tailwind CSS'] },
            { label: 'API', nodes: ['Node.js REST API'] },
            { label: 'Data', nodes: ['MongoDB'] },
          ],
        },
      },
    ],
  },
  {
    id: 'personal',
    company: 'Personal Project',
    role: 'Full-Stack Developer',
    period: 'Dec 2024 – Present',
    icon: 'lucide:smartphone',
    items: [
      {
        id: 'nites-app',
        period: 'Dec 2024 – Present',
        role: 'Full-Stack Developer',
        project: 'Nites — study app for Grade 12 students',
        summary:
          'A mobile app that works offline, built to help Grade 12 students revise for the national exam.',
        stack: ['Flutter', 'SQLite', 'Firebase'],
        highlights: [
          'Designed and built the full app: navigation, state management and screen layouts.',
          'Implemented local persistence with SQLite so the app stays usable without a connection.',
          'Shipped iteratively based on feedback from students using it.',
        ],
        cover: {
          fit: 'contain',
          icon: 'lucide:book-open-check',
          background: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)',
        },
        caseStudy: {
          tagline: 'An offline-first study app for Grade 12 national-exam revision.',
          context:
            'Nites helps Grade 12 students revise for the national exam. Revision content is stored on the device, so the app stays usable without a connection, and it has grown release by release from the feedback of the students using it.',
          architecture: [
            { label: 'App', nodes: ['Flutter'] },
            { label: 'On device', nodes: ['SQLite'] },
            { label: 'Cloud', nodes: ['Firebase'] },
          ],
        },
      },
    ],
  },
  {
    id: 'tutoring',
    company: 'Self-employed',
    role: 'Maths Teacher',
    period: 'May 2023 – Present',
    icon: 'lucide:calculator',
    items: [
      {
        id: 'math-teacher',
        period: 'May 2023 – Present',
        role: 'Maths Teacher',
        project: 'Mathematics tutoring',
        summary:
          'I teach mathematics to secondary school and high school students, helping them understand concepts and prepare for exams.',
        stack: ['Google Meet', 'Zoom', 'Microsoft Teams', 'At Home Learning'],
        highlights: [],
      },
    ],
  },
]

/** Every item, flat, in timeline order. */
export const experiences: ExperienceItem[] = experienceGroups.flatMap((group) => group.items)
