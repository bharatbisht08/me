/**
 * Single source of truth for ALL site content.
 *
 * Components must never hardcode copy — they read from this object.
 * Later this file will be replaced by API data with the same shape, so keep
 * keys stable and values serialisable (strings, numbers, arrays, objects).
 *
 * Conventions
 * - Icons are referenced by name (string): UI icons resolve in components/ui/Icon.jsx,
 *   tech logos in components/ui/TechIcon.jsx.
 * - Dates are 'YYYY-MM' (or 'YYYY'); `end: null` means "present".
 * - Wrap words in **double asterisks** to highlight them (e.g. "cut load time by **40%**").
 * - Empty strings hide the related UI (e.g. a company without `url` isn't linked).
 */

const NAME = 'Bharat Bisht';
const EMAIL = 'bharatbsht08@gmail.com';
const PHONE = '+91 93108 80966';
const LOCATION = 'Delhi, India';
const RESUME_URL = '/Bharat_Bisht_Resume.pdf';
const WHATSAPP_NUMBER = '919310880966'; // international format, digits only

const portfolio = {
  /* ------------------------------------------------------------------ */
  /* Site / meta                                                         */
  /* ------------------------------------------------------------------ */
  meta: {
    title: `${NAME} — Full-Stack Software Engineer`,
    description:
      'Full-stack software engineer with 5+ years building scalable, secure web applications in fintech and lending with React, Next.js, Node.js, NestJS and TypeScript.',
    keywords: [
      NAME,
      'Full Stack Developer',
      'React Developer',
      'Next.js Developer',
      'Node.js Developer',
      'NestJS',
      'TypeScript',
      'Fintech Developer',
      'Freelance Web Developer',
      'Delhi',
    ],
    author: NAME,
    logoText: NAME,
    // TODO: your deployed URL, e.g. 'https://bharatbisht.dev' (no trailing slash).
    // Needed for absolute Open Graph image URLs and the canonical link.
    siteUrl: '',
    ogImage: '/og-image.png',
    ogImageAlt: `${NAME} — Full-Stack Software Engineer`,
    twitterHandle: '', // e.g. '@yourhandle'
    locale: 'en_IN',
    themeColor: { light: '#FAFAFA', dark: '#0A0A0F' }, // browser UI colour per theme
  },

  /* ------------------------------------------------------------------ */
  /* Global UI copy                                                      */
  /* ------------------------------------------------------------------ */
  ui: {
    skipToContent: 'Skip to content',
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
      menuLabel: 'Appearance',
    },
    loading: 'Loading portfolio',
    backToTop: 'Back to top',
    floatingCta: {
      label: 'Hire Me',
      ariaLabel: `Chat with ${NAME} on WhatsApp`,
    },
    toast: {
      copied: 'Copied!',
      copyFailed: 'Could not copy — please copy it manually.',
    },
  },

  notFound: {
    code: '404',
    title: 'Page not found',
    description: "The page you're looking for doesn't exist or has moved.",
    cta: { label: 'Back to home', href: '/', icon: 'arrow-left' },
    metaTitle: `Page not found — ${NAME}`,
  },

  /* ------------------------------------------------------------------ */
  /* Personal info                                                       */
  /* ------------------------------------------------------------------ */
  personal: {
    name: NAME,
    firstName: 'Bharat',
    initials: 'BB',
    location: LOCATION,
    email: EMAIL,
    phone: PHONE,
    resumeUrl: RESUME_URL,
    resumeFileName: 'Bharat_Bisht_Resume.pdf',
    // Drop a photo in /public and set the path, e.g. '/bharat.jpg'. Empty → monogram placeholder.
    avatar: '',
    avatarAlt: `Portrait of ${NAME}`,
    socials: [
      // TODO: add your GitHub username — links with an empty href are hidden.
      { label: 'GitHub', href: '', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/bharatbisht-44825117b', icon: 'linkedin' },
      { label: 'Email', href: `mailto:${EMAIL}`, icon: 'mail' },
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
  },

  /* ------------------------------------------------------------------ */
  /* Navigation                                                          */
  /* ------------------------------------------------------------------ */
  navigation: {
    links: [
      { label: 'About', target: 'about' },
      { label: 'Skills', target: 'skills' },
      { label: 'Experience', target: 'experience' },
      { label: 'Projects', to: '/projects' }, // a separate page
      { label: 'Services', target: 'services' },
      { label: 'Pricing', to: '/pricing' }, // a separate page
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
    roles: ['Full Stack Developer', 'React Specialist', 'Fintech Engineer'],
    valueProp:
      'I build fast, secure and scalable web apps that help businesses grow — with 5+ years shipping lending, payments and KYC platforms.',
    ctas: {
      hire: { label: 'Hire Me', target: 'contact', icon: 'arrow-right' },
      work: { label: 'View My Work', target: 'projects' },
      cv: { label: 'Download CV', icon: 'download' },
    },
    socialsLabel: 'Find me on',
    scrollLabel: 'Scroll',
    scrollTarget: 'about',
    codeCard: {
      filename: 'about-me.json',
      language: 'JSON',
      encoding: 'UTF-8',
      content: {
        name: NAME,
        role: 'Full Stack Developer',
        location: LOCATION,
        experience: '5+ years',
        stack: ['React', 'Next.js', 'NestJS', 'AWS'],
        domain: 'Fintech & lending',
        openToWork: true,
        email: EMAIL,
      },
    },
    floatingTags: [
      { label: 'React', icon: 'code' },
      { label: 'Node.js', icon: 'server' },
      { label: '5+ yrs', icon: 'briefcase' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Stats (hero)                                                        */
  /* ------------------------------------------------------------------ */
  stats: [
    { value: 5, suffix: '+', label: 'Years Experience' },
    { value: 3, suffix: '+', label: 'Years in Fintech' },
    { value: 4, suffix: '', label: 'Companies' },
    { value: 15, suffix: '+', label: 'Technologies' },
  ],

  /* ------------------------------------------------------------------ */
  /* Section headings                                                    */
  /* ------------------------------------------------------------------ */
  sections: {
    about: {
      index: '01',
      label: 'About',
      title: 'Engineering that moves money safely.',
      subtitle: 'A short introduction to who I am and how I work.',
    },
    skills: {
      index: '02',
      label: 'Skills',
      title: 'The stack I ship with.',
      subtitle: 'Tools I use every day to build, deploy and run production systems.',
    },
    experience: {
      index: '03',
      label: 'Experience',
      title: 'Where I have worked.',
      subtitle: '5+ years across fintech, lending and product teams.',
    },
    projects: {
      index: '04',
      label: 'Projects',
      title: 'Selected work.',
      subtitle: 'The product areas I specialise in — and live platforms I have built and shipped.',
    },
    services: {
      index: '05',
      label: 'Services',
      title: 'How I Can Help You',
      subtitle: 'End-to-end product engineering for startups, fintechs and growing teams.',
    },
    testimonials: {
      index: '06',
      label: 'Testimonials',
      title: 'What people say.',
      subtitle: 'Feedback from clients and teams I have worked with.',
    },
    contact: {
      index: '07',
      label: 'Contact',
      title: "Let's Work Together",
      subtitle: 'Have a project or job opportunity? I usually reply within 24 hours.',
    },
  },

  /* ------------------------------------------------------------------ */
  /* About                                                               */
  /* ------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "I'm a full-stack JavaScript developer with **5+ years** of experience building scalable, high-performance web applications — most of it in **fintech and lending**.",
      'I work across the stack with **React, Next.js, Node.js, NestJS and TypeScript**: designing RESTful APIs, modelling MySQL and MongoDB databases, and deploying to AWS. I have integrated payment gateways, KYC verification and financial APIs that streamline loan processing and improve customer conversion.',
      'I care about software that is secure, fast and easy for the next engineer to change — and I enjoy working closely with product and business teams to ship it.',
    ],
    factsTitle: 'Quick facts',
    facts: [
      { label: 'Location', value: LOCATION, icon: 'map-pin' },
      { label: 'Experience', value: '5+ years', icon: 'briefcase' },
      { label: 'Availability', value: 'Freelance & full-time', icon: 'calendar-check' },
      // TODO: confirm spoken languages and work preference.
      { label: 'Languages', value: 'English, Hindi', icon: 'languages' },
      { label: 'Preferred work', value: 'Remote · Hybrid · Onsite', icon: 'laptop' },
    ],
    valuesTitle: 'How I work',
    values: [
      {
        title: 'Clean Code',
        description: 'Typed, reviewed and readable — built to be maintained, not just shipped.',
        icon: 'braces',
      },
      {
        title: 'On-time Delivery',
        description: 'Clear estimates, small releases and no surprises on deadlines.',
        icon: 'clock',
      },
      {
        title: 'Clear Communication',
        description: 'Regular updates and honest trade-offs, in plain language.',
        icon: 'message',
      },
    ],
    resumeCta: { label: 'Download Resume', icon: 'download' },
  },

  /* ------------------------------------------------------------------ */
  /* Skills                                                              */
  /* ------------------------------------------------------------------ */
  skills: {
    // Display labels for each level key used below.
    levels: {
      expert: 'Expert',
      advanced: 'Advanced',
      intermediate: 'Intermediate',
    },
    tabsLabel: 'Skill categories',
    marqueeLabel: 'Technologies I work with',
    // `icon` is a TechIcon key; `color` is the brand colour used for the logo and hover glow.
    // Leave `color` empty for monochrome logos (Next.js, Express) — they follow the text colour.
    categories: [
      {
        id: 'frontend',
        label: 'Frontend',
        items: [
          { name: 'React', icon: 'react', color: '#61DAFB', level: 'expert' },
          { name: 'Next.js', icon: 'nextjs', color: '', level: 'expert' },
          { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E', level: 'expert' },
          { name: 'TypeScript', icon: 'typescript', color: '#3178C6', level: 'advanced' },
          { name: 'Tailwind CSS', icon: 'tailwind', color: '#06B6D4', level: 'advanced' },
          { name: 'HTML5', icon: 'html', color: '#E34F26', level: 'expert' },
          { name: 'CSS3', icon: 'css', color: '#663399', level: 'advanced' },
          { name: 'Bootstrap', icon: 'bootstrap', color: '#7952B3', level: 'advanced' },
          { name: 'WordPress', icon: 'wordpress', color: '#21759B', level: 'advanced' },
        ],
      },
      {
        id: 'backend',
        label: 'Backend',
        items: [
          { name: 'Node.js', icon: 'nodejs', color: '#5FA04E', level: 'expert' },
          { name: 'NestJS', icon: 'nestjs', color: '#E0234E', level: 'advanced' },
          { name: 'Express', icon: 'express', color: '', level: 'advanced' },
          { name: 'REST APIs', icon: 'braces', color: '#818CF8', level: 'expert' },
          { name: 'Auth & RBAC', icon: 'shield', color: '#818CF8', level: 'advanced' },
          { name: 'Laravel / PHP', icon: 'laravel', color: '#FF2D20', level: 'intermediate' },
        ],
      },
      {
        id: 'database',
        label: 'Database',
        items: [
          { name: 'MySQL', icon: 'mysql', color: '#4479A1', level: 'advanced' },
          { name: 'MongoDB', icon: 'mongodb', color: '#47A248', level: 'advanced' },
          { name: 'PostgreSQL', icon: 'postgresql', color: '#4169E1', level: 'intermediate' },
          { name: 'Query Optimization', icon: 'gauge', color: '#818CF8', level: 'advanced' },
          { name: 'Caching Strategies', icon: 'layers', color: '#818CF8', level: 'advanced' },
        ],
      },
      {
        id: 'devops',
        label: 'DevOps / Tools',
        items: [
          { name: 'AWS', icon: 'aws', color: '#FF9900', level: 'advanced' },
          { name: 'Jenkins', icon: 'jenkins', color: '#D24939', level: 'intermediate' },
          { name: 'CI/CD', icon: 'workflow', color: '#818CF8', level: 'advanced' },
          { name: 'Git', icon: 'git', color: '#F05032', level: 'expert' },
          { name: 'Monitoring', icon: 'activity', color: '#818CF8', level: 'advanced' },
        ],
      },
      {
        id: 'other',
        label: 'Other',
        items: [
          { name: 'Payment Gateways', icon: 'credit-card', color: '#22C55E', level: 'expert' },
          { name: 'KYC Verification', icon: 'badge-check', color: '#22C55E', level: 'expert' },
          { name: 'Financial APIs', icon: 'plug', color: '#22C55E', level: 'advanced' },
          { name: 'System Design', icon: 'network', color: '#818CF8', level: 'advanced' },
          { name: 'Code Reviews', icon: 'git-pull-request', color: '#818CF8', level: 'advanced' },
          { name: 'Security Best Practices', icon: 'shield', color: '#818CF8', level: 'advanced' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Experience & education                                              */
  /* ------------------------------------------------------------------ */
  experience: {
    tabs: [
      { id: 'work', label: 'Work' },
      { id: 'education', label: 'Education' },
    ],
    tabsLabel: 'Timeline view',
    currentLabel: 'Current',
    presentLabel: 'Present',
    durationUnits: { year: 'yr', years: 'yrs', month: 'mo', months: 'mos' },
    // Achievements: add real numbers where you have them, e.g. "Reduced loan approval time by **35%**".
    work: [
      {
        company: 'LNVS Fintech',
        url: '', // TODO: company website
        logo: '', // optional image path; empty → monogram
        role: 'Software Engineer',
        type: 'Full-time',
        location: '',
        start: '2026-05',
        end: null,
        achievements: [
          'Build fintech web apps with **React, Next.js and Node.js** that simplify loan processing for customers.',
          'Design scalable RESTful APIs and backend services for **business-critical lending operations**.',
          'Integrate **payment gateways, KYC verification** and financial APIs end to end.',
          'Own deployments, monitoring and performance tuning; tune **MySQL and PostgreSQL** for reliability.',
        ],
        tech: ['React', 'Next.js', 'Node.js', 'TypeScript', 'MySQL', 'PostgreSQL'],
      },
      {
        company: 'TS Infotech India Pvt. Ltd.',
        url: '',
        logo: '',
        role: 'Software Engineer',
        type: 'Full-time',
        location: 'Gurugram, India',
        start: '2025-03',
        end: '2025-11',
        achievements: [
          'Developed full-stack web applications with **React, Next.js and Node.js** in JavaScript and TypeScript.',
          'Built and integrated **RESTful APIs** and backend services.',
          'Contributed to **code reviews** and technical design discussions.',
        ],
        tech: ['React', 'Next.js', 'Node.js', 'TypeScript'],
      },
      {
        company: 'Capwise Financial Services',
        url: '',
        logo: '',
        role: 'Software Engineer',
        type: 'Full-time',
        location: 'Delhi, India',
        start: '2022-04',
        end: '2025-03',
        achievements: [
          'Built and maintained secure **financial applications** across the full development lifecycle.',
          'Designed scalable RESTful APIs and optimised relational databases for **integrity and performance**.',
          'Improved performance through **caching strategies** and database tuning.',
          'Managed deployments, server configuration and monitoring to keep systems **highly available**.',
        ],
        tech: ['React', 'Next.js', 'Node.js', 'MySQL', 'AWS'],
      },
      {
        company: 'Bonami Software Pvt. Ltd.',
        url: '',
        logo: '',
        role: 'JavaScript Developer (Frontend)',
        type: 'Full-time',
        location: 'New Delhi, India',
        start: '2021-06',
        end: '2022-04',
        achievements: [
          'Turned design specs into responsive, mobile-friendly apps with **React and Next.js**.',
          'Built a library of **reusable UI components** for consistency and speed.',
          'Improved performance with **code splitting, lazy loading** and efficient state management.',
        ],
        tech: ['React', 'Next.js', 'JavaScript', 'REST APIs'],
      },
      {
        company: 'OFA – Offices For All',
        url: '',
        logo: '',
        role: 'Web Developer Intern (Laravel)',
        type: 'Internship',
        location: 'Nirman Vihar, Delhi',
        start: '2019-09',
        end: '2020-02',
        achievements: [
          'Developed web applications with **Laravel (PHP) and MySQL**; designed and optimised schemas.',
          'Built RESTful APIs with authentication and **role-based access control**.',
          'Created responsive interfaces with HTML, CSS, JavaScript and Bootstrap.',
        ],
        tech: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      },
    ],
    education: [
      {
        institution: 'JIMS Engineering Management and Technical Campus',
        url: '',
        logo: '',
        degree: 'Bachelor of Technology (B.Tech)',
        field: 'Computer Science',
        location: '',
        start: '2017',
        end: '2020',
        highlights: [],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Projects — two parts: work areas + live projects                   */
  /* ------------------------------------------------------------------ */
  projects: {
    labels: {
      visitSite: 'Visit website',
      openLms: 'Open LMS',
      lms: 'LMS',
      websiteAndLms: 'Website + LMS',
      openDetails: 'Open details for {title}',
      overview: 'Overview',
      highlights: 'What it includes',
      tech: 'Built with',
      role: 'My role',
      close: 'Close',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      goToImage: 'Go to image {n}',
      desktopView: 'desktop view',
      mobileView: 'mobile view',
      empty: 'No projects in this category yet.',
      sample: 'Sample',
    },

    // Part 1 — product areas I work in.
    workAreas: {
      eyebrow: 'Work areas',
      title: 'What I build',
      subtitle: 'The product areas I work in every day across lending and fintech teams.',
      items: [
        {
          id: 'loan-origination',
          title: 'Loan Origination Platforms',
          summary: 'End-to-end digital lending: eligibility, application, KYC, underwriting and disbursal in one flow.',
          highlights: ['Multi-step loan applications', 'Underwriting & credit workflows', 'Disbursal & EMI schedules'],
          tech: ['Next.js', 'NestJS', 'MySQL', 'AWS'],
          icon: 'layers',
        },
        {
          id: 'kyc-onboarding',
          title: 'KYC & Onboarding Flows',
          summary: 'Conversion-focused onboarding with identity verification, instant validation and retry-friendly uploads.',
          highlights: ['KYC provider integrations', 'Document capture & checks', 'Step-based, mobile-first UX'],
          tech: ['React', 'TypeScript', 'Node.js'],
          icon: 'badge-check',
        },
        {
          id: 'lms-dashboards',
          title: 'LMS & Admin Dashboards',
          summary: 'Back-office loan management systems for operations, collections and reporting with role-based access.',
          highlights: ['Application & collection queues', 'Role-based access control', 'Reports & exports'],
          tech: ['React', 'Node.js', 'MySQL'],
          icon: 'layout',
        },
        {
          id: 'payments',
          title: 'Payment Gateway Integrations',
          summary: 'Reliable payment flows for disbursals and repayments across multiple gateways.',
          highlights: ['Multiple gateway providers', 'Webhook verification', 'Repayment & reconciliation'],
          tech: ['NestJS', 'TypeScript', 'MySQL'],
          icon: 'credit-card',
        },
        {
          id: 'loan-tools',
          title: 'Loan Calculators & Customer Tools',
          summary: 'Mobile-first tools that help customers compare offers and understand repayments.',
          highlights: ['EMI & eligibility calculators', 'Amortisation schedules', 'Fast on low-end phones'],
          tech: ['React', 'Tailwind CSS'],
          icon: 'gauge',
        },
        {
          id: 'ui-kits',
          title: 'Reusable UI Component Libraries',
          summary: 'Accessible, consistent React components shared across products to ship faster.',
          highlights: ['Forms, tables, modals & charts', 'Keyboard accessible', 'Themeable'],
          tech: ['React', 'TypeScript', 'Tailwind CSS'],
          icon: 'code',
        },
      ],
    },

    // Part 2 — live projects. Screenshots live in /public/projects/.
    live: {
      eyebrow: 'Live projects',
      title: 'Live in production',
      subtitle:
        'Lending platforms — each with a customer website and a back-office loan management system — plus WordPress websites.',
      filtersLabel: 'Filter live projects',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'lending', label: 'Lending platforms' },
        { id: 'wordpress', label: 'WordPress websites' },
      ],
      items: [
        {
          id: 'salaryontime',
          featured: true, // shown in the compact home-page preview
          name: 'SalaryOnTime',
          category: 'lending',
          url: 'https://salaryontime.com/',
          lmsUrl: 'https://lms.sotcrm.com/',
          description:
            'Instant personal loans for salaried customers — up to ₹1.2 lakh, applied for and approved online in minutes.',
          image: '/projects/salaryontime.webp',
          mobileImage: '/projects/salaryontime-mobile.webp',
          highlights: ['Customer loan website', 'Online loan application', 'Loan management system (LMS)'],
          tech: ['Next.js', 'React'],
          role: '', // optional, e.g. 'Full-stack development — website & LMS'
        },
        {
          id: 'suryaloan',
          name: 'SuryaLoan',
          category: 'lending',
          url: 'https://suryaloan.com/',
          lmsUrl: 'https://lms.crmsl.com/',
          description:
            'Instant personal loans with fast approval, easy eligibility, minimal paperwork and quick disbursal.',
          image: '/projects/suryaloan.webp',
          mobileImage: '/projects/suryaloan-mobile.webp',
          highlights: ['Customer loan website', 'Online loan application', 'Loan management system (LMS)'],
          tech: ['Next.js', 'React'],
          role: '',
        },
        {
          id: 'emergencypaisa',
          featured: true, // shown in the compact home-page preview
          name: 'Emergency Paisa',
          category: 'lending',
          url: 'https://emergencypaisa.com/',
          lmsUrl: 'https://lms.crmpaisa.com/',
          description:
            'Instant personal loans up to ₹1 lakh with a quick online journey and companion mobile app.',
          image: '/projects/emergencypaisa.webp',
          mobileImage: '/projects/emergencypaisa-mobile.webp',
          highlights: ['Customer loan website', 'Online loan application', 'Loan management system (LMS)'],
          tech: ['Next.js', 'React'],
          role: '',
        },
        {
          id: 'loan10minute',
          name: 'Loan10Minute',
          category: 'lending',
          url: 'https://loan10minute.com/',
          lmsUrl: 'https://lms.crml10.com/',
          description:
            'Paperless, one-tap personal loans for salaried professionals with approvals in minutes.',
          image: '/projects/loan10minute.webp',
          mobileImage: '/projects/loan10minute-mobile.webp',
          highlights: ['Customer loan website', 'Online loan application', 'Loan management system (LMS)'],
          tech: ['Next.js', 'React'],
          role: '',
        },
        {
          id: 'b4salary',
          name: 'B4Salary',
          category: 'lending',
          url: 'https://b4salary.com/',
          lmsUrl: 'https://lms.b4salary.in/',
          description:
            'Quick, paperless personal loans for salaried professionals — from application to disbursal.',
          image: '/projects/b4salary.webp',
          mobileImage: '/projects/b4salary-mobile.webp',
          highlights: ['Customer loan website', 'Online loan application', 'Loan management system (LMS)'],
          tech: ['Next.js', 'React'],
          role: '',
        },
        {
          id: 'aerialtakeoff',
          featured: true, // shown in the compact home-page preview
          name: 'Aerial Takeoff',
          category: 'wordpress',
          url: 'https://aerialtakeoff.com/',
          lmsUrl: '',
          description:
            'Ordering website for 3D roof, wall and gutter measurement reports used by roofers, contractors and insurers.',
          image: '/projects/aerialtakeoff.webp',
          mobileImage: '/projects/aerialtakeoff-mobile.webp',
          highlights: ['Service & pricing pages', 'Online ordering', 'Responsive design'],
          tech: ['WordPress', 'Elementor'],
          role: '',
        },
        {
          id: 'leadschool',
          name: 'LEAD School',
          category: 'wordpress',
          url: 'https://leadschool.in/',
          lmsUrl: '',
          description:
            "Website for LEAD's integrated learning system for schools — curriculum, teacher training and technology.",
          image: '/projects/leadschool.webp',
          mobileImage: '/projects/leadschool-mobile.webp',
          highlights: ['Content-rich marketing site', 'Lead-capture enquiry forms', 'Responsive design'],
          tech: ['WordPress'],
          role: '',
        },
        {
          id: 'capwisefin',
          name: 'Capwise Financial',
          category: 'wordpress',
          url: 'https://www.capwisefin.com/',
          lmsUrl: '',
          description: 'Corporate website for Capwise — strategic advisory and capital solutions for growing businesses.',
          image: '/projects/capwisefin.webp',
          mobileImage: '/projects/capwisefin-mobile.webp',
          highlights: ['Corporate website', 'Services & contact pages', 'Responsive design'],
          tech: ['WordPress'],
          role: '',
        },
        {
          id: 'bonamisoftware',
          name: 'Bonami Software',
          category: 'wordpress',
          url: 'https://www.bonamisoftware.com/',
          lmsUrl: '',
          description: 'Company website for Bonami Software — AI, web and app development for startups.',
          image: '/projects/bonamisoftware.webp',
          mobileImage: '/projects/bonamisoftware-mobile.webp',
          highlights: ['Company & services website', 'Portfolio & industry pages', 'Responsive design'],
          tech: ['WordPress'],
          role: '',
        },
      ],
    },

    // TODO: set your GitHub profile URL — the button is hidden while empty.
    viewAll: { label: 'View All on GitHub', href: '', icon: 'github' },

    // Counts are calculated from `live.items` — only the labels live here.
    stats: [
      { id: 'live', label: 'Live projects' },
      { id: 'lending', label: 'Lending platforms' },
      { id: 'lms', label: 'Loan management systems' },
      { id: 'wordpress', label: 'WordPress websites' },
    ],

    // Compact preview on the home page.
    home: {
      workAreasTitle: 'What I build',
      liveSubtitle: 'A few of the platforms I have built — all live and in use today.',
      viewAll: 'View all {count} live projects',
      viewDetails: 'See details',
    },

    // The separate /projects page.
    page: {
      seo: {
        title: `Live Projects — Lending Platforms & WordPress Websites | ${NAME}`,
        description:
          'Live projects by Bharat Bisht: lending platforms with loan management systems (SalaryOnTime, SuryaLoan, Emergency Paisa, Loan10Minute, B4Salary) and WordPress business websites.',
        path: '/projects',
      },
      hero: {
        badge: '{count} live projects',
        title: 'Live projects, in production',
        subtitle:
          'Lending platforms with their loan management systems, and business websites built on WordPress — all live and used every day.',
        primaryCta: { label: 'Hire Me', target: 'contact', icon: 'arrow-right' },
        secondaryCta: { label: 'View Pricing', to: '/pricing', icon: 'tag' },
      },
      connect: {
        eyebrow: "Let's talk",
        title: 'Want something like this for your business?',
        text: 'Tell me what you need — I reply within 24 hours. Prefer a quick chat? Message me on WhatsApp.',
        primary: { label: 'Start a Project', target: 'contact', icon: 'arrow-right' },
        whatsapp: {
          label: 'Chat on WhatsApp',
          message: `Hi ${NAME.split(' ')[0]}, I saw your live projects and would like to discuss a website.`,
        },
        pricing: { label: 'See pricing', to: '/pricing' },
      },
    },
  },

  /* ------------------------------------------------------------------ */
  /* Services                                                            */
  /* ------------------------------------------------------------------ */
  services: {
    labels: {
      priceFrom: 'Starting from',
      quote: 'Get a quote',
      deliverables: 'What you get',
    },
    quoteTarget: 'contact',
    // Prices come from src/data/pricing.js via `pricingCategory` (cheapest plan) or
    // `pricingAddon`. `price` is a manual fallback. No price → just "Get a quote".
    items: [
      {
        title: 'Web App Development',
        pricingCategory: 'react-nextjs', // price shown from src/data/pricing.js
        icon: 'code',
        description: 'Fast, secure web applications built with React and Next.js — from MVP to production.',
        deliverables: ['Responsive, SEO-friendly build', 'Auth, roles and dashboards', 'Deployed on AWS or Vercel'],
        price: '',
      },
      {
        title: 'Frontend Development',
        pricingCategory: 'static', // price shown from src/data/pricing.js
        icon: 'monitor',
        description: 'Pixel-accurate interfaces from your designs, optimised for speed and every screen size.',
        deliverables: ['Reusable component library', 'Code splitting & lazy loading', 'Cross-browser testing'],
        price: '',
      },
      {
        title: 'Full Stack Development',
        pricingCategory: 'full-stack', // price shown from src/data/pricing.js
        icon: 'layers',
        description: 'One engineer for frontend, backend, database and deployment — fewer handoffs, faster delivery.',
        deliverables: ['React + Node.js / NestJS', 'MySQL or MongoDB design', 'CI/CD pipeline'],
        price: '',
      },
      {
        title: 'API Development',
        icon: 'braces',
        description: 'Well-documented REST APIs with authentication, RBAC and third-party integrations.',
        deliverables: ['Clean, versioned endpoints', 'Payment & KYC integrations', 'API documentation'],
        price: '',
      },
      {
        title: 'WordPress Websites',
        pricingCategory: 'wordpress', // price shown from src/data/pricing.js
        icon: 'globe',
        description: 'Fast, easy-to-edit WordPress sites for businesses — company, marketing and service websites.',
        deliverables: ['Custom theme or Elementor build', 'Pages you can edit yourself', 'SEO-ready & responsive'],
        price: '',
      },
      {
        title: 'UI/UX Implementation',
        icon: 'palette',
        description: 'Turn Figma designs into polished, accessible interfaces with smooth interactions.',
        deliverables: ['Design-faithful UI', 'Micro-interactions & animation', 'Accessibility basics covered'],
        price: '',
      },
      {
        title: 'Maintenance & Bug Fixes',
        pricingAddon: 'maintenance', // price shown from src/data/pricing.js
        icon: 'wrench',
        description: 'Keep your app healthy — fixes, performance tuning, upgrades and production support.',
        deliverables: ['Bug triage & fixes', 'Performance optimisation', 'Dependency upgrades'],
        price: '',
      },
    ],
    process: {
      title: 'My Work Process',
      steps: [
        { title: 'Discuss', description: 'We talk through your goals, users, scope and timeline.', icon: 'message' },
        { title: 'Plan & Design', description: 'Architecture, milestones and UI flow agreed up front.', icon: 'pen-tool' },
        { title: 'Develop', description: 'Weekly demos and small releases so you see progress early.', icon: 'code' },
        { title: 'Deliver & Support', description: 'Launch, handover docs and support after go-live.', icon: 'rocket' },
      ],
    },
    trust: [
      { title: 'Fast Delivery', description: 'Small, frequent releases', icon: 'zap' },
      { title: 'Clean Code', description: 'Typed, tested, reviewed', icon: 'braces' },
      { title: '24h Response Time', description: 'On every message', icon: 'clock' },
      { title: 'Free Revisions', description: 'Until it feels right', icon: 'refresh' },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Testimonials                                                        */
  /* ------------------------------------------------------------------ */
  /*
   * ⚠ SAMPLE testimonials (`sample: true`) are dev-only and never ship.
   * The whole section hides itself when there are no real testimonials.
   */
  testimonials: {
    ratingLabel: 'Rated {rating} out of 5',
    items: [
      {
        sample: true,
        quote:
          'Bharat rebuilt our loan application flow and the difference was immediate — faster, cleaner and far fewer drop-offs. He communicates clearly and always delivers on time.',
        name: 'Client Name',
        role: 'Product Manager',
        company: 'Fintech Company',
        avatar: '',
        rating: 5,
      },
      {
        sample: true,
        quote:
          'Strong full-stack engineer. He took ownership of our payment and KYC integrations end to end and the code was easy for the team to maintain.',
        name: 'Colleague Name',
        role: 'Engineering Manager',
        company: 'Lending Startup',
        avatar: '',
        rating: 5,
      },
      {
        sample: true,
        quote: 'Quick to understand the business problem, quick to respond, and the dashboard he built is used by our whole ops team every day.',
        name: 'Client Name',
        role: 'Operations Head',
        company: 'NBFC',
        avatar: '',
        rating: 5,
      },
      {
        sample: true,
        quote:
          'We hired Bharat for a short frontend engagement and extended it twice. Reliable, detail-oriented and great with performance.',
        name: 'Client Name',
        role: 'Founder',
        company: 'SaaS Startup',
        avatar: '',
        rating: 5,
      },
    ],
    trustedBy: {
      title: "Companies I've worked with",
      // `logo` (image path) is optional; without it the name is shown as a wordmark.
      logos: [
        { name: 'LNVS Fintech', logo: '', url: '' },
        { name: 'Capwise Financial', logo: '', url: '' },
        { name: 'TS Infotech', logo: '', url: '' },
        { name: 'Bonami Software', logo: '', url: '' },
        { name: 'Offices For All', logo: '', url: '' },
      ],
    },
  },

  /* ------------------------------------------------------------------ */
  /* Contact                                                             */
  /* ------------------------------------------------------------------ */
  contact: {
    whatsapp: {
      number: WHATSAPP_NUMBER,
      message: `Hi ${NAME.split(' ')[0]}, I found your portfolio and would like to discuss a project.`,
    },
    copyLabel: 'Copy {label}',
    // `copy` = value placed on the clipboard; `href` is optional.
    cards: [
      { id: 'email', label: 'Email', value: EMAIL, copy: EMAIL, href: `mailto:${EMAIL}`, icon: 'mail' },
      {
        id: 'phone',
        label: 'Phone / WhatsApp',
        value: PHONE,
        copy: PHONE.replace(/\s/g, ''),
        href: `https://wa.me/${WHATSAPP_NUMBER}`,
        icon: 'phone',
      },
      { id: 'location', label: 'Location', value: LOCATION, copy: LOCATION, href: '', icon: 'map-pin' },
      { id: 'timezone', label: 'Timezone', value: 'IST (UTC+5:30)', copy: 'IST (UTC+5:30)', href: '', icon: 'globe' },
    ],
    socialTitle: 'Find me online',
    availabilityCard: {
      title: 'Currently available for new projects',
      unavailableTitle: 'Currently not taking new projects',
      note: 'Open to freelance projects, contracts and full-time roles.',
    },
    form: {
      title: 'Send a message',
      subtitle: 'Tell me a bit about what you need — I reply within 24 hours.',
      optional: 'Optional',
      fields: {
        name: { label: 'Name', placeholder: 'Your name' },
        email: { label: 'Email', placeholder: 'you@company.com' },
        phone: { label: 'Phone / WhatsApp', placeholder: '98765 43210', prefix: '+91' },
        company: { label: 'Company', placeholder: 'Company or organisation' },
        // Service / plan / add-on options come from src/data/pricing.js.
        service: { label: 'Service', placeholder: 'Select a service' },
        plan: { label: 'Plan', placeholder: 'Select a plan' },
        addons: { label: 'Add-ons', optional: 'Optional', free: 'Free' },
        interest: {
          label: "I'm interested in",
          options: ['Freelance Project', 'Full-time Job', 'Contract', 'Consultation', 'Other'],
        },
        budget: {
          label: 'Budget range',
          placeholder: 'Select a range',
          options: ['Under $1,000', '$1,000 – $5,000', '$5,000 – $10,000', '$10,000+', 'Not sure yet'],
        },
        timeline: {
          label: 'Project timeline',
          placeholder: 'Select a timeline',
          options: ['As soon as possible', 'Within 1 month', '1–3 months', '3+ months', 'Flexible'],
        },
        message: {
          label: 'Message',
          placeholder: 'Tell me about your project or the role…',
          minLength: 20,
          maxLength: 1000,
        },
      },
      errors: {
        required: '{field} is required.',
        email: 'Please enter a valid email address.',
        phone: 'Please enter a valid 10-digit Indian mobile number.',
        minLength: 'Please write at least {min} characters.',
        maxLength: 'Please keep it under {max} characters.',
        interest: 'Please choose what you are interested in.',
        select: 'Please select an option.',
      },
      counter: '{count} / {max}',
      summary: {
        title: 'Selected plan summary',
        service: 'Service',
        plan: 'Plan',
        addons: 'Add-ons',
        none: 'None',
        total: 'Estimated total (development)',
        change: 'Change plan',
        note: 'Development cost only — domain, hosting and other third-party costs are paid directly at actual cost. Final quote confirmed after a quick call.',
      },
      submit: 'Send Message',
      sending: 'Sending…',
      privacy: 'Your details are only used to reply to you — never shared.',
      success: {
        title: 'Thank you!',
        message: "I'll get back to you soon.",
        again: 'Send another message',
      },
      failure: 'Something went wrong. Please try again or email me directly.',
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
      secondary: { label: EMAIL, href: `mailto:${EMAIL}`, icon: 'mail' },
    },
    tagline:
      'Full-stack software engineer building fast, secure web apps for fintech, lending and growing teams.',
    quickLinksTitle: 'Quick links',
    socialTitle: 'Connect',
    copyright: '© {year} {name}. All rights reserved.',
    builtWith: 'Built with React, Tailwind CSS & Framer Motion.',
    backToTop: 'Back to top',
  },
};

export default portfolio;
