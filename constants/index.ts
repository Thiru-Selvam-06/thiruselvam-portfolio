import { FaBriefcase, FaEnvelope, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";

export const PROFILE = {
  name: "Thiruselvam M",
  role: "Full Stack Developer",
  roleHover: "AI-Assisted Developer",
  tagline:
    "MCA Student • Core Java • Kotlin & Jetpack Compose • Web & Databases",
  location: "Chennai, India",
  phone: "8939889471",
  email: "thiruselvam400@gmail.com",
  github: "https://github.com/Thiru-Selvam-06",
  linkedin: "https://www.linkedin.com/in/thiru-selvam-081017342/",
  summary:
    "MCA student and Full Stack Developer building Core Java client-server systems, Kotlin & Jetpack Compose Android apps (TRAC), and AI-powered web tools with MySQL, Firebase, and modern LLM workflows.",
} as const;

export const SKILL_HIGHLIGHTS = [
  { skill_name: "Java", image: "java.svg", ownMastery: 70, aiAssisted: 30 },
  { skill_name: "Kotlin", image: "kotlin.svg", ownMastery: 50, aiAssisted: 50 },
  {
    skill_name: "Jetpack Compose",
    image: "jetpack-compose.svg",
    ownMastery: 45,
    aiAssisted: 55,
  },
  {
    skill_name: "Firebase",
    image: "firebase.png",
    ownMastery: 55,
    aiAssisted: 45,
  },
  {
    skill_name: "Prompting",
    image: "prompting.svg",
    ownMastery: 75,
    aiAssisted: 25,
  },
  {
    skill_name: "Scripting",
    image: "scripting.svg",
    ownMastery: 55,
    aiAssisted: 45,
  },
  {
    skill_name: "OpenCode",
    image: "opencode.svg",
    ownMastery: 65,
    aiAssisted: 35,
  },
  {
    skill_name: "LLM Integration",
    image: "llm.svg",
    ownMastery: 60,
    aiAssisted: 40,
  },
  {
    skill_name: "Gemini API",
    image: "gemini.svg",
    ownMastery: 60,
    aiAssisted: 40,
  },
  { skill_name: "Groq API", image: "groq.svg", ownMastery: 60, aiAssisted: 40 },
  { skill_name: "SQL", image: "sql.svg", ownMastery: 75, aiAssisted: 25 },
  { skill_name: "MySQL", image: "mysql.png", ownMastery: 75, aiAssisted: 25 },
  { skill_name: "JDBC", image: "jdbc.svg", ownMastery: 70, aiAssisted: 30 },
  { skill_name: "JavaFX", image: "javafx.svg", ownMastery: 65, aiAssisted: 35 },
  {
    skill_name: "Socket Programming",
    image: "sockets.svg",
    ownMastery: 65,
    aiAssisted: 35,
  },
  { skill_name: "HTML", image: "html.png", ownMastery: 80, aiAssisted: 20 },
  { skill_name: "CSS", image: "css.png", ownMastery: 70, aiAssisted: 30 },
  {
    skill_name: "JavaScript",
    image: "js.png",
    ownMastery: 65,
    aiAssisted: 35,
  },
  {
    skill_name: "Python (Basic)",
    image: "python.svg",
    ownMastery: 60,
    aiAssisted: 40,
  },
  {
    skill_name: "REST APIs",
    image: "rest-api.svg",
    ownMastery: 60,
    aiAssisted: 40,
  },
  { skill_name: "JSON", image: "json.svg", ownMastery: 80, aiAssisted: 20 },
  { skill_name: "Git", image: "git.svg", ownMastery: 75, aiAssisted: 25 },
  { skill_name: "GitHub", image: "github.svg", ownMastery: 80, aiAssisted: 20 },
  { skill_name: "VS Code", image: "vscode.svg", ownMastery: 85, aiAssisted: 15 },
  {
    skill_name: "Eclipse",
    image: "eclipse.svg",
    ownMastery: 80,
    aiAssisted: 20,
  },
] as const;

export const SKILL_CATEGORIES = [
  {
    category: "AI, Prompting & Agents",
    items: [
      {
        name: "Prompt Engineering",
        image: "prompting.svg",
        ownMastery: 75,
        aiAssisted: 25,
      },
      {
        name: "Structured Prompting",
        image: "prompting.svg",
        ownMastery: 75,
        aiAssisted: 25,
      },
      {
        name: "Scripting & Automation",
        image: "scripting.svg",
        ownMastery: 55,
        aiAssisted: 45,
      },
      {
        name: "OpenCode",
        image: "opencode.svg",
        ownMastery: 65,
        aiAssisted: 35,
      },
      {
        name: "LLM Integration",
        image: "llm.svg",
        ownMastery: 60,
        aiAssisted: 40,
      },
      {
        name: "Agent Customization",
        image: "llm.svg",
        ownMastery: 65,
        aiAssisted: 35,
      },
      {
        name: "Agent Building",
        image: "opencode.svg",
        ownMastery: 65,
        aiAssisted: 35,
      },
      {
        name: "Gemini API",
        image: "gemini.svg",
        ownMastery: 60,
        aiAssisted: 40,
      },
      { name: "Groq API", image: "groq.svg", ownMastery: 60, aiAssisted: 40 },
    ],
  },
  {
    category: "Languages & Mobile",
    items: [
      { name: "Java", image: "java.svg", ownMastery: 70, aiAssisted: 30 },
      { name: "Kotlin", image: "kotlin.svg", ownMastery: 50, aiAssisted: 50 },
      {
        name: "Jetpack Compose",
        image: "jetpack-compose.svg",
        ownMastery: 45,
        aiAssisted: 55,
      },
      { name: "SQL", image: "sql.svg", ownMastery: 75, aiAssisted: 25 },
      { name: "JavaScript", image: "js.png", ownMastery: 65, aiAssisted: 35 },
      {
        name: "Python (basic)",
        image: "python.svg",
        ownMastery: 60,
        aiAssisted: 40,
      },
    ],
  },
  {
    category: "Java Ecosystem",
    items: [
      { name: "Core Java", image: "java.svg", ownMastery: 70, aiAssisted: 30 },
      {
        name: "Object-Oriented Programming (OOP)",
        image: "oop.svg",
        ownMastery: 75,
        aiAssisted: 25,
      },
      {
        name: "Collections",
        image: "collections.svg",
        ownMastery: 70,
        aiAssisted: 30,
      },
      {
        name: "Exception Handling",
        image: "debugging.svg",
        ownMastery: 75,
        aiAssisted: 25,
      },
      { name: "JavaFX", image: "javafx.svg", ownMastery: 65, aiAssisted: 35 },
      {
        name: "Socket Programming",
        image: "sockets.svg",
        ownMastery: 65,
        aiAssisted: 35,
      },
    ],
  },
  {
    category: "Web & APIs",
    items: [
      { name: "HTML", image: "html.png", ownMastery: 80, aiAssisted: 20 },
      { name: "CSS", image: "css.png", ownMastery: 70, aiAssisted: 30 },
      { name: "JavaScript", image: "js.png", ownMastery: 65, aiAssisted: 35 },
      {
        name: "REST API Integration",
        image: "rest-api.svg",
        ownMastery: 60,
        aiAssisted: 40,
      },
      { name: "JSON", image: "json.svg", ownMastery: 80, aiAssisted: 20 },
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      {
        name: "Firebase",
        image: "firebase.png",
        ownMastery: 55,
        aiAssisted: 45,
      },
      { name: "MySQL", image: "mysql.png", ownMastery: 75, aiAssisted: 25 },
      { name: "JDBC", image: "jdbc.svg", ownMastery: 70, aiAssisted: 30 },
      { name: "Git", image: "git.svg", ownMastery: 75, aiAssisted: 25 },
      { name: "GitHub", image: "github.svg", ownMastery: 80, aiAssisted: 20 },
      { name: "VS Code", image: "vscode.svg", ownMastery: 85, aiAssisted: 15 },
      { name: "Eclipse", image: "eclipse.svg", ownMastery: 80, aiAssisted: 20 },
    ],
  },
  {
    category: "Core Subjects & Concepts",
    items: [
      {
        name: "Java Programming",
        image: "java.svg",
        ownMastery: 70,
        aiAssisted: 30,
      },
      { name: "DBMS (SQL)", image: "sql.svg", ownMastery: 75, aiAssisted: 25 },
      {
        name: "Data Structures & Algorithms",
        image: "dsa.svg",
        ownMastery: 65,
        aiAssisted: 35,
      },
      {
        name: "Computer Networks (Socket Communication)",
        image: "sockets.svg",
        ownMastery: 70,
        aiAssisted: 30,
      },
      {
        name: "Client-Server Architecture",
        image: "rest-api.svg",
        ownMastery: 70,
        aiAssisted: 30,
      },
      {
        name: "Debugging",
        image: "debugging.svg",
        ownMastery: 70,
        aiAssisted: 30,
      },
    ],
  },
] as const;

export const AI_DEVELOPMENT = {
  title: "AI Development & Prompt Engineering",
  subtitle: "6 Months of Hands-On AI Development",
  intro:
    "For the past 6 months, I have been using AI as part of my development workflow to design, prototype, build, debug, and improve applications.",
  summary:
    "My experience goes beyond writing prompts. I use structured prompting, scripting, AI-assisted coding, LLM integration, OpenCode agent customization and building, API integration, and iterative testing to turn ideas into working software.",
  capabilities: [
    "Prompt engineering and structured prompting",
    "AI-assisted application development",
    "Scripting and workflow automation",
    "OpenCode workflows, agent customization & building",
    "LLM & AI API integration (Gemini, Groq, ChatGPT, Claude)",
    "Rapid prototyping and feature development",
    "Debugging and code analysis with AI",
    "UI generation and iterative refinement",
    "Testing, edge-case validation, and iterative improvement",
  ],
  tools: ["ChatGPT", "Gemini", "Claude", "OpenCode", "Custom AI Coding Agents"],
  goal: "The goal is not simply to generate code with AI, but to understand the application, control the development process, verify the generated output, and integrate the result into a functional product.",
  workflow: [
    "Understand",
    "Plan",
    "Prompt",
    "Implement",
    "Test",
    "Debug",
    "Refine",
  ],
} as const;

export const TRAC_PROJECT = {
  title: "TRAC — Field Operations & Business Management Platform",
  subtitle: "Android Application • Jetpack Compose • Kotlin • Firebase",
  image: "/projects/trac-platform.svg",
  repoUrl: "https://github.com/Thiru-Selvam-06/aidhunt-trac-release",
  intro:
    "TRAC is a production-oriented Android application designed to manage field operations and business activities through a centralized mobile platform. I worked on the application as a software developer, contributing to its UI, feature implementation, debugging, testing, and iterative refinement while working with an existing Firebase-backed system.",
  androidUi: [
    "Built and refined interfaces using Jetpack Compose.",
    "Implemented responsive layouts for different screen sizes.",
    "Redesigned existing screens while preserving underlying business functionality.",
    "Improved cards, dashboards, reports, navigation, dialogs, timelines, charts, and data presentation.",
    "Implemented UI states for loading, empty, error, and populated data.",
  ],
  firebaseIntegration: [
    "Worked with the existing Firebase data structure as the application's source of truth.",
    "Connected UI components to live application data.",
    "Worked with collections containing customers, tractors, work entries, collections, expenses, and operational records.",
    "Preserved existing data relationships and application behaviour while modifying the interface.",
  ],
  businessFeatures: [
    "Customer management",
    "Tractor and vehicle records",
    "Job and field-entry tracking",
    "Collection management",
    "Customer credit/due tracking",
    "Balance sheets",
    "Expense reporting",
    "Diesel expense tracking",
    "Collection history",
    "Business overview dashboards",
    "Role-based application workflows",
    "Operational reports",
  ],
  uiEngineeringAreas: [
    "Customer Credit/Due",
    "Balance Sheet",
    "Business Overview",
    "Expense Reports",
    "Diesel Expense Details",
    "Collection History",
    "Dashboard cards and data visualizations",
  ],
  uiEngineeringNote:
    "Improved the visual hierarchy and usability while keeping existing navigation, business rules, Firebase structure, error handling, and application behaviour intact.",
  aiAssisted: [
    "Understanding unfamiliar codebases",
    "Breaking large features into implementation steps",
    "Generating and refining UI components",
    "Debugging implementation issues",
    "Reviewing potential edge cases",
    "Creating development scripts & improving repetitive workflows",
    "Analysing errors and proposing fixes",
    "Iteratively refining UI based on screenshots and actual device testing",
  ],
  aiValidationNote:
    "I did not treat generated code as automatically correct. Changes were reviewed, tested, and validated against the existing application's behaviour.",
  result:
    "TRAC gave me practical experience working on a real application with an existing codebase, live backend, business logic, UI requirements, device testing, and production-oriented constraints rather than developing an isolated demo from scratch.",
} as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: RxGithubLogo,
    link: PROFILE.github,
  },
  {
    name: "LinkedIn",
    icon: RxLinkedinLogo,
    link: PROFILE.linkedin,
  },
  {
    name: "Email",
    icon: FaEnvelope,
    link: `mailto:${PROFILE.email}`,
  },
] as const;

export const EXPERIENCE = [
  {
    role: "Developer Intern (Software Developer Intern)",
    company: "Ara Property Street Pvt Ltd",
    location: "Guindy, Chennai, India",
    period: "Dec 20, 2025 – Jan 20, 2026",
    certificateTitle:
      "Internship Completion Certificate — Ara Property Street Pvt Ltd",
    certificateImage: "/certificates/ara-internship-certificate.svg",
    highlights: [
      "Built and modified production web pages using HTML, CSS and JavaScript, improving UI structure and responsiveness based on user feedback.",
      "Worked within a cross-functional team following structured development workflows, task reviews and reporting.",
      "Debugged front-end issues and gained exposure to version control and Agile-style collaboration.",
    ],
  },
] as const;

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    cgpa: "CGPA: 8.54",
    period: "Sep 2025 – Present",
    institute: "SRM Easwari Engineering College, Chennai",
    university: "Anna University",
    details: "Full-time • Expected Completion: 2027",
  },
  {
    degree: "B.Sc. Computer Science",
    cgpa: "CGPA: 8.20",
    period: "Aug 2022 – May 2025",
    institute: "Vel Tech Ranga Sanku Arts College, Chennai",
    university: "University of Madras",
    details: "Full-time • Year of Passing: 2025",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "NPTEL Online Certification – Programming in Java (Elite)",
    issuer: "Indian Institute of Technology (IIT) Kharagpur",
    period: "Jan–Apr 2026",
    badge: "Elite • 72% Score",
    rollNo: "NPTEL26CS36S1250309171",
    breakdown: "Assignments: 25/25 • Proctored Exam: 46.5/75 • 4 Credits",
    details: "Consolidated Score: 72% • 12-week verified course",
    certificateImage: "/certificates/nptel-java-certificate.svg",
  },
] as const;

export const ACHIEVEMENTS = [
  {
    title: "First Prize — Intercollegiate Debugging",
    detail:
      "Secured First Prize in both Java and Python debugging competitions at intercollegiate technical fests.",
    tag: "1st Prize • Java & Python",
    link: "https://lnkd.in/p/eaPd9ehJ",
  },
  {
    title: "Overall Championship Team Wins",
    detail:
      "Contributed to overall championship wins for the college team at TECHNORA 25 and BITSYNC 3.0.",
    tag: "TECHNORA 25 • BITSYNC 3.0",
    link: null,
  },
] as const;

export const PROJECTS = [
  {
    title: "Client-Server Multiplayer Game",
    period: "May 2025 – Sep 2025",
    stack: ["Java", "Socket Programming", "JavaFX", "MySQL"],
    description:
      "Built a Core Java client-server game using sockets to exchange messages between the server and multiple clients, with an OOP-based server managing shared game state and a JavaFX UI backed by a persistent MySQL leaderboard.",
    highlights: [
      "Built a Core Java client-server game using sockets to exchange messages between the server and multiple clients.",
      "Designed the server to manage shared game state and connected clients, applying object-oriented programming principles.",
      "Developed the JavaFX interface and integrated a MySQL-backed leaderboard for persistent score tracking.",
    ],
    image: "/projects/multiplayer-game.svg",
    link: PROFILE.github,
    linkLabel: "View GitHub Profile",
  },
  {
    title: "FIRE Prompts – AI Prompt Optimizer Extension",
    period: "Jan 2026 – Feb 2026",
    stack: ["JavaScript", "HTML", "CSS", "Gemini API", "Groq API"],
    description:
      "Built a browser extension that transforms vague prompts into structured prompts using Gemini and Groq APIs, achieving 60% higher response-quality scores in side-by-side tests alongside browser local-storage prompt history.",
    highlights: [
      "Built a browser extension that transforms vague prompts into structured prompts using Gemini and Groq APIs. In side-by-side tests of identical vague prompts, extension-optimized prompts scored 60% higher on the team’s response-quality assessment.",
      "Implemented prompt history using browser local storage for reuse.",
    ],
    image: "/projects/fire-prompts.svg",
    link: "https://github.com/Thiru-Selvam-06/Prompt-Optimizer",
    linkLabel: "View Repository",
  },
] as const;

export const FOOTER_DATA = [
  {
    title: "Profiles",
    data: [
      {
        name: "GitHub",
        icon: RxGithubLogo,
        link: PROFILE.github,
      },
      {
        name: "LinkedIn",
        icon: RxLinkedinLogo,
        link: PROFILE.linkedin,
      },
      {
        name: "Freelancing",
        icon: FaBriefcase,
        link: "/freelancing",
      },
    ],
  },
  {
    title: "Contact",
    data: [
      {
        name: PROFILE.email,
        icon: FaEnvelope,
        link: `mailto:${PROFILE.email}`,
      },
      {
        name: PROFILE.phone,
        icon: FaPhone,
        link: `tel:${PROFILE.phone}`,
      },
      {
        name: PROFILE.location,
        icon: FaMapMarkerAlt,
        link: "/#about-me",
      },
    ],
  },
  {
    title: "Sections",
    data: [
      {
        name: "About Me",
        icon: null,
        link: "/#about-me",
      },
      {
        name: "Skills",
        icon: null,
        link: "/#skills",
      },
      {
        name: "AI & Agents",
        icon: null,
        link: "/#ai-development",
      },
      {
        name: "Projects",
        icon: null,
        link: "/#projects",
      },
      {
        name: "Experience",
        icon: null,
        link: "/#experience",
      },
      {
        name: "Education",
        icon: null,
        link: "/#education",
      },
      {
        name: "Resume",
        icon: null,
        link: "/resume?download=1",
      },
    ],
  },
] as const;

export const NAV_LINKS = [
  {
    title: "About",
    link: "/#about-me",
  },
  {
    title: "Skills",
    link: "/#skills",
  },
  {
    title: "AI & Agents",
    link: "/#ai-development",
  },
  {
    title: "Projects",
    link: "/#projects",
  },
  {
    title: "Experience",
    link: "/#experience",
  },
  {
    title: "Education",
    link: "/#education",
  },
] as const;

export const LINKS = {
  githubProfile: PROFILE.github,
};
