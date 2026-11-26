export interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: "Production .NET & Angular" | "Cloud & Serverless" | "AI / ML & Python" | "Frontend & Web Apps";
  companyOrType: "MyTechin Technologies (Production)" | "Cloud Architecture" | "AI & Machine Learning" | "Web Application";
  badge: "Production SaaS" | "Enterprise IAM" | "Deep Learning & NLP" | "AWS Serverless" | "Web Application";
  description: string;
  detailedOverview: string;
  technologies: string[];
  keyFeatures: string[];
  metricsOrHighlights: string[];
  image?: string;
  githubUrl?: string;
  demoUrl?: string;
  isEnterprise: boolean;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: {
    name: string;
    level: string;
    iconName: string;
    verified: boolean;
  }[];
}

export interface ExperienceItem {
  company: string;
  designation: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  workMode: string;
  summary: string;
  responsibilities: string[];
  techStack: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  issueDate: string;
  certificateId?: string;
  conductedBy?: string;
  category: "Security" | "Database" | "Cybersecurity" | "Frontend";
  pdfUrl?: string;
  verified: boolean;
  skillsCovered: string[];
  description: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: "Shaik Mohammed Aavez",
    shortName: "Aavez Shaik",
    role: "Full Stack Software Engineer",
    tagline: "ASP.NET Core • Angular • SQL Server",
    experienceYears: "1 Year",
    currentCompany: "MyTechin Technologies, Hyderabad",
    availability: "Immediately Available (0 Days Notice)",
    jobType: "Full-Time / Permanent",
    phone: "+91 7207349327",
    primaryEmail: "mohammedaavezs@gmail.com",
    workEmail: "aavez@mytechin.com",
    location: "Hyderabad, India",
    preferredLocation: "Hyderabad, Bangalore, Pune, Chennai, Across India & Remote",
    education: {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering",
      institution: "Dr. K.V. Subba Reddy Institute of Technology, JNTUA",
      period: "2021 – 2025",
      gpa: "7.0 / 10",
      location: "Kurnool / Hyderabad, India",
    },
    linkedin: "https://www.linkedin.com/in/shaik-mohammed-aavez",
    github: "https://github.com/Shaik-Mohammed-Aavez",
    githubUsername: "Shaik-Mohammed-Aavez",
    resumePdfUrl: "/resume/Shaik_Mohammed_Aavez_Resume.pdf",
    heroSupportingText:
      "Full Stack Software Engineer with 1 year of professional experience building and maintaining production web applications on the .NET stack. Delivered live enterprise products using ASP.NET Core, .NET 8, C#, Angular 19, and SQL Server.",
    aboutBio:
      "Full Stack Software Engineer with 1 year of professional experience building and maintaining production web applications on the .NET stack. Delivered two live products at MyTechin Technologies: a GST billing and inventory platform (BILLIT) and an enterprise authentication system (CyberKhan), using ASP.NET Core, .NET 8, C#, Angular 19, and SQL Server. Strong in REST API design, JWT authentication, role-based access control (RBAC), Entity Framework Core, and Clean Architecture with SOLID principles. Comfortable owning features end-to-end, from database schema to responsive UI, within Agile sprints.",
  },

  metrics: [
    { label: "Commercial Experience", value: "1 Year", sub: "MyTechin Technologies" },
    { label: "Business Clients", value: "10+", sub: "Production Users" },
    { label: "Manual Effort Cut", value: "~60%", sub: "BILLIT Billing Engine" },
    { label: "AI Model Precision", value: "98.2%", sub: "LSTM NLP Classifier" },
  ],

  skillCategories: [
    {
      title: "Backend Development",
      description: "Enterprise server architecture, high-throughput REST APIs, and business logic.",
      skills: [
        { name: "C#", level: "Primary Language", iconName: "Code2", verified: true },
        { name: "ASP.NET Core Web API / MVC", level: "Enterprise Framework", iconName: "Server", verified: true },
        { name: ".NET 8", level: "Modern .NET Stack", iconName: "Cpu", verified: true },
        { name: "Entity Framework Core", level: "ORM & Migrations", iconName: "Database", verified: true },
        { name: "ASP.NET Identity", level: "Identity & Membership", iconName: "ShieldCheck", verified: true },
        { name: "REST APIs", level: "25+ Endpoints Documented", iconName: "Network", verified: true },
        { name: "Node.js", level: "Server Runtime", iconName: "Terminal", verified: true },
      ],
    },
    {
      title: "Frontend Engineering",
      description: "Reactive component-driven user interfaces, state management, and modern CSS.",
      skills: [
        { name: "Angular 19", level: "Standalone & Reactive UI", iconName: "Layers", verified: true },
        { name: "TypeScript", level: "Strict Typed Systems", iconName: "FileCode", verified: true },
        { name: "JavaScript (ES6+)", level: "Core Web Language", iconName: "Sparkles", verified: true },
        { name: "HTML5 & CSS3", level: "Semantic Markup & Styling", iconName: "Layout", verified: true },
        { name: "Bootstrap & Tailwind CSS", level: "Responsive Frameworks", iconName: "Palette", verified: true },
        { name: "Responsive UI", level: "Cross-Device Perfection", iconName: "Smartphone", verified: true },
      ],
    },
    {
      title: "Databases & Storage",
      description: "Relational database modeling, complex query execution, triggers, and NoSQL.",
      skills: [
        { name: "SQL Server", level: "Stored Procedures, Triggers, Indexing", iconName: "Database", verified: true },
        { name: "SQL Joins & Indexing", level: "Certified by Cuvette / IIT Alumni", iconName: "Binary", verified: true },
        { name: "EF Core Migrations", level: "Schema Versioning", iconName: "GitBranch", verified: true },
        { name: "MongoDB", level: "Document Storage", iconName: "HardDrive", verified: true },
        { name: "Amazon DynamoDB", level: "NoSQL Cloud Database", iconName: "Server", verified: true },
      ],
    },
    {
      title: "Security & Access Control",
      description: "Token-based authentication, Zero Trust principles, and defense-in-depth.",
      skills: [
        { name: "JWT (Access & Refresh Tokens)", level: "Token Rotation Flow", iconName: "Key", verified: true },
        { name: "RBAC (Role-Based Access)", level: "3-Tier Permission Hierarchy", iconName: "ShieldCheck", verified: true },
        { name: "Zero Trust Architecture (ZTCA)", level: "Certified Associate (Zscaler)", iconName: "ShieldCheck", verified: true },
        { name: "bcrypt", level: "Cryptographic Password Hashing", iconName: "Key", verified: true },
        { name: "AWS IAM", level: "Least-Privilege Security", iconName: "Lock", verified: true },
      ],
    },
    {
      title: "Cloud, DevOps & AI/ML",
      description: "Serverless cloud infrastructure, automated pipelines, and machine learning models.",
      skills: [
        { name: "AWS Lambda & API Gateway", level: "Serverless REST Architectures", iconName: "Cloud", verified: true },
        { name: "Amazon S3", level: "Cloud Object Storage", iconName: "HardDrive", verified: true },
        { name: "Python", level: "AI / Data Science & Scripting", iconName: "Code2", verified: true },
        { name: "Scikit-learn & NLTK", level: "Machine Learning & NLP", iconName: "Binary", verified: true },
        { name: "LSTM Deep Learning", level: "98.2% Precision Model", iconName: "Cpu", verified: true },
        { name: "CI / CD Pipelines", level: "Automated Deployment", iconName: "GitFork", verified: true },
      ],
    },
    {
      title: "Architecture & Developer Tools",
      description: "Industry standard patterns, Agile workflows, and debugging environments.",
      skills: [
        { name: "Clean Architecture", level: "Domain / Application / Infra", iconName: "Layers", verified: true },
        { name: "SOLID Principles", level: "Maintainable Object Design", iconName: "Sparkles", verified: true },
        { name: "Dependency Injection", level: "Loose Coupling", iconName: "Cpu", verified: true },
        { name: "Git & GitHub", level: "Version Control & PR Workflows", iconName: "Github", verified: true },
        { name: "Swagger / OpenAPI", level: "25+ REST Endpoints Documented", iconName: "FileSpreadsheet", verified: true },
        { name: "Postman & SSMS", level: "API & DB Management", iconName: "Send", verified: true },
        { name: "Visual Studio & VS Code", level: "Primary Development IDEs", iconName: "Monitor", verified: true },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      company: "MyTechin Technologies, Hyderabad",
      designation: "Full Stack Software Engineer",
      employmentType: "Full-Time",
      period: "Dec 2025 – Present",
      duration: "1 Year Commercial Experience",
      location: "Hyderabad, India",
      workMode: "On-site / Hybrid",
      summary:
        "Delivered two live production applications (BILLIT and CyberKhan) serving 10+ business clients across multiple user roles on the .NET stack, owning features end-to-end from database schema design to responsive Angular UI within Agile sprints.",
      responsibilities: [
        "Own the full development lifecycle of two production applications, BILLIT (GST billing & inventory platform) and CyberKhan (enterprise authentication system), serving 10+ business clients across multiple user roles.",
        "Architected BILLIT's core billing engine covering invoice generation, GST tax computation, POS, and inventory tracking, with a real-time analytics dashboard on ASP.NET Core, Angular 19, and SQL Server. Reduced manual billing effort by ~60% and cut invoice processing time from 15 minutes to under 3 minutes per entry.",
        "Engineered CyberKhan's authentication layer on ASP.NET Core Web API with a JWT access/refresh token flow, 3-tier role-based authorization, and bcrypt password hashing. No auth vulnerabilities reported since launch.",
        "Designed normalized SQL Server schemas with EF Core migrations and implemented policy-based middleware to protect API endpoints.",
        "Authored Swagger/OpenAPI documentation for 25+ REST endpoints, improving API clarity for frontend and client teams.",
        "Applied Clean Architecture, SOLID principles, and dependency injection across both codebases within Agile sprints, reducing bug turnaround time by ~40% compared to the previous codebase.",
      ],
      techStack: [
        "ASP.NET Core",
        ".NET 8",
        "C#",
        "Angular 19",
        "SQL Server",
        "Entity Framework Core",
        "JWT",
        "RBAC",
        "REST APIs",
        "Swagger/OpenAPI",
        "SSMS",
        "Git",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "billit",
      name: "BILLIT: Billing & Inventory Management Platform",
      subtitle: "Production Multi-Module SaaS for Retail & Wholesale Enterprises",
      category: "Production .NET & Angular",
      companyOrType: "MyTechin Technologies (Production)",
      badge: "Production SaaS",
      description:
        "Architected and deployed a multi-module SaaS billing and inventory platform covering GST calculation, point-of-sale (POS), invoice generation, customer management, inventory tracking, and real-time analytics.",
      detailedOverview:
        "Developed and maintained at MyTechin Technologies, BILLIT handles the complete retail transaction cycle. Architected on ASP.NET Core with Clean Architecture, Angular 19 reactive components, and SQL Server, serving 10+ business clients with zero downtime.",
      technologies: [
        "ASP.NET Core",
        ".NET 8",
        "Angular 19",
        "C#",
        "SQL Server",
        "Entity Framework Core",
        "REST APIs",
        "JWT Authentication",
        "RBAC",
        "Thermal ESC/POS Printing",
      ],
      keyFeatures: [
        "Automated GST Tax Computation & Compliance Invoicing",
        "Point of Sale (POS) Counter with Barcode Scanning Support",
        "Real-Time Stock & Batch Inventory Tracking with Low-Stock Triggers",
        "Customer & Supplier Account Ledger Reconciliation",
        "Executive Analytics Dashboard for Sales, Revenue & Margins",
        "Thermal Receipt Printer (ESC/POS) Integration Engine",
        "Role-Based Access Control for Cashiers, Store Managers, and SuperAdmins",
      ],
      metricsOrHighlights: [
        "Reduced manual billing effort by ~60% across client stores.",
        "Cut invoice processing time from 15 minutes to under 3 minutes per entry.",
        "Serving 10+ business clients across multiple operational user roles.",
      ],
      image: "/projects/billit-brand.jpg",
      isEnterprise: true,
    },
    {
      id: "cyberkhan",
      name: "CyberKhan: Enterprise Identity & Access Management",
      subtitle: "Production Centralized Authentication & 3-Tier Authorization Service",
      category: "Production .NET & Angular",
      companyOrType: "MyTechin Technologies (Production)",
      badge: "Enterprise IAM",
      description:
        "Delivered a centralized enterprise authentication platform with secure REST APIs, refresh-token rotation, 3-tier role-based authorization, and bcrypt password hashing for user management across client applications.",
      detailedOverview:
        "Engineered on ASP.NET Core Web API and SQL Server, CyberKhan acts as the unified security authority across client applications. Implemented defense-in-depth with short-lived JWT access tokens, secure HTTP-only refresh tokens, policy-based middleware, and cryptographic password hashing.",
      technologies: [
        "ASP.NET Core Web API",
        "C#",
        "SQL Server",
        "JWT (Access & Refresh Tokens)",
        "3-Tier RBAC",
        "bcrypt Hashing",
        "Swagger/OpenAPI",
        "Entity Framework Core",
      ],
      keyFeatures: [
        "JWT Access and Refresh Token Flow with Automatic Token Rotation",
        "3-Tier Role-Based Authorization Policy Middleware",
        "Cryptographic Password Hashing with bcrypt Salt Generation",
        "Centralized User & Organization Tenant Management",
        "Session Revocation & Suspicious Activity Throttling",
        "Comprehensive Swagger/OpenAPI Documentation for 25+ Endpoints",
      ],
      metricsOrHighlights: [
        "Zero authentication vulnerabilities reported since launch.",
        "Secures 25+ protected REST endpoints across client microservices.",
        "Clean Architecture separation enabling ~40% faster turnaround on feature updates.",
      ],
      isEnterprise: true,
    },
    {
      id: "sms-spam-detection",
      name: "SMS Spam Detection & NLP Machine Learning Pipeline",
      subtitle: "End-to-End NLP Classifier Benchmarking 5 Machine Learning Models",
      category: "AI / ML & Python",
      companyOrType: "AI & Machine Learning",
      badge: "Deep Learning & NLP",
      description:
        "Benchmarked 5 classifiers (Naive Bayes, Logistic Regression, SVM, Random Forest, LSTM) using an end-to-end NLP pipeline on 5,500+ messages. The LSTM model achieved 97% accuracy and 98.2% precision.",
      detailedOverview:
        "Engineered an end-to-end Natural Language Processing (NLP) pipeline in Python to identify spam and fraudulent SMS messages. Preprocessed raw textual data using NLTK (tokenization, lemmatization, stop-word removal), extracted feature representations using TF-IDF vectorization, and trained deep learning LSTM networks alongside traditional machine learning models.",
      technologies: [
        "Python",
        "LSTM (Deep Learning)",
        "Scikit-learn",
        "NLTK",
        "TF-IDF Vectorizer",
        "Pandas",
        "NumPy",
      ],
      keyFeatures: [
        "Text Preprocessing Pipeline (Tokenization, Lowercasing, Stop-word Stripping)",
        "TF-IDF Matrix Generation for Classical Classifiers",
        "Word Embeddings & Sequence Padding for Long Short-Term Memory (LSTM)",
        "Cross-Validation & Comparative Model Benchmarking across 5 Algorithms",
        "Confusion Matrix, ROC-AUC, Precision, and Recall Evaluation Metrics",
      ],
      metricsOrHighlights: [
        "Evaluated on a dataset of 5,500+ SMS messages.",
        "LSTM Deep Learning Model achieved 97% classification accuracy.",
        "Achieved 98.2% precision, minimizing false positive flagging of legitimate messages.",
      ],
      isEnterprise: false,
    },
    {
      id: "serverless-rest-api",
      name: "Serverless REST API Platform",
      subtitle: "High-Throughput Cloud Architecture on AWS Lambda & DynamoDB",
      category: "Cloud & Serverless",
      companyOrType: "Cloud Architecture",
      badge: "AWS Serverless",
      description:
        "Designed a fully serverless backend handling 1,000+ records with auto-scaling and zero server maintenance. Enforced least-privilege IAM roles and request throttling at 500 req/sec.",
      detailedOverview:
        "Constructed a high-concurrency cloud-native serverless REST API using AWS Lambda micro-functions and Amazon API Gateway. Data persistence is managed via Amazon DynamoDB for sub-millisecond query responses, with Amazon S3 for document storage and strictly scoped AWS IAM roles for least-privilege security.",
      technologies: [
        "AWS Lambda",
        "Amazon API Gateway",
        "Amazon DynamoDB",
        "Amazon S3",
        "AWS IAM",
        "CloudWatch",
        "Node.js / Python",
      ],
      keyFeatures: [
        "Event-Driven Serverless Compute with Automatic Zero-Maintenance Scaling",
        "Amazon API Gateway Route Mapping with Token-Based Authorization",
        "Amazon DynamoDB Partition Key Optimization for Low-Latency Lookups",
        "Rate Limiting & Request Throttling Enforced at 500 req/sec",
        "Strict Least-Privilege IAM Roles and Resource Policies",
        "Amazon CloudWatch Automated Logging, Traces & Error Alerts",
      ],
      metricsOrHighlights: [
        "Zero server maintenance overhead with true pay-per-request pricing.",
        "Handled 1,000+ persistent records with sub-millisecond latency.",
        "Throttling configured at 500 req/sec to prevent DDoS and noisy neighbor spikes.",
      ],
      isEnterprise: false,
    },
    {
      id: "personal-finance-tracker",
      name: "Personal Finance & Expense Tracker",
      subtitle: "Interactive Budget Management & Expense Analytics Application",
      category: "Frontend & Web Apps",
      companyOrType: "Web Application",
      badge: "Web Application",
      description:
        "Interactive personal expense management web application that enables users to record, categorize, and track income and expenditures with real-time financial summaries and persistent data storage.",
      detailedOverview:
        "Built with modern HTML5, CSS3, and JavaScript (ES6+). Provides users with an intuitive overview of their financial activities, budget allocations, dynamic category filtering, income/expense balancing, and local storage state persistence.",
      technologies: [
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "LocalStorage API",
        "DOM Manipulation",
        "Responsive Design",
      ],
      keyFeatures: [
        "Dynamic Expense & Income Entry with Date and Category Tagging",
        "Real-Time Net Balance, Total Inflow & Outflow Computation",
        "Category-Wise Breakdown & Financial Overview",
        "Edit, Delete, and Filter Transaction Records",
        "Browser LocalStorage Persistence across Sessions",
        "Mobile-Responsive Layout with Clean Financial Cards",
      ],
      metricsOrHighlights: [
        "Zero external library bloat; purely vanilla JS for instant 60fps interaction.",
        "Persistent client-side storage with zero round-trip latency.",
      ],
      isEnterprise: false,
    },
    {
      id: "todo-workflow-platform",
      name: "To-Do & Task Workflow Management System",
      subtitle: "Streamlined Productivity Platform with Priority & State Tracking",
      category: "Frontend & Web Apps",
      companyOrType: "Web Application",
      badge: "Web Application",
      description:
        "A high-efficiency task organization web app with dynamic task creation, status filtering, category grouping, and streamlined task lifecycle management.",
      detailedOverview:
        "Developed to provide a streamlined, responsive task organization workflow. Features real-time state transitions (Active, Completed, Overdue), priority queues, task search, and local state persistence.",
      technologies: [
        "JavaScript",
        "HTML5",
        "CSS3",
        "DOM API",
        "LocalStorage API",
      ],
      keyFeatures: [
        "Rapid Task Creation with Due Dates and Priority Levels",
        "Status Filters (All Tasks, Active, Completed)",
        "Instant Task State Toggling & Soft-Delete Recovery",
        "Streamlined Organization with Keyboard Shortcuts",
        "Persistent State Memory via LocalStorage",
      ],
      metricsOrHighlights: [
        "Fast response time with lightweight DOM updates.",
        "Clean, responsive interface tested across desktop and mobile screens.",
      ],
      isEnterprise: false,
    },
  ] as Project[],

  certifications: [
    {
      title: "Zero Trust Certified Associate (ZTCA)",
      issuer: "Zscaler",
      category: "Security",
      issueDate: "Apr 2024 – Jun 2024",
      verified: true,
      skillsCovered: [
        "Zero Trust Architecture (ZTA)",
        "Secure Web Gateways (SWG)",
        "Cloud Security & SASE",
        "Least-Privilege Network Access",
        "Firewall-as-a-Service & Cloud Proxy",
      ],
      description:
        "Accreditation from Zscaler certifying practical and theoretical proficiency in Zero Trust architecture, secure web gateways, cloud firewalls, and least-privilege enterprise access policies.",
    },
    {
      title: "SQL Joins Certification Course / SQL Micro Course",
      issuer: "Cuvette Tech Pvt. Ltd.",
      category: "Database",
      certificateId: "cx6trk0rom",
      conductedBy: "Top Alumni from IIT Kharagpur",
      issueDate: "September 17, 2025",
      pdfUrl: "/certificates/cuvette-sql-certificate.pdf",
      verified: true,
      skillsCovered: [
        "Inner Joins & Multi-Table Joins",
        "Left & Right Outer Joins",
        "Full Outer Joins & Cross Joins",
        "Self Joins & Query Performance Optimization",
        "Relational Data Aggregation & Subqueries",
      ],
      description:
        "Hands-on SQL certification course conducted by top IIT Kharagpur alumni covering relational database operations, complex joins, indexing strategies, and query performance optimization.",
    },
    {
      title: "Cybersecurity Virtual Internship",
      issuer: "Cybersecurity Industry Virtual Experience",
      category: "Cybersecurity",
      issueDate: "Jul 2024 – Oct 2024",
      verified: true,
      skillsCovered: [
        "Network Security & Threat Analysis",
        "Incident Response & Mitigation",
        "Phishing Attack Detection & Prevention",
        "Security Log Analysis & Forensics",
        "Security Best Practices & Hardening",
      ],
      description:
        "Gained hands-on experience in core cybersecurity concepts including network security, threat analysis, incident response, log investigation, and simulated real-world cyber attack mitigation.",
    },
    {
      title: "Frontend Development Internship",
      issuer: "Web Technology Internship",
      category: "Frontend",
      issueDate: "Dec 2024 – Jan 2025",
      verified: true,
      skillsCovered: [
        "Semantic HTML5 & Modern CSS3",
        "JavaScript (ES6+) Event Loops & DOM Workflows",
        "Responsive Web Design & Grid Systems",
        "Frontend State Handling & Component Workflows",
      ],
      description:
        "Comprehensive internship focusing on modern web development terms, UI design systems, responsive interfaces, project workflows, and component-based frontend construction.",
    },
  ] as CertificationItem[],
};
