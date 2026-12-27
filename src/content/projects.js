export const projects = [
  {
    name: "nflo",
    slug: "nflo",
    subtitle: "Bespoke SaaS Web App",
    background: "purple-violet",
    technologies: [
      "Progressive Web App",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Claude API",
    ],
    link: "https://nflo.app",
    image: "/img/nflo.webp",
    summary:
      "A work management platform built for neurodivergent solo contractors. Task management, time tracking and markdown documents in one place, with Claude handling daily task prioritisation.",
    pageTitle: "nflo: Work Management for Neurodivergent Contractors",
    schemaType: "WebApplication",
    linkLabel: "Visit nflo",
    imageAlt:
      "The nflo homepage, headed Work management built for the way your brain works",
    imageWidth: 2400,
    imageHeight: 1440,
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "nflo is a work management app for neurodivergent people who contract on their own. It covers tasks, projects, time tracking, client records and documents, so one person can run several clients without stitching together separate tools.",
          "The hard part of a 40-item list is choosing what to do first. Each day nflo sends the active tasks to Claude and gets back three to start on, each with a one-line reason you can accept or ignore.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Clients sit at the top level, with projects and tasks underneath. Timers run against a client, and every entry is priced at that client's rate when it's logged. If the rate changes later, time that's already logged keeps its original price.",
          "Documents are written in a markdown editor and stored as plain markdown files. Paste in a meeting transcript and nflo pulls out the actions, matches them to a client, project and deadline, then waits for you to approve them before creating anything.",
        ],
      },
      {
        heading: "Keeping AI in its place",
        paragraphs: [
          "The daily focus feature only sees titles, priorities, due dates, points and recurrence. Client names, notes and documents aren't sent with it.",
          "Progress is tracked with a streak, a daily count and a monthly points total. There are no levels, badges or leaderboards, so a bad week doesn't turn into a performance review.",
        ],
      },
    ],
  },
  {
    name: "Family Board",
    slug: "family-board",
    subtitle: "Next.js Web App",
    background: "orange-amber",
    technologies: [
      "Next.js",
      "React",
      "Tailwind",
      "Google Calendar API",
      "Microsoft Graph API",
    ],
    link: "https://familyboard.app",
    image: "/img/family-board.webp",
    summary:
      "A wall-mounted family organiser for a tablet in the kitchen. Pulls Outlook and Google calendars in alongside chores, goals and recipes so the whole household can see the week at a glance.",
    pageTitle: "Family Board: Wall-Mounted Family Calendar App",
    schemaType: "WebApplication",
    linkLabel: "Visit Family Board",
    imageAlt:
      "The Family Board homepage, showing a tablet mounted on a kitchen wall",
    imageWidth: 2400,
    imageHeight: 1440,
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "Family Board turns a spare tablet into a shared screen for the kitchen wall. The calendar, the day's jobs, family goals and recipes are all visible at once, so nobody has to open a phone to find out what's happening.",
          "You set it up from a laptop and everyone else just reads the screen. The same board can run on several tablets, and they update together.",
        ],
      },
      {
        heading: "What's on the board",
        paragraphs: [
          "Outlook and Google calendars can both be connected, with events colour-coded by family member. Daily jobs appear on the days you choose and get ticked off on the tablet.",
          "Each person has a profile and a points target, which works for pocket money, screen time or anything else worth counting. A parent PIN stops anyone quietly changing their own score. Weekly and monthly goals roll over if they don't get done.",
        ],
      },
      {
        heading: "Designed for a wall",
        paragraphs: [
          "A wall display gets read from across the room, so the layout is landscape with large type, no scrolling and no menus to hunt through.",
          "There's a dark mode for the evening, and recipes open at a size you can read while cooking, on a screen that stays awake.",
        ],
      },
    ],
  },
  {
    name: "Simple MFA",
    slug: "simple-mfa",
    subtitle: "BigCommerce App",
    background: "blue-cyan",
    technologies: [
      "BigCommerce",
      "Stencil",
      "Cloudflare Workers",
      "OAuth",
      "TOTP",
      "JavaScript",
    ],
    link: "https://simplemfa.app",
    image: "/img/simple-mfa.webp",
    summary:
      "A BigCommerce app adding password management and authenticator-based two-factor authentication to customer accounts, with magic-link migration for existing customers.",
    pageTitle: "Simple MFA: Customer Account MFA for BigCommerce",
    schemaType: "WebApplication",
    linkLabel: "Visit Simple MFA",
    imageAlt:
      "The Simple MFA homepage, headed Add MFA to your BigCommerce customer accounts",
    imageWidth: 2400,
    imageHeight: 1440,
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "BigCommerce protects its admin accounts with multi-factor authentication, but doesn't offer it for customer accounts. Simple MFA adds it, for both retail storefronts and B2B Edition buyer portals.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Login links on the storefront redirect to a hosted login page that carries the store's branding. Customers sign in with a password and can add a second factor using any standard authenticator app, with backup codes included.",
          "Existing customers don't have to register again. The first time they log in, a magic link email lets them set a new password.",
          "The app works with any store running a Stencil theme. It installs from the BigCommerce App Marketplace using OAuth, and a guided setup generates the two small theme file changes it needs.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "Passwords are hashed with PBKDF2-SHA256 and stored separately from BigCommerce. Authenticator codes follow the TOTP standard, RFC 6238.",
          "Every login attempt is logged, repeated failures trigger a lockout, and suspicious IP addresses are blocked before they reach the store.",
        ],
      },
    ],
  },
  {
    name: "Love Leo",
    subtitle: "Wordpress Website",
    background: "green-emerald",
    technologies: [
      "WordPress",
      "HTML",
      "CSS",
      "Zeffy",
    ],
    link: "https://loveleo.org.uk/",
    image: "/img/love-leo.webp",
    summary:
      "Client work for a Havering community group supporting families through baby loss, founded in 2024 in memory of baby Leo. The site introduces their peer support groups and remembrance events, and handles donations through Zeffy.",
  },
  {
    name: "PC and Console Repairs",
    subtitle: "Astro Website",
    background: "cyan-lime",
    technologies: [
      "Astro",
      "HTML",
      "CSS",
      "JavaScript",
      "Cloudflare Pages",
    ],
    link: "https://pcandconsolerepairs.co.uk",
    image: "/img/pc-and-console-repairs.webp",
    summary:
      "A mail-in repair service for consoles, PCs and handhelds. Built to explain fixed-price servicing clearly and drive enquiries from a mostly mobile, TikTok-led audience.",
  },
  {
    name: "RC Boat Engines",
    subtitle: "Shopify Website",
    background: "red-rose",
    technologies: [
      "Shopify",
      "Liquid",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    link: "https://rcboatengines.co.uk/",
    image: "/img/rc-boat-engines.webp",
    summary:
      "I worked with a client to help them set up the ecommerce store for their new business venture.",
  },
  {
    name: "The Bearded Developer",
    subtitle: "Next.js Website",
    background: "indigo-slate",
    technologies: [
      "Next.js",
      "Tailwind",
      "HTML",
      "CSS",
    ],
    link: "https://www.thebeardeddeveloper.co.uk",
    image: "/img/the-bearded-developer.webp",
    summary:
      "This website was built to help service my freelance clients and grow my business. I am able to support e-commerce clients with their technical needs and provide bespoke web application development.",
  },
  {
    name: "DRIVE",
    slug: "drive",
    subtitle: "Unity Portfolio Driving Experience",
    background: "gray-zinc",
    technologies: [
      "Unity",
      "C#",
      "JavaScript",
    ],
    link: "https://drive.jamesplant.me",
    image: "/img/drive.webp",
    summary:
      "A recent project to celebrate my love for gaming and my career in IT and Development. Journey through the course and learn about my career milestones at the same time.",
    pageTitle: "DRIVE: A Playable Unity Portfolio Game",
    schemaType: "VideoGame",
    linkLabel: "Play in your browser",
    imageAlt:
      "A green off-road car parked beside a campfire in DRIVE's low-poly countryside",
    imageWidth: 1920,
    imageHeight: 1080,
    sections: [
      {
        heading: "What it is",
        paragraphs: [
          "DRIVE is a small driving game that doubles as a CV. You drive an off-road car around a low-poly countryside course and pass the milestones of my career in IT and development along the way.",
          "I made it to celebrate my love of gaming alongside the work I do.",
        ],
      },
      {
        heading: "How to play",
        paragraphs: [
          "It runs in the browser, so there's nothing to install. Use the arrow keys to drive. The course starts at the campsite, and the ramp marked with flags is close by.",
        ],
      },
      {
        heading: "How it's built",
        paragraphs: [
          "DRIVE is made in Unity with C# and exported to WebGL, which is what lets a Unity game run on an ordinary web page.",
        ],
      },
    ],
  },
  {
    name: "White Stores",
    subtitle: "Magento 2 Website Build",
    background: "green-teal",
    technologies: [
      "Magento 2",
      "Celigo",
      "REST APIs",
      "NetSuite",
      "Postman",
    ],
    link: "https://whitestores.co.uk",
    image: "/img/white-stores.png",
    summary:
      "To replace a site that was built below standard with a stable platform.",
  },
  {
    name: "036",
    subtitle: "Square Space Website",
    background: "blue-cyan",
    technologies: [
      "Square Space",
      "HTML",
      "CSS",
    ],
    link: "https://www.036.co.uk",
    image: "/img/036.png",
    summary:
      "To create a website in a day, managing a team of developers to quickly create a landing page for the business.",
  },
  {
    name: "NOVA Outdoor Living",
    subtitle: "Square Space Website",
    background: "green-emerald",
    technologies: [
      "Square Space",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    link: "https://www.novaoutdoorliving.co.uk",
    summary:
      "Another Square Space site to be turned around in short time frame, to include some additional features that required some custom development.",
  },
  {
    name: "Coder Cave",
    subtitle: "Shopify E-Commerce Website",
    background: "orange-amber",
    technologies: [
      "Shopify",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    link: "https://www.codercave.net",
    image: "/img/coder-cave.png",
    summary:
      "Launching a new site for a print-on-demand focused business for a clothing brand that sells clothing and accessories targeting coders and developers.",
  },
  {
    name: "James Plant Photography",
    subtitle: "Bespoke Next.js Website",
    background: "gray-zinc",
    technologies: [
      "React",
      "Next.js",
      "Tailwind",
      "Framer Motion",
    ],
    link: "https://www.jamesplantphotography.co.uk",
    image: "/img/james-plant-photography.png",
    summary:
      "A personal project to celebrate my love for photography. Designed to be heavily animated to focus on the images and reduce the amount of text across the site.",
  },
  {
    name: "Fluffs and Files",
    subtitle: "Webflow Website",
    background: "purple-violet",
    technologies: [
      "Webflow",
      "CSS",
    ],
    link: "https://www.fluffsandfiles.co.uk",
    image: "/img/fluffs-and-files.png",
    summary:
      "To create an online presence for a home based beauty therapist and a single source for all service prices.",
  },
  {
    name: "1st Leyton Scouts",
    subtitle: "Wordpress Website",
    background: "cyan-lime",
    technologies: [
      "WordPress",
      "HTML",
      "CSS",
    ],
    link: "https://1stleytonscouts.co.uk/",
    image: "/img/scouts.png",
    summary:
      "I volunteered to help 1st leyton scouts complete their website that had been partially completed. I worked with the team to get the branding up to standard and get the site launched.",
  },
  {
    name: "James Plant",
    subtitle: "Bespoke Portfolio Website",
    background: "indigo-slate",
    technologies: [
      "React",
      "Next.js",
      "Tailwind",
      "CSS",
    ],
    link: "https://www.jamesplant.me",
    image: "/img/james-plant.png",
    summary:
      "This site! I needed to update my portfolio to include all recent projects and fully reflect where I am at with my journey with web development and technology.",
  },
];
