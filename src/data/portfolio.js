/**
 * Single source of truth for ALL site content.
 *
 * Components must never hardcode copy — they read from this object.
 * Later this file will be replaced by API data with the same shape, so keep
 * keys stable and values serialisable (strings, numbers, arrays, objects).
 *
 * Icons are referenced by name (string) and resolved in components/ui/Icon.jsx.
 */

const portfolio = {
  /* ------------------------------------------------------------------ */
  /* Site / meta                                                         */
  /* ------------------------------------------------------------------ */
  meta: {
    title: 'Alex Carter — Full-Stack Engineer',
    description:
      'Full-stack engineer building fast, reliable products with React, Node.js and cloud infrastructure.',
    logoText: 'Alex Carter',
  },

  /* ------------------------------------------------------------------ */
  /* Personal info                                                       */
  /* ------------------------------------------------------------------ */
  personal: {
    name: 'Alex Carter',
    firstName: 'Alex',
    initials: 'AC',
    role: 'Full-Stack Engineer',
    tagline:
      'I design and build fast, accessible web products — from polished interfaces to the APIs and infrastructure behind them.',
    location: 'Bengaluru, India',
    timezone: 'IST (UTC+5:30)',
    email: 'hello@example.com',
    phone: '+91 00000 00000',
    resumeUrl: '/resume.pdf',
    avatar: '/avatar.jpg',
    socials: [
      { label: 'GitHub', href: 'https://github.com/username', icon: 'github' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/username', icon: 'linkedin' },
      { label: 'X', href: 'https://x.com/username', icon: 'x' },
      { label: 'Email', href: 'mailto:hello@example.com', icon: 'mail' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Availability                                                        */
  /* ------------------------------------------------------------------ */
  availability: {
    isAvailable: true,
    label: 'Available for freelance & full-time work',
    shortLabel: 'Open to work',
    unavailableLabel: 'Currently booked',
    note: 'Open to full-time roles and select freelance projects from January 2027.',
  },

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */
  navigation: {
    links: [
      { label: 'About', target: 'about' },
      { label: 'Skills', target: 'skills' },
      { label: 'Experience', target: 'experience' },
      { label: 'Projects', target: 'projects' },
      { label: 'Services', target: 'services' },
      { label: 'Contact', target: 'contact' },
    ],
    cta: { label: 'Hire Me', target: 'contact' },
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    homeLabel: 'Back to top',
    ariaLabel: 'Primary',
    menuLabel: 'Site menu',
    menuSocialLabel: 'Elsewhere',
  },

  /* ------------------------------------------------------------------ */
  /* Hero                                                                */
  /* ------------------------------------------------------------------ */
  hero: {
    greeting: "Hi, I'm",
    // Cycled by the typing animation. The first one is shown when motion is reduced.
    roles: ['Full Stack Developer', 'React Specialist', 'UI Engineer'],
    valueProp:
      'I build fast, scalable and beautiful web apps that help businesses grow — from first prototype to production.',
    ctas: {
      hire: { label: 'Hire Me', target: 'contact', icon: 'arrow-right' },
      work: { label: 'View My Work', target: 'projects' },
      cv: { label: 'Download CV', icon: 'download' },
    },
    socialsLabel: 'Find me on',
    scrollLabel: 'Scroll',
    scrollTarget: 'about',
    // Code-editor card on the right (desktop).
    codeCard: {
      filename: 'about-me.json',
      language: 'JSON',
      encoding: 'UTF-8',
      content: {
        name: 'Alex Carter',
        role: 'Full Stack Developer',
        location: 'Bengaluru, India',
        experience: '5+ years',
        stack: ['React', 'Node.js', 'TypeScript', 'AWS'],
        focus: 'Fast, accessible products',
        openToWork: true,
        email: 'hello@example.com',
      },
    },
    floatingTags: [
      { label: 'React', icon: 'code' },
      { label: 'Node.js', icon: 'server' },
      { label: '5+ yrs', icon: 'briefcase' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Stats                                                               */
  /* ------------------------------------------------------------------ */
  stats: [
    { value: 5, suffix: '+', label: 'Years Experience' },
    { value: 40, suffix: '+', label: 'Projects Completed' },
    { value: 25, suffix: '+', label: 'Happy Clients' },
    { value: 20, suffix: '+', label: 'Technologies' },
  ],

  /* ------------------------------------------------------------------ */
  /* Section headings                                                    */
  /* ------------------------------------------------------------------ */
  sections: {
    about: {
      index: '01',
      label: 'About',
      title: 'Engineering with taste and rigor.',
      subtitle: 'A short introduction to who I am and how I work.',
    },
    skills: {
      index: '02',
      label: 'Skills',
      title: 'The tools I reach for.',
      subtitle: 'A pragmatic stack, chosen for reliability and speed of delivery.',
    },
    experience: {
      index: '03',
      label: 'Experience',
      title: 'Where I have worked.',
      subtitle: 'Teams and products I have helped build.',
    },
    projects: {
      index: '04',
      label: 'Projects',
      title: 'Selected work.',
      subtitle: 'A few projects I am proud of, from side projects to production systems.',
    },
    services: {
      index: '05',
      label: 'Services',
      title: 'How I can help.',
      subtitle: 'End-to-end product engineering for startups and growing teams.',
    },
    testimonials: {
      index: '06',
      label: 'Testimonials',
      title: 'Kind words.',
      subtitle: 'What people I have worked with say.',
    },
    contact: {
      index: '07',
      label: 'Contact',
      title: "Let's build something great.",
      subtitle: 'Have a project or role in mind? I usually reply within a day.',
    },
  },

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  about: {
    paragraphs: [
      'I am a full-stack engineer with a focus on product quality — interfaces that feel fast, systems that stay up, and code that the next engineer can understand.',
      'Over the last five years I have worked across early-stage startups and larger product teams, owning features from the first sketch to production monitoring.',
      'Outside of work I contribute to open source, write about frontend performance, and spend too much time tuning my editor.',
    ],
    highlights: [
      'Product-minded engineering',
      'Performance & accessibility',
      'Clean, documented APIs',
      'Mentoring & code review',
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Skills (grouped)                                                    */
  /* ------------------------------------------------------------------ */
  skills: [
    {
      category: 'Frontend',
      icon: 'layout',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Redux Toolkit'],
    },
    {
      category: 'Backend',
      icon: 'server',
      items: ['Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      category: 'Cloud & DevOps',
      icon: 'cloud',
      items: ['AWS', 'Docker', 'GitHub Actions', 'Vercel', 'Nginx', 'Terraform'],
    },
    {
      category: 'Tools & Practices',
      icon: 'wrench',
      items: ['Git', 'Jest', 'Playwright', 'Figma', 'REST', 'GraphQL'],
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Experience                                                          */
  /* ------------------------------------------------------------------ */
  experience: [
    {
      company: 'Northwind Labs',
      role: 'Senior Software Engineer',
      type: 'Full-time',
      location: 'Remote',
      start: 'Jan 2024',
      end: 'Present',
      url: 'https://example.com',
      summary:
        'Leading frontend architecture for a B2B analytics platform used by 300+ companies.',
      achievements: [
        'Cut dashboard load time by 48% through code-splitting and query caching.',
        'Built a shared component library adopted by 4 product teams.',
        'Mentored 3 junior engineers through structured code review.',
      ],
      tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    },
    {
      company: 'Brightpath',
      role: 'Software Engineer',
      type: 'Full-time',
      location: 'Bengaluru, India',
      start: 'Jun 2021',
      end: 'Dec 2023',
      url: 'https://example.com',
      summary: 'Full-stack engineer on the payments and onboarding squad.',
      achievements: [
        'Shipped a new onboarding flow that lifted activation by 22%.',
        'Migrated legacy REST endpoints to a typed GraphQL gateway.',
      ],
      tech: ['Next.js', 'GraphQL', 'AWS', 'Redis'],
    },
    {
      company: 'Freelance',
      role: 'Web Developer',
      type: 'Contract',
      location: 'Remote',
      start: 'Jan 2020',
      end: 'May 2021',
      url: '',
      summary: 'Designed and built websites and dashboards for small businesses.',
      achievements: ['Delivered 15+ client projects on time and on budget.'],
      tech: ['React', 'Express', 'MongoDB'],
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Projects                                                            */
  /* ------------------------------------------------------------------ */
  projects: [
    {
      title: 'Pulseboard',
      description:
        'Real-time analytics dashboard with live charts, team workspaces and role-based access control.',
      image: '/projects/pulseboard.jpg',
      tags: ['React', 'WebSockets', 'PostgreSQL'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/username/pulseboard',
      featured: true,
    },
    {
      title: 'Shipfast API',
      description:
        'Production-ready Node.js API starter with auth, rate limiting, observability and CI baked in.',
      image: '/projects/shipfast.jpg',
      tags: ['Node.js', 'Docker', 'GitHub Actions'],
      liveUrl: '',
      repoUrl: 'https://github.com/username/shipfast-api',
      featured: true,
    },
    {
      title: 'Lumen UI',
      description:
        'Accessible, themeable React component library with 40+ components and full keyboard support.',
      image: '/projects/lumen.jpg',
      tags: ['React', 'TypeScript', 'Storybook'],
      liveUrl: 'https://example.com',
      repoUrl: 'https://github.com/username/lumen-ui',
      featured: false,
    },
  ],
  projectLinks: {
    live: 'Live demo',
    repo: 'Source code',
  },

  /* ------------------------------------------------------------------ */
  /* Services                                                            */
  /* ------------------------------------------------------------------ */
  services: [
    {
      title: 'Web Application Development',
      description:
        'Fast, accessible web apps built with React and Next.js, from MVP to production scale.',
      icon: 'code',
    },
    {
      title: 'API & Backend Engineering',
      description:
        'Well-documented REST and GraphQL APIs with sensible data models, auth and testing.',
      icon: 'server',
    },
    {
      title: 'Performance & Audits',
      description:
        'Profiling, Core Web Vitals and accessibility audits with a clear, prioritised action plan.',
      icon: 'gauge',
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Testimonials                                                        */
  /* ------------------------------------------------------------------ */
  testimonials: [
    {
      quote:
        'Alex brought clarity to a messy codebase and shipped our redesign two weeks early. Communication was excellent throughout.',
      name: 'Priya Sharma',
      title: 'Head of Product, Northwind Labs',
      avatar: '',
    },
    {
      quote:
        'One of the most thoughtful engineers I have worked with. Strong opinions, loosely held, and always focused on the user.',
      name: 'Daniel Brooks',
      title: 'Engineering Manager, Brightpath',
      avatar: '',
    },
  ],

  /* ------------------------------------------------------------------ */
  /* Contact                                                             */
  /* ------------------------------------------------------------------ */
  contact: {
    heading: 'Get in touch',
    description:
      'Whether you have a question, a project in mind, or just want to say hi — my inbox is always open.',
    email: 'hello@example.com',
    phone: '+91 00000 00000',
    location: 'Bengaluru, India',
    responseTime: 'Usually replies within 24 hours',
    form: {
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me a little about your project...',
      submitLabel: 'Send message',
      sendingLabel: 'Sending...',
      successMessage: "Thanks! Your message has been sent. I'll be in touch soon.",
      errorMessage: 'Something went wrong. Please try again or email me directly.',
    },
  },

  /* ------------------------------------------------------------------ */
  /* Footer                                                              */
  /* ------------------------------------------------------------------ */
  footer: {
    cta: {
      eyebrow: "What's next?",
      title: 'Have a project in mind?',
      titleAccent: "Let's build it together.",
      subtitle:
        'Tell me what you are building. I will reply within 24 hours with next steps — no obligation.',
      primary: { label: 'Start a Project', target: 'contact', icon: 'arrow-right' },
      secondary: { label: 'hello@example.com', href: 'mailto:hello@example.com', icon: 'mail' },
    },
    tagline: 'Full stack developer building fast, scalable web apps for startups and growing teams.',
    quickLinksTitle: 'Quick links',
    socialTitle: 'Connect',
    copyright: '© {year} {name}. All rights reserved.',
    builtWith: 'Built with React, Tailwind CSS & Framer Motion.',
    backToTop: 'Back to top',
  },
};

export default portfolio;
