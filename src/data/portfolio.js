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
  projects: [
    {
      slug: "expense-tracker",
      featured: true,
      aliases: ["expense", "tracker", "daily expense tracker"],
      name: "Daily Expense Tracker",
      category: "Automation",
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
      url: "/projects/expense-tracker",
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
        "customer segmentation & review sentiment",
      ],
      name: "Customer Segmentation & Review Sentiment",
      category: "Data analytics",
      description:
        "Analyzes customer segments and review sentiments to uncover actionable business insights, from raw data to clear visual dashboards.",
      tags: ["Python", "Pandas", "Scikit-learn", "Matplotlib", "NLP"],
      url: "/projects/customer-analytics",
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
      glyph: "{ data }",
    },
    {
      slug: "portfolio",
      aliases: ["website", "portfolio website"],
      name: "Portfolio Website",
      category: "Web development",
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
      url: "/projects/portfolio",
      links: [
        {
          label: "Live website",
          url: "https://www.pranithkonda.online/",
        },
      ],
      gallery: [],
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
