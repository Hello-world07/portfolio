// Single content source for all routes and CLI output. Verified against the original pages and resume.
export const portfolio = {
  name: "Pranith Konda",
  handle: "pranith",
  role: "Aspiring Software Engineer & AI Enthusiast",
  location: "Hyderabad, India",
  headlineSkills: ["React", "Python", "AI"],
  availability: "Available for opportunities",
  intro:
    "Passionate about creating innovative solutions through programming, web development, and artificial intelligence. Committed to leveraging cutting-edge technologies to solve real-world problems and drive meaningful impact.",
  about: [
    "I’m a BTech student specializing in Computer Science Engineering (CSE) at ACE Engineering College, Ghatkesar. I have a strong passion for programming and problem-solving, and I enjoy exploring new technologies and applying them to real-world scenarios.",
    "As an enthusiastic AI learner and web developer, I’m always looking for opportunities to grow my technical skills. I stay updated with the latest trends in software development, artificial intelligence, and web technologies. I take pride in writing clean, efficient, and scalable code to build meaningful solutions that make a real impact.",
    "I believe education is more than just books and grades. It’s about understanding how to use what you learn to create, solve problems, and make a difference. With every step in my studies, I’m building the skills and mindset needed to grow in the fast-changing world of technology.",
  ],
  approach:
    "My development approach centers on writing clean, modular, and maintainable code, choosing the right tools for the task, and optimizing for performance and readability. I thrive in collaborative, fast-paced environments, embrace new challenges, and continuously refine my skills to stay in sync with industry trends.",
  pitch:
    "I’m an aspiring software engineer and AI enthusiast with hands-on projects in automation and customer analytics. I’m open to new opportunities and collaborations in software development, web technologies, and AI.",
  email: "pranithkondakp@gmail.com",
  resume: "/resume_pranith.pdf",
  portrait: "/profile.jpg",
  socials: [
    {
      label: "GitHub",
      url: "https://github.com/Hello-world07",
      command: "github",
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/konda-pranith-699916317/",
      command: "linkedin",
    },
    {
      label: "X",
      url: "https://x.com/pranith081036",
      command: "twitter",
    },
    {
      label: "Instagram",
      command: "instagram",
      url: "https://www.instagram.com/pranith_konda/",
    },
  ],
  skills: [
    {
      category: "Languages & programming",
      items: ["Python", "Java", "C", "C++", "JavaScript"],
      description:
        "Used in backend services, algorithmic problem solving, and full-stack applications.",
    },
    {
      category: "Frontend development",
      items: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
      description:
        "Crafting responsive UIs, single-page applications, and modern web experiences.",
    },
    {
      category: "Backend & databases",
      items: ["MySQL", "Firebase"],
      description: "Real-time databases, authentication, and data-driven APIs.",
    },
    {
      category: "Tools & platforms",
      items: [
        "Git",
        "GitHub",
        "Docker",
        "Jenkins",
        "Vercel",
        "Render",
        "VS Code",
      ],
      description:
        "Version control, CI/CD workflows, and collaborative development.",
    },
    {
      category: "Mobile & cloud",
      items: ["Kotlin", "Flutter", "Dart", "Oracle Cloud Infrastructure"],
      description: "Cross-platform mobile development and cloud tools.",
    },
    {
      category: "Practices",
      description:
        "REST APIs, Agile workflows, CI/CD, responsive design, and version control.",
      items: [
        "REST APIs",
        "Agile Workflow",
        "CI/CD Pipelines",
        "Responsive Design",
        "Version Control",
      ],
    },
  ],
  exploring: ["MongoDB", "Docker", "FastAPI", "Next.js"],
  projectFilters: ["All", "Mobile App", "Web", "Automation", "Data"],
  projectTodos: {
    portfolio: ["TODO: Portfolio role", "TODO: Portfolio status", "TODO: Portfolio timeline / dates", "TODO: Portfolio problem statement and build / learning notes"],
    fynara: ["TODO: Fynara tech stack", "TODO: Fynara demo / GitHub links", "TODO: Fynara role", "TODO: Fynara timeline / dates"],
    aranyam: ["TODO: Aranyam website tech stack", "TODO: Aranyam timeline / dates", "TODO-CONFIRM: The restaurant later moved its website to this redesign."],
    "expense-tracker": ["TODO: Expense Tracker role", "TODO: Expense Tracker status", "TODO: Expense Tracker timeline / dates", "TODO: Expense Tracker demo / repository links", "TODO: Expense Tracker problem statement and build / learning notes"],
    "customer-analytics": ["TODO: Customer Analytics role", "TODO: Customer Analytics status", "TODO: Customer Analytics timeline / dates", "TODO: Customer Analytics screenshots", "TODO: Customer Analytics problem statement and build / learning notes"],
  },
  projectEmphasis: ["EMIs", "money lent and borrowed", "AI assistant", "recurring bills", "total debt", "PIN lock", "fingerprint or face unlock", "repayment progress", "six-month chart", "four-step", "payment reminders", "renewals", "voice input", "hide-amounts", "three branches", "broken links", "brand story", "searchable menu", "20 items", "gallery carousel", "opening hours", "chat", "fully responsive", "Android app", "real Android phone", "old website", "demo", "real-time order tracking", "admin panel"],
  projectCopy: {
    title: "Selected work",
    intro: "Mobile apps, web experiences, automation and data projects.",
    highlightsLabel: "Feature highlights",
    statusPending: "Status to be added",
    stackPending: "Tech stack to be added",
    factPending: "To be added",
    linksPending: "Links to be added",
    screenshotsPending: "Screenshots to be added",
    notesPending: "Build and learning notes to be added",
    problemPending: "Problem statement to be added",
  },
  projects: [
    {
      slug: "fynara",
      aliases: ["fynara app", "finance", "emi tracker"],
      name: "Fynara: Personal Finance & EMI Tracker",
      cardTitle: "Fynara",
      category: "Mobile App",
      type: "Personal project",
      platform: "Android app",
      status: "In active development",
      statusDetail: "Tested on a real Android phone",
      featured: true,
      frame: "phone",
      description: "Tracks EMIs, money lent and borrowed, and subscriptions in one app, with an AI assistant for insights.",
      outcome: "Tracks EMIs, money lent and borrowed, and subscriptions in one app, with an AI assistant for insights.",
      problem: "EMIs, money given to friends and recurring bills live in different places, so it is hard to see total debt, what is due this week, or who still owes money.",
      role: null, // TODO: Confirm role.
      timeline: null, // TODO: Supply dates / timeline.
      tags: [], // TODO: Supply tech stack; capability tags below are not technologies.
      highlights: ["EMI tracking", "Money records", "Subscriptions", "AI insights"],
      links: [], // TODO: Supply live demo / repository links.
      url: "/projects/fynara",
      features: [
        { title: "PIN & biometric lock", description: "PIN lock with fingerprint or face unlock.", icon: "lock" },
        { title: "Financial dashboard", description: "EMI debt, EMI-to-income ratio, repayment progress, five-week cash flow and total debt.", icon: "chart" },
        { title: "EMI manager", description: "Personal, given-to-others and completed tabs, a six-month chart and due-today alerts.", icon: "calendar" },
        { title: "Four-step EMI wizard", description: "Create a new EMI through a four-step guided flow.", icon: "steps" },
        { title: "Money records", description: "Track money lent and borrowed per person, filter by status and send payment reminders.", icon: "wallet" },
        { title: "Bills & subscriptions", description: "Track costs, renewals and subscription status, with saving insights.", icon: "repeat" },
        { title: "Ask Fynara", description: "Ask what is due this week and see timelines and charts, with voice input.", icon: "sparkles" },
        { title: "Privacy & appearance", description: "Light and dark mode with a hide-amounts privacy toggle.", icon: "eye" },
      ],
      built: ["Brought EMIs, money lent and borrowed, and subscriptions into one Android app.", "Added a dashboard with repayment progress, cash-flow and total-debt views.", "Added an AI assistant with timelines, charts and voice input.", "Tested the app on a real Android phone."],
      gallery: [
        { src: new URL("../assets/projects/fynara/home.webp", import.meta.url).href, width: 405, height: 900, label: "Home — debt and cash-flow dashboard", alt: "Fynara dashboard with EMI totals, repayment progress and five-week cash flow; personal names blurred." },
        { src: new URL("../assets/projects/fynara/emis.webp", import.meta.url).href, width: 405, height: 900, label: "EMIs — schedules and repayment chart", alt: "Fynara EMI manager with pay and receive totals, due alerts and a six-month chart; personal names blurred." },
        { src: new URL("../assets/projects/fynara/money.webp", import.meta.url).href, width: 405, height: 900, label: "Money — records and payment reminders", alt: "Fynara money records with status filters, outstanding amounts and reminder buttons; personal names blurred." },
        { src: new URL("../assets/projects/fynara/bills.webp", import.meta.url).href, width: 405, height: 900, label: "Bills — subscriptions and renewal tracking", alt: "Fynara bills dashboard showing monthly cost, renewal dates, subscription status and saving insights." },
        { src: new URL("../assets/projects/fynara/ask-ai.webp", import.meta.url).href, width: 405, height: 900, label: "Ask Fynara — AI insights and charts", alt: "Ask Fynara AI chat with a due-date timeline, chart, follow-up prompts and voice input; personal names blurred." },
        { src: new URL("../assets/projects/fynara/actions.webp", import.meta.url).href, width: 405, height: 900, label: "Actions — subscription management", alt: "Fynara subscription action sheet with add, pause, edit, delete, calculator and settings options." },
        { src: new URL("../assets/projects/fynara/new-emi.webp", import.meta.url).href, width: 405, height: 900, label: "New EMI — four-step wizard", alt: "Fynara new EMI wizard with agreement, schedule, financing and review steps; personal names blurred." },
      ],
    },
    {
      slug: "aranyam",
      aliases: ["aranyam restaurant", "restaurant redesign"],
      name: "Aranyam: Restaurant Website Redesign",
      cardTitle: "Aranyam",
      category: "Web",
      type: "Independent redesign",
      status: "Live demo",
      frame: "browser",
      description: "Redesigned the website of Aranyam, a jungle-theme restaurant brand with three branches in Telangana (Warangal, Hyderabad, Karimnagar), and prepared a catering/delivery app proposal.",
      outcome: "A restaurant website redesign with a searchable menu, gallery and branch details.",
      problem: "The existing website looked unprofessional, was not responsive on mobile, had little information, broken links, and images that did not load properly.",
      role: "Design & development",
      timeline: null, // TODO: Supply dates / timeline.
      tags: [], // TODO: Supply the WEBSITE stack. Proposal technologies are separate.
      highlights: ["Responsive design", "Searchable menu", "Gallery", "Branch details"],
      url: "/projects/aranyam",
      links: [{ label: "Live demo", url: "https://project1-aranyam.vercel.app", password: "aranyam2025" }],
      // TODO-CONFIRM: Hidden until explicitly confirmed by the user.
      unconfirmedOutcome: { confirmed: false, text: "The restaurant later moved its website to this redesign." },
      features: [
        { title: "Cinematic hero", description: "A dark green and gold visual identity with serif typography.", icon: "layout" },
        { title: "Brand story", description: "Introduces the brand and its three Telangana locations.", icon: "book" },
        { title: "Searchable menu", description: "Search 20 items with veg/non-veg filters and category tabs.", icon: "search" },
        { title: "Gallery carousel", description: "Browse restaurant interiors and dining spaces.", icon: "image" },
        { title: "Branch contact details", description: "Find branch information and opening hours.", icon: "pin" },
        { title: "Chat button", description: "A chat entry point on the website.", icon: "chat" },
        { title: "Responsive layout", description: "Rebuilt for mobile and desktop, with broken links and images fixed.", icon: "layout" },
      ],
      built: ["Redesigned and rebuilt the site using the old website as a content reference.", "Fixed broken links and images and made the layout fully responsive.", "Added a brand story, searchable menu, gallery and branch contact details.", "Deployed a demo and shared it with the restaurant."],
      proposal: {
        title: "Catering & food-ordering app proposal",
        description: "Prepared a proposal for a catering and food-ordering mobile app with real-time order tracking and an admin panel.",
        status: "Proposal submitted, not taken forward (budget)",
        tags: ["React Native", "Node.js", "Supabase", "Firebase Auth", "Razorpay"],
      },
      gallery: [
        { src: new URL("../assets/projects/aranyam/home.webp", import.meta.url).href, width: 1600, height: 914, label: "Home — cinematic restaurant hero", alt: "Aranyam homepage with a restaurant interior, gold title and menu navigation." },
        { src: new URL("../assets/projects/aranyam/about.webp", import.meta.url).href, width: 1600, height: 914, label: "About — brand story and locations", alt: "Aranyam brand story beside an entrance photograph and three branch locations." },
        { src: new URL("../assets/projects/aranyam/menu.webp", import.meta.url).href, width: 1600, height: 914, label: "Menu — search and category filters", alt: "Aranyam searchable menu with veg and non-veg filters, category tabs and food cards." },
        { src: new URL("../assets/projects/aranyam/gallery.webp", import.meta.url).href, width: 1600, height: 914, label: "Gallery — restaurant interiors", alt: "Aranyam gallery carousel showing restaurant entrances, interiors and dining spaces." },
        { src: new URL("../assets/projects/aranyam/contact.webp", import.meta.url).href, width: 1600, height: 914, label: "Contact — branches and opening hours", alt: "Aranyam contact page with opening hours and Warangal, Hyderabad and Karimnagar branch cards." },
      ],
    },
    {
      slug: "expense-tracker",
      featured: false,
      aliases: ["expense", "tracker", "daily expense tracker", "daily-expense-tracker"],
      name: "Daily Expense Tracker",
      category: "Automation",
      type: "Automation",
      status: null, // TODO: Confirm status.
      role: null, // TODO: Confirm role.
      timeline: null, // TODO: Supply dates.
      filter: "Automation",
      description:
        "A fully automated personal finance pipeline — text an expense to a Telegram bot, watch it appear in Google Sheets instantly, and receive a clean daily email summary every morning. Built on Make.com's free tier with zero code written.",
      tags: [
        "Make.com",
        "Telegram Bot",
        "Google Sheets",
        "Gmail API",
        "No-code / Automation",
      ],
      image: "/image3.png",
      imageAlt: "Google Sheets live expense log",
      url: "/projects/daily-expense-tracker",
      features: [
        {
          title: "Telegram Input",
          description:
            "Send expenses as plain messages — bot parses type, method and amount instantly.",
        },
        {
          title: "Sheets Logging",
          description:
            "Each entry auto-appended with date, time and running total in real time.",
        },
        {
          title: "Daily Email Digest",
          description:
            "Styled HTML summary delivered to your inbox every morning at 6 AM.",
        },
        {
          title: "Fully Automated",
          description:
            "End-to-end on Make.com’s free tier. No servers, no manual steps, 24/7.",
        },
      ],
      gallery: [
        {
          src: "/image5.png",
          label: "Make.com – Telegram → Sheets Pipeline",
        },
        {
          src: "/image3.png",
          label: "Google Sheets – Live Expense Log",
        },
        {
          src: "/image4.png",
          label: "Gmail – Daily Expense Report",
        },
        {
          src: "/image1.png",
          label: "Google Sheets – Running Total",
        },
        {
          src: "/image2.png",
          label: "Make.com – Email Scenario",
        },
      ],
      video: {
        src: "/Screen Recording.mp4",
        poster: "/image3.png",
        label: "Daily Expense Tracker demo",
      },
      pipelines: [
        {
          name: "On message received",
          steps: [
            "Telegram — Watch Updates",
            "Text Parser — Match Pattern",
            "Iterator — Loop Items",
            "Router — Branch Logic",
            "Sheets — Add a Row",
          ],
        },
        {
          name: "Daily at 6:00 AM",
          steps: [
            "Sheets — Get Range",
            "Tools — Aggregator",
            "Gmail — Send Email",
          ],
        },
      ],
      links: [],
      cardTitle: "Daily Expense Tracker",
      outcome: "Automates expense logs and a daily 6 AM email.",
      glyph: "",
    },
    {
      slug: "customer-analytics",
      aliases: [
        "analytics",
        "customer",
        "customer segmentation",
        "customer-segmentation",
        "customer segmentation & review sentiment",
      ],
      name: "Customer Segmentation & Review Sentiment",
      category: "Data analytics",
      type: "Analytics",
      status: null, // TODO: Confirm status.
      role: null, // TODO: Confirm role.
      timeline: null, // TODO: Supply dates.
      filter: "Data",
      description:
        "Analyzes customer segments and review sentiments to uncover actionable business insights, from raw data to clear visual dashboards.",
      tags: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "NLP"],
      url: "/projects/customer-segmentation",
      buildUrl:
        "https://drive.google.com/file/d/1dun8jYPZeRxjVWGnNLUQNUUlYtHPX01v/view?usp=share_link",
      features: [
        {
          title: "Customer Segmentation",
          description:
            "K-means clustering to identify distinct customer groups and behavioral patterns.",
        },
        {
          title: "Sentiment Analysis",
          description:
            "NLP-powered review analysis to extract positive, neutral, and negative signals.",
        },
        {
          title: "Actionable Insights",
          description:
            "Visual dashboards translating raw data into clear business recommendations.",
        },
        {
          title: "Data Science Stack",
          description:
            "Built with Python, Pandas, Scikit-learn, and Matplotlib for end-to-end analysis.",
        },
      ],
      links: [
        {
          label: "Download Android build",
          url: "https://drive.google.com/file/d/1dun8jYPZeRxjVWGnNLUQNUUlYtHPX01v/view?usp=share_link",
        },
      ],
      gallery: [],
      cardTitle: "Customer Analytics",
      outcome: "Segments customers and analyzes review sentiment.",
      glyph: "",
    },
    {
      slug: "portfolio",
      aliases: ["website", "portfolio website", "portfolio-website"],
      name: "Portfolio Website",
      category: "Web development",
      type: "Web development",
      filter: "Web",
      frame: "browser",
      role: null, // TODO: Confirm role.
      status: null, // TODO: Confirm status.
      timeline: null, // TODO: Supply dates / timeline.
      description:
        "A responsive portfolio built with React, Vite, and Tailwind CSS, with automated email handling and a custom domain on Vercel.",
      tags: ["React", "Vite", "Tailwind CSS", "Node.js", "Vercel"],
      features: [
        {
          title: "Responsive across devices",
          description: "",
        },
        {
          title: "Contact form with automated email handling",
          description: "",
        },
      ],
      url: "/projects/portfolio-website",
      links: [
        {
          label: "Live website",
          url: "https://www.pranithkonda.online/",
        },
      ],
      gallery: [
        { src: new URL("../assets/projects/portfolio/home.webp", import.meta.url).href, width: 1600, height: 886, label: "Home — UI introduction", alt: "Portfolio homepage with profile portrait, introduction, project and contact links, and CLI/UI mode controls." },
        { src: new URL("../assets/projects/portfolio/cli.webp", import.meta.url).href, width: 1600, height: 923, label: "CLI — interactive terminal", alt: "Portfolio CLI view with welcome text, theme controls and command shortcuts." },
        { src: new URL("../assets/projects/portfolio/skills.webp", import.meta.url).href, width: 1600, height: 929, label: "Skills — tools and technologies", alt: "Portfolio skills page grouping programming languages, frontend, backend, mobile, cloud and development practices." },
        { src: new URL("../assets/projects/portfolio/projects-featured.webp", import.meta.url).href, width: 1600, height: 918, label: "Projects — filters and featured work", alt: "Portfolio Projects page with category filters, five-project count and the featured Fynara card." },
        { src: new URL("../assets/projects/portfolio/projects-grid.webp", import.meta.url).href, width: 1600, height: 898, label: "Projects — case-study cards", alt: "Portfolio project grid showing Aranyam and Daily Expense Tracker with summaries, tags and case-study links." },
        { src: new URL("../assets/projects/portfolio/certificates.webp", import.meta.url).href, width: 1600, height: 927, label: "Certificates — credentials and filters", alt: "Portfolio certificate gallery with issuer filters, Oracle credentials and an Android developer internship certificate." },
        { src: new URL("../assets/projects/portfolio/certificates-more.webp", import.meta.url).href, width: 1600, height: 920, label: "Certificates — additional credentials", alt: "Portfolio gallery showing CineHack, Meta Python and Tribe Codeathon certificates plus a resume link for VJ Hackathon." },
        { src: new URL("../assets/projects/portfolio/contact.webp", import.meta.url).href, width: 1600, height: 1046, label: "Contact — social links and message form", alt: "Portfolio contact page with public social links, resume download and name, email and message fields." },
      ],
      cardTitle: "Portfolio Website",
      outcome: "A responsive portfolio with automated contact emails.",
      glyph: "</>",
    },
  ],
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "ACE Engineering College, Ghatkesar, Telangana, India",
      detail: "2024–2027 · Currently studying",
      focus:
        "Focused on gaining practical skills and knowledge to solve real-world problems. Always eager to learn new technologies and improve every day.",
      grade: "CGPA: 7.6 (as listed in the resume)",
    },
    {
      degree: "Diploma in Computer Science Engineering",
      institution:
        "Vathsalya Institute of Science and Technology, Bhongir, India",
      detail: "2021–2024",
      subjects: [
        "Object-Oriented Programming with Java",
        "Python, C, C++",
        "Web basics: HTML, CSS, JavaScript",
        "Artificial Intelligence and Natural Language Processing",
      ],
    },
    {
      degree: "SSC",
      institution: "Vani Secondary School",
      detail: "2021",
      grade: "GPA: 8.8",
    },
  ],
  experience: [
    {
      title: "Android Developer Virtual Internship",
      organization:
        "EduSkills × AICTE · Google for Developers India Edu Program",
      period: "Jul–Sep 2025",
      description:
        "Completed a 10-week virtual internship. Built Android applications using Kotlin, with a focus on UI/UX, performance, version control, and iterative testing. Earned Grade B certification, recognized by AICTE via the National Internship Portal.",
    },
  ],
  studio: null,
  certificates: [
    {
      slug: "oracle-data-science",
      aliases: ["oracle data science", "data science"],
      name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
      image: "/1oracle.jpg",
      description:
        "Demonstrates expertise in machine learning and data science on OCI.",
      issuer: "Oracle University",
      issuerGroups: ["Oracle"],
      year: 2025,
      cardTitle: "OCI Data Science Professional",
    },
    {
      slug: "oracle-devops",
      aliases: ["devops", "oracle devops"],
      name: "Oracle Cloud Infrastructure 2025 Certified DevOps Professional",
      image: "/dev.jpg",
      description:
        "Proficiency in implementing CI/CD pipelines and DevOps practices on OCI.",
      issuer: "Oracle University",
      issuerGroups: ["Oracle"],
      year: 2025,
      cardTitle: "OCI DevOps Professional",
    },
    {
      slug: "android-internship",
      aliases: ["android", "android developer virtual internship"],
      name: "Android Developer Virtual Internship",
      image: "/android.jpg",
      description:
        "Practical experience in building robust Android applications. EduSkills × AICTE, supported by Google for Developers, Jul–Sep 2025.",
      issuer: "EduSkills × AICTE",
      issuerGroups: ["Google", "EduSkills", "AICTE"],
      year: 2025,
      cardTitle: "Android Developer Internship",
    },
    {
      slug: "cinehack",
      aliases: ["fisat", "fisat cinehack", "cinehack.ai"],
      name: "Certificate of Appreciation – CineHack.AI",
      image: "/cinehack.jpg",
      description:
        "Recognized for contributions and innovative solutions at CineHack.AI, FISAT, October 2025.",
      issuer: "FISAT",
      issuerGroups: ["FISAT"],
      year: 2025,
      cardTitle: "CineHack.AI — Appreciation",
    },
    {
      slug: "python",
      aliases: ["meta", "coursera", "meta python", "programming in python"],
      name: "Programming in Python – Meta (Coursera)",
      image: "/python.jpg",
      description:
        "Foundational knowledge and practical skills in Python programming.",
      issuer: "Meta / Coursera",
      issuerGroups: ["Meta", "Coursera"],
      year: 2025,
      cardTitle: "Programming in Python",
    },
    {
      slug: "tribe-codeathon",
      aliases: ["tribe", "student tribe", "codeathon"],
      name: "Tribe Codeathon Participation",
      image: "/tribe-codeathon.jpg",
      description:
        "Successfully participated in the Tribe Codeathon conducted by Student Tribe on October 25th, 2025.",
      issuer: "Student Tribe",
      issuerGroups: ["Student Tribe"],
      year: 2025,
      cardTitle: "Tribe Codeathon",
    },
    {
      slug: "vj-hackathon",
      aliases: ["vj", "eduvators"],
      name: "VJ Hackathon 2025 – Team EduVators",
      image: null,
      description:
        "Abstract Review Round at VNR Vignana Jyothi Institute of Engineering & Technology, Telangana.",
      issuer: "VNR VJIET",
      issuerGroups: ["VNR VJIET"],
      year: 2025,
      cardTitle: "VJ Hackathon — Team EduVators",
    },
  ],
  website: "https://www.pranithkonda.online/",
  contact: {
    intro:
      "I’m always open to new opportunities, collaborations, or just a quick tech chat. Feel free to reach out!",
    endpoint: "https://portfoliobackend-4-bj3c.onrender.com/contact",
    maxChars: 500,
    socialOrder: [
      "email",
      "linkedin",
      "github",
      "instagram",
      "twitter",
      "website",
    ],
  },
  skillsIntro:
    "Grounded in practical experience and driven by a passion for innovation, I’ve cultivated a strong and versatile technical foundation that empowers me to build cutting-edge digital solutions. My expertise spans a powerful combination of academic rigor and real-world application, enabling me to craft scalable, high-performance software that delivers business value and user impact.",
  navigation: [
    {
      path: "/about",
      label: "About",
    },
    {
      path: "/skills",
      label: "Skills",
    },
    {
      path: "/projects",
      label: "Projects",
    },
    {
      path: "/certificates",
      label: "Certificates",
    },
    {
      path: "/contact",
      label: "Contact",
    },
  ],
  exploringIntro:
    "Actively upskilling with modern tools to stay ahead in a rapidly evolving tech ecosystem.",
  projectsIntro:
    "From data pipelines to no-code automation — projects built while learning CS, solving real problems.",
  certificatesIntro:
    "These certifications validate my skills and expertise, showcasing a commitment to continuous learning and professional development.",
  summary:
    "I build web applications, automation workflows, and data analytics projects with React and Python.",
  degreeSummary: "B.Tech · CSE",
  emphasis: [
    "Computer Science Engineering (CSE)",
    "ACE Engineering College",
    "programming",
    "AI learner",
    "web developer",
    "clean, efficient, and scalable code",
    "create, solve problems",
    "clean, modular, and maintainable code",
    "performance and readability",
    "10-week",
    "Kotlin",
    "Grade B",
    "EduSkills",
    "AICTE",
    "Google for Developers",
    "React",
    "Python",
    "Vite",
    "Tailwind CSS",
    "Node.js",
    "Vercel",
    "Telegram bot",
    "Google Sheets",
    "6 AM",
    "Make.com",
    "24/7",
    "K-means",
    "NLP",
    "Pandas",
    "Scikit-learn",
    "Matplotlib",
    "machine learning",
    "data science",
    "CI/CD",
    "DevOps",
    "October 25th, 2025",
    "7.6",
    "8.8",
  ],
};
