import { Skill, Project } from "./types";

export const developerInfo = {
  name: "Jay Rajapure",
  title: "Full Stack Developer",
  location: "Pune, India",
  email: "jayrajapure758@gmail.com",
  github: "https://github.com/jayrajapure",
  linkedin: "https://linkedin.com/in/jayrajapure",
  bio: "Highly competent Full Stack Developer specializing in crafting robust enterprise backends with Java & Spring Boot, and creating highly responsive, interactive frontends using React. Dedicated to clean architecture, database optimization, and fluid user experiences.",
  stats: [
    { label: "Core Expertise", value: "Java & React" },
    { label: "Built Projects", value: "QuickByte & WorkBuddy" },
    { label: "Database Fluent", value: "MySQL Pro" },
    { label: "API Standards", value: "RESTful" }
  ]
};

export const skillsData: Skill[] = [
  // Backend
  { name: "Java SE/EE", category: "backend", level: 90, icon: "Coffee" },
  { name: "Spring Boot", category: "backend", level: 92, icon: "Cpu" },
  { name: "Spring Security / JWT", category: "backend", level: 85, icon: "Shield" },
  { name: "RESTful Web Services", category: "backend", level: 92, icon: "ArrowLeftRight" },
  { name: "Hibernate / JPA", category: "backend", level: 88, icon: "HardDrive" },
  
  // Frontend
  { name: "React.js", category: "frontend", level: 88, icon: "Layers" },
  { name: "TypeScript", category: "frontend", level: 80, icon: "FileCode" },
  { name: "Tailwind CSS", category: "frontend", level: 95, icon: "Sparkles" },
  { name: "HTML5 & CSS3", category: "frontend", level: 90, icon: "CodeXml" },
  { name: "JavaScript (ES6+)", category: "frontend", level: 88, icon: "Laptop" },

  // Databases
  { name: "MySQL", category: "database", level: 88, icon: "Database" },
  { name: "Relational DB Design", category: "database", level: 85, icon: "GitFork" },
  { name: "Query Optimization", category: "database", level: 82, icon: "TrendingUp" },

  // Tools
  { name: "Git & GitHub", category: "tools", level: 88, icon: "GitBranch" },
  { name: "Maven", category: "tools", level: 85, icon: "Settings" },
  { name: "Postman", category: "tools", level: 90, icon: "Send" },
  { name: "Agile / Scrum", category: "tools", level: 80, icon: "Users" }
];

export const projectsData: Project[] = [
  {
    id: "quickbyte",
    title: "QuickByte",
    shortDesc: "A complete Full-Stack Food Ordering & Ordering Management Service built on top of React, Spring Boot, and MySQL.",
    longDesc: "QuickByte is a performance-optimized food ordering application designed to provide a frictionless UX for diners and real-time operations dashboard for dining managers. Under the hood, it features strict object-relational mapping, transactional integrity for order submissions, and modular React state management for fluid real-time responses.",
    techStack: ["Java", "Spring Boot", "React.js", "MySQL", "Tailwind CSS", "Spring Data JPA", "Spring Security"],
    features: [
      "Modular Food Menu Catalog with category-wise filtering and fast indexing searches.",
      "Live Front-end Cart Orchestration supporting secure quantity edits, checkout validations, and persistent item caching.",
      "Fully simulated Checkout flow capturing delivery parameters and completing with clean transaction notifications.",
      "Custom Spring Boot REST APIs handling user records, menu items, dynamic order updates, and status management.",
      "Structured MySQL schema containing optimized indexes on items and accounts, with full foreign-key constraints."
    ],
    role: "Full Stack Architect & Developer",
    architecture: "Three-tier architecture: (1) Single Page Application frontend containing responsive design blocks; (2) Spring Boot MVC service layer for core order dispatch loops; (3) MySQL instance with fully normalized tables and transactions.",
    mockupType: "quickbyte"
  },
  {
    id: "workbuddy",
    title: "WorkBuddy",
    shortDesc: "A collaborative Kanban boards & team workspace orchestrator engineered with Spring Security & Spring Boot JPA.",
    longDesc: "WorkBuddy is an intuitive digital workspace and workflow visualizer enabling groups to plan tasks, customize columns, and build iterative workflow stages. Backed by solid spring-based service classes and a clean normalized MySQL database config, it allows organizing tasks across teams with ironclad security.",
    techStack: ["Java", "Spring Boot", "React.js", "MySQL", "Tailwind CSS", "Spring Security", "JWT", "motion/react"],
    features: [
      "Interactive Agile Kanban board providing seamless drag-and-drop, priority flags, and dynamic column state updates.",
      "Multi-Workspace Separation, enabling a single account to manage separate personal streams and collaborative team pipelines.",
      "Detailed Task Inspector featuring subtask completion criteria, assignees, deadlines, and markdown-friendly note logs.",
      "Ironclad Security System protecting individual routes and boards using JWT and customized spring credentials.",
      "Cascading MySQL DB setup linking Tasks, Columns, Workspaces, and Users with efficient transaction isolations."
    ],
    role: "Core Developer & DB Engineer",
    architecture: "Spring RESTful controllers integrated with JPA-Hibernate repositories, interfacing with a reactive state-driven React client styled with modern container transitions.",
    mockupType: "workbuddy"
  }
];
