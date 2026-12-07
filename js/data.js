/* ============================================================
   PORTFOLIO CONTENT — edit this file to update your website.
   No HTML knowledge needed: just change the values below.
   ============================================================ */

const PORTFOLIO = {
  name: "Nicholas",
  role: "Software Engineer",
  // Words that rotate in the hero headline
  taglines: ["web apps", "REST APIs", "full-stack tools", "clean software"],
  intro:
    "I build fast, reliable and thoughtfully designed software across the stack — from interactive front-ends to SQL-backed APIs and command-line tools.",
  location: "United States",
  email: "nbenja17@wgu.edu",
  resumeUrl: "#", // e.g. "assets/resume.pdf"
  availableForWork: true,

  socials: [
    { label: "GitHub", url: "https://github.com/benjamin26886", icon: "github" },
    { label: "LinkedIn", url: "https://linkedin.com/in/your-profile", icon: "linkedin" },
    { label: "Email", url: "mailto:nbenja17@wgu.edu", icon: "mail" },
  ],

  about: [
    "Hi! I'm Nicholas, a software engineer who enjoys building things that solve real problems — whether that's a responsive web app, a REST API, or a command-line tool.",
    "I care about clean, readable code, solid fundamentals and continuous learning. I'm currently looking for software engineering opportunities where I can contribute, grow and ship meaningful products.",
  ],

  stats: [
    { value: "6+", label: "Projects built" },
    { value: "25+", label: "Technologies" },
    { value: "∞", label: "Curiosity" },
  ],

  /* ---- TECH STACK ----
     Add new skills here as you learn them.
     "icon" uses Devicon names: https://devicon.dev  (e.g. "python", "react", "docker")
     If no icon exists, leave it out and the first letters will be shown instead. */
  skills: [
    {
      category: "Cloud & Infrastructure",
      items: [
        { name: "Docker", icon: "docker" },
        { name: "Kubernetes", icon: "kubernetes" },
        { name: "Terraform", icon: "terraform" },
        { name: "Ansible", icon: "ansible" },
        { name: "Jenkins", icon: "jenkins" },
        { name: "AWS", icon: "amazonwebservices" },
        { name: "GitLab CI/CD", icon: "gitlab" },
        { name: "GitHub", icon: "github" },
        { name: "Git", icon: "git" },
        { name: "Linux", icon: "linux" },
        { name: "Bash", icon: "bash" },
      ],
    },
    {
      category: "Backend & Integration",
      items: [
        { name: "Java", icon: "java" },
        { name: "Spring Boot", icon: "spring" },
        { name: "REST APIs", icon: "openapi" },
        { name: "JPA/Hibernate", icon: "hibernate" },
        { name: "SQL", icon: "azuresqldatabase" },
        { name: "Multithreading" },
      ],
    },
    {
      category: "Frontend",
      items: [
        { name: "React.js", icon: "react" },
        { name: "Angular", icon: "angular" },
        { name: "HTML/CSS", icon: "html5" },
      ],
    },
    {
      category: "Other Languages",
      items: [
        { name: "Python", icon: "python" },
        { name: "JavaScript", icon: "javascript" },
        { name: "C#", icon: "csharp" },
      ],
    },
    {
      category: "Core CS & Architecture",
      items: [
        { name: "Data Structures & Algorithms" },
        { name: "Object-Oriented Programming (OOP)" },
        { name: "Operating Systems" },
        { name: "Networking" },
        { name: "Database Management" },
        { name: "Layered MVC Architecture" },
      ],
    },
  ],

  /* ---- PROJECTS ---- */
  projects: [
    {
      title: "Cloud Expense Tracker — DevOps",
      description:
        "A multi-tier Expense Tracker REST API (FastAPI, PostgreSQL, Redis) engineered as an end-to-end AWS Cloud & DevOps project with Docker, modular Terraform IaC, Ansible server hardening, and CI/CD pipelines via Jenkins and GitHub Actions.",
      tags: ["AWS", "Terraform", "Docker", "Ansible", "Jenkins", "FastAPI"],
      github: "https://github.com/benjamin26886/cloud-expense-tracker-devops",
      live: "",
      featured: true,
    },
    {
      title: "Wallet & Expense Ledger API",
      description:
        "A Spring Boot 3 & Java 21 REST API for managing multi-currency wallets and expense ledgers with stateless JWT authentication, deadlock-safe transfers, idempotency, and centralized error handling.",
      tags: ["Java 21", "Spring Boot", "Spring Security", "JWT", "JPA/Hibernate"],
      github: "https://github.com/benjamin26886/wallet-ledger-api",
      live: "",
      featured: true,
    },
    {
      title: "Inventory & Order Management Service",
      description:
        "A Spring Boot REST API for inventory and order management built with Java 17, Spring Data JPA/Hibernate, SQL, optimistic locking, layered MVC architecture, and multithreaded batch order processing.",
      tags: ["Java 17", "Spring Boot", "JPA/Hibernate", "SQL", "Multithreading"],
      github: "https://github.com/benjamin26886/inventory-order-service",
      live: "",
      featured: true,
    },
    {
      title: "Kanban Task Manager",
      description:
        "An accessible, dependency-free Kanban board with drag-and-drop columns, keyboard navigation, due-date badges, search/filtering, dark mode, and localStorage persistence.",
      tags: ["HTML5", "CSS3", "JavaScript", "ES Modules"],
      github: "https://github.com/benjamin26886/task-manager",
      live: "https://benjamin26886.github.io/task-manager/",
      featured: true,
    },
    {
      title: "Expense Tracker CLI",
      description:
        "A zero-dependency Python command-line application backed by SQLite for tracking expenses, setting monthly category budgets with warnings, and exporting reports to ASCII tables or CSV.",
      tags: ["Python", "SQLite", "argparse", "unittest"],
      github: "https://github.com/benjamin26886/expense-tracker",
      live: "",
    },
    {
      title: "Library REST API",
      description:
        "A RESTful API for managing books and authors with relational SQLite schema, search/filter/pagination, request validation, centralized error handling, and Jest + Supertest integration tests.",
      tags: ["Node.js", "Express", "SQLite", "Jest"],
      github: "https://github.com/benjamin26886/library-api",
      live: "",
    },
    {
      title: "Bank Account System",
      description:
        "A Java 17 console banking system demonstrating object-oriented design — abstract classes, interfaces, polymorphism, custom checked exceptions, BigDecimal money math, and Java Streams analytics.",
      tags: ["Java 17", "OOP", "Maven", "JUnit 5"],
      github: "https://github.com/benjamin26886/bank-system-java",
      live: "",
    },
    {
      title: "Recipe Finder",
      description:
        "A React single-page app powered by TheMealDB API with debounced search, category browsing, random meal discovery, and persistent favorites via custom hooks and React Context.",
      tags: ["React", "Vite", "React Router", "REST API"],
      github: "https://github.com/benjamin26886/recipe-finder-react",
      live: "https://benjamin26886.github.io/recipe-finder-react/",
      featured: true,
    },
    {
      title: "Developer Portfolio",
      description:
        "A fast, responsive, zero-dependency personal portfolio website featuring a custom HTML5 Canvas particle network, dynamic content data model, and scroll reveal animations.",
      tags: ["HTML5", "CSS3", "JavaScript", "Canvas"],
      github: "https://github.com/benjamin26886/benjamin26886.github.io",
      live: "https://benjamin26886.github.io/",
    },
  ],

  /* ---- EXPERIENCE / EDUCATION ---- */
  experience: [
    {
      title: "B.S. in Software Engineering / Computer Science",
      org: "Western Governors University (WGU)",
      period: "In Progress",
      points: [
        "Coursework in data structures & algorithms, object-oriented programming, relational databases, and full-stack web development.",
        "Building portfolio projects across JavaScript/React, Node.js, Python, Java, and SQL.",
      ],
    },
  ],
};
