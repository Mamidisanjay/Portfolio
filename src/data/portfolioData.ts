import { assetPath } from "@/lib/assetPath";

export interface SkillDomain {
  id: string;
  index: string;
  name: string;
  summary: string;
  focusTag: string;
  skills: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  shortSubtitle: string;
  category: "ai" | "fullstack" | "data";
  categoryLabel: "AI / ML" | "Full Stack" | "Data Engineering";
  statusLabel: string;
  technologies: string[];
  description: string;
  features: string[];
  architectureHighlights: ProjectHighlight[];
  metrics?: ProjectMetric[];
  aiFirstWorkflow?: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  realScreenshot?: {
    src: string;
    caption: string;
  };
  supportsSimulator?: boolean;
  previewType:
    | "diffusion-forgery"
    | "fruit-quality"
    | "platter"
    | "one-stop-cinema"
    | "goodcabs"
    | "atlikon";
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortDegree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  status: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  category: string;
  code?: string;
  featured?: boolean;
  accent?: "sap" | "oracle" | "mongodb" | "mern";
  badgeImage?: string;
  badgeAlt?: string;
  scope: string;
  skills: string[];
  url: string;
  linkLabel: string;
}

export interface ResumeTrack {
  id: "fullstack" | "aiml" | "data";
  badge: string;
  role: string;
  nameLabel: string;
  subtitle: string;
  file: string;
  downloadName: string;
}

export const portfolioData = {
  personal: {
    name: "Jaya Naga Sanjay Mamidi",
    displayName: "Sanjay",
    firstName: "Sanjay",
    lastName: "Mamidi",
    monogram: "SM",
    availability: "Open to Software, AI/ML & Data Roles",
    designationLine:
      "Software Developer · Java Full Stack · MERN Stack · AI/ML & Data Engineering",
    identities: [
      "Software Developer",
      "Java Full Stack Developer",
      "MERN Stack Developer",
      "AI/ML Enthusiast",
      "Data Engineering Enthusiast",
    ],
    aboutCardBio:
      "I'm Sanjay, a Computer Science graduate from VIT-AP University with a passion for building software. I enjoy solving problems and turning ideas into practical applications. My interests include AI/ML, full-stack development and data engineering. I like exploring new technologies and taking on challenging projects. Always curious, learning and building something new.",
    beyondBio:
      "Focused on writing readable, well-tested software, strengthening fundamentals in system design and algorithms, and turning complex technical ideas into dependable real-world systems.",
    vibeStates: [
      { label: "Building", value: "Full-Stack & Lakehouse Systems" },
      { label: "Exploring", value: "Explainable AI & Computer Vision" },
      { label: "Focus", value: "Java, MERN & Databricks" },
    ],
    marqueeItems: [
      "JAVA & SPRING BOOT",
      "MERN STACK",
      "COMPUTER VISION & XAI",
      "DATABRICKS LAKEHOUSE",
      "PYSPARK & DELTA LAKE",
      "REST APIS & SYSTEM DESIGN",
    ],
    location: "Andhra Pradesh, India",
    contact: {
      email: "mjnsanjay@gmail.com",
      phone: "+91 7013427268",
      phoneRaw: "+917013427268",
      github: "https://github.com/Mamidisanjay",
      linkedin: "https://www.linkedin.com/in/jaya-naga-sanjay-mamidi/",
      resumePdf: assetPath("/resumes/sanjay-fullstack-resume.pdf"),
    },
  },

  homeSkills: [
    { id: "java", label: "Java" },
    { id: "python", label: "Python" },
    { id: "react", label: "React.js" },
    { id: "spring", label: "Spring Boot" },
    { id: "ml", label: "AI / ML" },
    { id: "databricks", label: "Databricks" },
    { id: "sql", label: "SQL" },
    { id: "docker", label: "Docker" },
    { id: "node", label: "Node.js" },
  ] as const,

  skillDomains: [
    {
      id: "programming",
      index: "01",
      name: "Programming",
      focusTag: "Core Languages",
      summary:
        "Strong foundation in object-oriented, scripting, and query languages across backend, web, AI, and data workflows.",
      skills: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
    },
    {
      id: "frontend",
      index: "02",
      name: "Frontend",
      focusTag: "Responsive Web Interfaces",
      summary:
        "Modern component-driven UI engineering with React, TypeScript, Tailwind CSS, and Vite.",
      skills: ["React", "HTML", "CSS", "Tailwind CSS", "Bootstrap", "Vite", "JSP"],
    },
    {
      id: "backend",
      index: "03",
      name: "Backend",
      focusTag: "APIs & Security",
      summary:
        "RESTful service design, Spring Security with JWT/RBAC, JPA/Hibernate persistence, and Node.js/Express backends.",
      skills: [
        "Java Spring Boot",
        "Spring Security",
        "Spring Data JPA",
        "Hibernate",
        "Node.js",
        "Express.js",
        "REST APIs",
        "Maven",
      ],
    },
    {
      id: "ai-ml",
      index: "04",
      name: "AI / ML",
      focusTag: "Vision & Explainability",
      summary:
        "Deep learning, synthetic forgery detection, CNN architectures, Grad-CAM explainability, and computer vision pipelines.",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "PyTorch",
        "TensorFlow",
        "CNN",
        "CLIP",
        "Grad-CAM",
        "Explainable AI",
        "OpenCV",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Hugging Face Transformers",
      ],
    },
    {
      id: "data-engineering",
      index: "05",
      name: "Data Engineering",
      focusTag: "Medallion Lakehouse",
      summary:
        "Scalable ingestion, CDC processing, and governance with Databricks, PySpark, Delta Lake, Auto Loader, and Unity Catalog.",
      skills: [
        "Databricks",
        "PySpark",
        "Apache Spark",
        "Spark SQL",
        "Delta Lake",
        "Databricks LakeFlow",
        "Auto Loader",
        "Auto CDC",
        "Medallion Architecture",
        "SCD Type 1",
        "Amazon S3",
        "Unity Catalog",
      ],
    },
    {
      id: "databases-tools",
      index: "06",
      name: "Databases & Tools",
      focusTag: "Persistence & Workflow",
      summary:
        "Relational, document, caching, and search stores paired with containerized tooling and collaborative Git workflows.",
      skills: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "Elasticsearch",
        "Git",
        "GitHub",
        "Docker",
        "Postman",
        "VS Code",
        "Eclipse",
        "Google Colab",
        "Kaggle",
      ],
    },
  ] satisfies SkillDomain[],

  engineeringConcepts: [
    "OOP",
    "DSA",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "System Design",
    "Caching",
    "API Design",
    "Authentication",
    "Authorization",
    "Concurrency",
  ],

  projects: [
    {
      id: "diffusion-aware-forgery-detection",
      index: "01",
      title: "Diffusion-Aware Forgery Detection",
      shortTitle: "Diffusion-Aware Forgery Detection",
      subtitle: "GAN & Diffusion Synthetic Image Forensics Framework",
      shortSubtitle: "Spatial + Frequency Deep Learning",
      category: "ai",
      categoryLabel: "AI / ML",
      statusLabel: "~30K Images",
      technologies: [
        "Python",
        "PyTorch",
        "CLIP ViT-L/14",
        "DWT",
        "Deep Learning",
        "Computer Vision",
        "Flask",
      ],
      description:
        "Deep learning-based image forgery detection system identifying synthetic images generated by GANs and diffusion models by extending FatFormer with Diffusion-Aware Attention (DAA), Texture-Sensitive Processing (TSP), and DWT spatial-frequency analysis across ~30,000 images with a Flask inference interface.",
      features: [
        "Extended FatFormer with Diffusion-Aware Attention (DAA)",
        "Implemented Texture-Sensitive Processing (TSP)",
        "Combined spatial & frequency-domain analysis via DWT",
        "Evaluated across approximately 30,000 images",
        "Integrated a Flask-based inference interface",
      ],
      metrics: [
        { label: "GAN", value: "91.46%", sublabel: "Fake Acc · 92.30% AP" },
        { label: "Diffusion", value: "86.12%", sublabel: "Fake Acc · 90.85% AP" },
        { label: "Mixed", value: "89.15%", sublabel: "Fake Acc · 91.80% AP" },
      ],
      architectureHighlights: [
        {
          label: "Diffusion-Aware Attention (DAA)",
          detail:
            "Extends FatFormer with specialized attention layers targeting subtle diffusion synthesis artifacts alongside GAN fingerprints.",
        },
        {
          label: "Texture-Sensitive Processing (TSP)",
          detail:
            "Refines CLIP ViT-L/14 feature extraction to emphasize fine micro-texture inconsistencies common in generated images.",
        },
        {
          label: "DWT Frequency Fusion",
          detail:
            "Decomposes images via Discrete Wavelet Transform to expose high-frequency generative traces invisible in pure RGB space.",
        },
      ],
      githubUrl:
        "https://github.com/Mamidisanjay/diffusion-aware-forgery-detection",
      image: assetPath("/images/diffusion-forgery.jpg"),
      previewType: "diffusion-forgery",
    },
    {
      id: "explainable-ai-fruit-quality",
      index: "02",
      title: "Explainable AI for Fruit Quality Decisions",
      shortTitle: "Explainable AI Fruit Quality",
      subtitle: "Lightweight CNN with Grad-CAM Visual Explanations",
      shortSubtitle: "95.6% Val Accuracy · 12 Classes",
      category: "ai",
      categoryLabel: "AI / ML",
      statusLabel: "95.6% Val Acc",
      technologies: [
        "Python",
        "TensorFlow",
        "CNN",
        "Grad-CAM",
        "OpenCV",
        "NumPy",
        "Node.js",
        "Vite",
      ],
      description:
        "Explainable fruit-quality classification application pairing a lightweight 7.2M-parameter CNN with Grad-CAM heatmap overlays so predictions across 12 quality classes are visually interpretable.",
      features: [
        "Lightweight 7.2M-parameter custom CNN architecture",
        "Classification across 12 fruit-quality classes",
        "95.6% validation accuracy",
        "Custom HybridPooling2D layer design",
        "Grad-CAM visual explanation heatmaps",
        "Web-based inference interface",
      ],
      metrics: [
        { label: "Val Accuracy", value: "95.6%", sublabel: "12 quality classes" },
        { label: "Model Size", value: "7.2M", sublabel: "Lightweight params" },
        { label: "Explainability", value: "Grad-CAM", sublabel: "Heatmap overlays" },
      ],
      architectureHighlights: [
        {
          label: "HybridPooling2D Layer",
          detail:
            "Custom pooling strategy preserving both dominant defect activations and fine-grained surface context.",
        },
        {
          label: "Grad-CAM Attribution",
          detail:
            "Generates visual attention heatmaps overlaid on input images so users see exactly which region drives each prediction.",
        },
        {
          label: "Web Inference Pipeline",
          detail:
            "Connects TensorFlow/OpenCV preprocessing with a responsive Node.js + Vite interface for real-time inspection.",
        },
      ],
      githubUrl:
        "https://github.com/Mamidisanjay/Explainable-AI-for-Fruit-quality-decision",
      image: assetPath("/images/fruit-quality-xai.jpg"),
      previewType: "fruit-quality",
    },
    {
      id: "platter-ordering-platform",
      index: "03",
      title: "Platter – Food Ordering & Delivery Platform",
      shortTitle: "Platter",
      subtitle: "Full-Stack Platform Built with an AI-First Engineering Workflow",
      shortSubtitle: "Java Spring Boot · React · AI-First Process",
      category: "fullstack",
      categoryLabel: "Full Stack",
      statusLabel: "AI-First Workflow",
      technologies: [
        "Java 21",
        "Spring Boot",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Elasticsearch",
        "Spring Security",
        "JWT",
        "Razorpay",
        "Google Maps APIs",
        "Flyway",
        "Docker Compose",
        "Bucket4j",
      ],
      description:
        "Modern restaurant discovery and food-ordering platform built with Java 21, Spring Boot, React, PostgreSQL, Redis, and Elasticsearch — developed using an AI-first, specification-driven engineering workflow (note: Platter itself is a full-stack food-ordering app, not an AI-powered ordering product).",
      features: [
        "Restaurant discovery, cuisine filters, search & favorites",
        "Cart, checkout, order tracking & admin dashboard",
        "JWT auth, RBAC & Spring Security hardening",
        "Razorpay checkout with HMAC-SHA256 & webhook validation",
        "Google Maps APIs (Geocoding & Routes integration)",
        "PostgreSQL + Flyway migrations & Elasticsearch search",
        "Redis caching & distributed inventory locking",
        "Bucket4j rate limiting, idempotency, Swagger & Actuator",
      ],
      aiFirstWorkflow: [
        "Requirement Analysis",
        "Specification",
        "Task Decomposition",
        "Context Engineering",
        "AI Coding Agents",
        "Iterative Refinement",
        "Code Verification",
        "Integration & Testing",
      ],
      architectureHighlights: [
        {
          label: "AI-First Spec-Driven Methodology",
          detail:
            "Every backend service and frontend flow followed requirement analysis, explicit specs, decomposed tasks, context engineering, agentic implementation, iterative refinement, verification, and integration testing.",
        },
        {
          label: "Payments & Location Verification",
          detail:
            "Integrates Razorpay payment verification (HMAC-SHA256 signatures & webhook validation) plus Google Maps Geocoding & Routes APIs.",
        },
        {
          label: "Production Backend Resilience",
          detail:
            "Combines Redis distributed inventory locking, Bucket4j rate limiting, idempotent order APIs, Flyway migrations, Elasticsearch indexing, OpenAPI docs, and Actuator monitoring.",
        },
      ],
      githubUrl: "https://github.com/Mamidisanjay/Platter",
      image: assetPath("/images/platter.jpg"),
      previewType: "platter",
    },
    {
      id: "one-stop-cinema",
      index: "04",
      title: "One Stop Cinema – Casting Platform",
      shortTitle: "One Stop Cinema",
      subtitle: "Real-Time Talent & Agent Casting Marketplace",
      shortSubtitle: "Live Demo · MERN · Socket.IO · AWS",
      category: "fullstack",
      categoryLabel: "Full Stack",
      statusLabel: "Live Demo",
      technologies: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AWS S3",
        "CloudFront",
        "AWS EC2",
        "Socket.IO",
        "JWT",
      ],
      description:
        "Full-stack casting platform connecting talent and agents with job postings, resume uploads, role-based access control, real-time Socket.IO messaging, and AWS S3/CloudFront/EC2 deployment.",
      features: [
        "Dedicated talent & agent role workflows",
        "Casting / job postings & resume uploads",
        "JWT authentication & role-based access control",
        "Email verification & password reset flows",
        "Real-time communication via Socket.IO",
        "AWS S3 media storage & CloudFront CDN delivery",
        "Deployed on AWS EC2",
      ],
      architectureHighlights: [
        {
          label: "Real-Time Socket.IO Messaging",
          detail:
            "Bi-directional channels let agents and talent communicate instantaneously across active casting workflows.",
        },
        {
          label: "AWS Media & Deployment Stack",
          detail:
            "Uploads resumes and media to Amazon S3, serves assets via CloudFront CDN, and runs application services on EC2.",
        },
        {
          label: "Auth & Account Lifecycle",
          detail:
            "Implements JWT sessions, RBAC route guards, email verification, and secure password reset tokens.",
        },
      ],
      githubUrl: "https://github.com/Mamidisanjay/OneStopCinema",
      liveUrl: "https://castlink.onestopcinema.com/",
      image: assetPath("/images/one-stop-cinema.jpg"),
      supportsSimulator: true,
      previewType: "one-stop-cinema",
    },
    {
      id: "transportation-analytics-goodcabs",
      index: "05",
      title: "Transportation Analytics Data Platform (The GoodCabs)",
      shortTitle: "The GoodCabs Lakehouse",
      subtitle: "End-to-End Medallion Lakehouse for 356K+ Ride Transactions",
      shortSubtitle: "Databricks · PySpark · Delta Lake",
      category: "data",
      categoryLabel: "Data Engineering",
      statusLabel: "356K+ Rows",
      technologies: [
        "Databricks",
        "PySpark",
        "Spark SQL",
        "Databricks LakeFlow",
        "Delta Lake",
        "Amazon S3",
        "Unity Catalog",
      ],
      description:
        "End-to-end transportation analytics data platform implementing Bronze, Silver, and Gold Medallion Architecture to process 356K+ ride-hailing transactions with Auto Loader, Auto CDC, SCD Type 1, declarative expectations, and Unity Catalog RBAC.",
      features: [
        "Processed 356K+ ride-hailing transactions",
        "Bronze, Silver & Gold Medallion Architecture",
        "Incremental ingestion using Auto Loader (cloudFiles)",
        "LakeFlow Auto CDC & SCD Type 1 processing",
        "Declarative data quality expectations",
        "Unity Catalog role-based access control",
      ],
      metrics: [
        { label: "Processed", value: "356K+", sublabel: "Ride transactions" },
        { label: "Architecture", value: "3-Layer", sublabel: "Bronze · Silver · Gold" },
        { label: "Governance", value: "Unity", sublabel: "RBAC access control" },
      ],
      architectureHighlights: [
        {
          label: "Bronze → Silver → Gold Flow",
          detail:
            "Raw S3 files land incrementally via Auto Loader (cloudFiles), are cleansed with declarative expectations in Silver, and modeled into analytics tables in Gold.",
        },
        {
          label: "LakeFlow Auto CDC & SCD Type 1",
          detail:
            "Applies automated change-data-capture merges to maintain current entity state cleanly without duplicate records.",
        },
        {
          label: "Unity Catalog Governance",
          detail:
            "Enforces centralized schema cataloging, lineage visibility, and fine-grained RBAC across lakehouse assets.",
        },
      ],
      githubUrl: "https://github.com/Mamidisanjay/The-GoodCabs",
      image: assetPath("/images/transportation-lakehouse.jpg"),
      realScreenshot: {
        src: assetPath("/images/real/goodcabs-dash.png"),
        caption: "Actual GoodCabs Databricks Analytics Dashboard",
      },
      previewType: "goodcabs",
    },
    {
      id: "atlikon-sports-bar-lakehouse",
      index: "06",
      title: "Atlikon – Sports Bar Data Engineering & Lakehouse Platform",
      shortTitle: "Atlikon Lakehouse",
      subtitle: "Multi-Source Medallion Lakehouse with BI & Databricks Genie",
      shortSubtitle: "Databricks · Spark · Amazon S3",
      category: "data",
      categoryLabel: "Data Engineering",
      statusLabel: "Lakehouse · BI",
      technologies: [
        "Databricks",
        "Apache Spark",
        "PySpark",
        "Spark SQL",
        "Amazon S3",
        "Delta Lake",
      ],
      description:
        "Multi-source sports bar data engineering lakehouse built on Databricks, Apache Spark, Amazon S3, and Delta Lake with Bronze/Silver/Gold layers, scheduled nightly pipeline runs, BI reporting, and Databricks Genie natural-language exploration.",
      features: [
        "Multi-source Bronze, Silver & Gold lakehouse layers",
        "Delta Lake & PySpark transformation pipelines",
        "Amazon S3 raw & curated storage layout",
        "Scheduled nightly pipeline execution",
        "BI dashboards & Databricks Genie analytics integration",
      ],
      architectureHighlights: [
        {
          label: "Multi-Source Ingestion",
          detail:
            "Unifies distinct operational datasets from Amazon S3 into a consistent Bronze layer with reproducible Spark SQL transformations.",
        },
        {
          label: "Scheduled Nightly Orchestration",
          detail:
            "Automates end-to-end Bronze → Silver → Gold refreshes on a scheduled nightly cadence for up-to-date reporting.",
        },
        {
          label: "BI & Databricks Genie",
          detail:
            "Exposes curated Gold tables for interactive BI dashboards and conversational SQL exploration via Databricks Genie.",
        },
      ],
      githubUrl:
        "https://github.com/Mamidisanjay/Atlikon-Sports-Bar-Data-Engineering-Lakehouse-Platform",
      image: assetPath("/images/atlikon-lakehouse.jpg"),
      realScreenshot: {
        src: assetPath("/images/real/atlikon-run.png"),
        caption: "Actual Atlikon Databricks Pipeline Run",
      },
      previewType: "atlikon",
    },
  ] satisfies ProjectItem[],

  leadershipActivities: [
    {
      id: "kalki-pr",
      role: "PR Team Member",
      organization: "KALKI Personality Development Club",
      period: "2023 – 2024",
      summary:
        "Supported outreach and publicity initiatives for campus events, contributing to a 20% increase in participation during SANGRAMA-2024.",
      highlights: ["20% participation increase during SANGRAMA-2024"],
      tags: ["Public Relations", "Event Outreach", "Team Collaboration"],
    },
    {
      id: "csi-monitor",
      role: "Monitor",
      organization: "Computer Society of India (CSI) Chapter",
      period: "2022 – 2023",
      summary:
        "Organized coding competitions and hands-on HTML, CSS, and JavaScript workshops for 50+ student participants.",
      highlights: [
        "Coding competitions & web workshops for 50+ participants",
      ],
      tags: ["HTML / CSS / JS", "Workshops", "Student Leadership"],
    },
  ] satisfies LeadershipItem[],

  education: [
    {
      id: "vit-ap",
      degree: "Bachelor of Technology — Computer Science and Engineering",
      shortDegree: "B.Tech",
      specialization: "Computer Science & Engineering",
      institution: "VIT-AP University",
      location: "Andhra Pradesh, India",
      period: "2022 – 2026",
      scoreLabel: "CGPA",
      scoreValue: "8.59/10",
      status: "Completed",
      description:
        "Undergraduate computer science curriculum covering algorithms, DBMS, operating systems, computer networks, full-stack development, AI/ML, and data engineering.",
    },
    {
      id: "bhashyam",
      degree: "Higher Secondary Certificate",
      shortDegree: "HSC",
      institution: "Bhashyam Junior College, Guntur",
      location: "Guntur, Andhra Pradesh",
      period: "2020 – 2022",
      scoreLabel: "Percentage",
      scoreValue: "93.6%",
      status: "Completed",
      description:
        "Pre-university higher secondary education completed with strong academic performance.",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      id: "sap-bcbdc",
      index: "01",
      title: "SAP Certified – SAP Business Data Cloud",
      issuer: "SAP",
      category: "Featured Cloud Data Certification",
      code: "C_BCBDC",
      featured: true,
      accent: "sap",
      badgeImage: assetPath("/images/badges/sap-bcbdc.png"),
      badgeAlt: "Official SAP Certified – SAP Business Data Cloud badge",
      scope:
        "Official SAP certification (C_BCBDC) validating expertise in SAP Business Data Cloud architecture, data integration, governance, and analytics.",
      skills: [
        "SAP Business Data Cloud",
        "Data Integration",
        "Data Governance",
        "Cloud Analytics",
      ],
      url: "https://www.credly.com/badges/7bf701e0-9c27-4733-b43e-53f7f8ab45a7",
      linkLabel: "View Credential",
    },
    {
      id: "oracle-genai",
      index: "02",
      title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle",
      category: "Generative AI & Cloud Certification",
      code: "1Z0-1127-25",
      accent: "oracle",
      badgeImage: assetPath("/images/badges/oracle-logo.svg"),
      badgeAlt: "Official Oracle logo",
      scope:
        "Oracle Cloud Infrastructure 2025 Generative AI Professional certification covering LLMs, prompt engineering, RAG workflows, fine-tuning, and OCI AI deployment.",
      skills: [
        "OCI Generative AI",
        "LLMs",
        "RAG Pipelines",
        "Prompt Engineering",
        "Fine-Tuning",
      ],
      url: "https://drive.google.com/drive/folders/1o4HIXq0GiuOkI7BbXj7UKv78M4ETf5_n",
      linkLabel: "View Certificate",
    },
    {
      id: "mongodb-dba",
      index: "03",
      title: "MongoDB Associate Database Administrator",
      issuer: "MongoDB",
      category: "Database Administration Certification",
      accent: "mongodb",
      badgeImage: assetPath("/images/badges/mongodb-dba.png"),
      badgeAlt: "Official MongoDB Associate Database Administrator badge",
      scope:
        "Official MongoDB Credly badge validating practical database administration, security, replication, indexing, and operational monitoring.",
      skills: ["MongoDB", "Database Admin", "Indexing", "Replication", "Security"],
      url: "https://www.credly.com/badges/3b928f6a-f5d6-43c3-903f-93e3cf551ca1",
      linkLabel: "View Credential",
    },
    {
      id: "mern-smartinternz",
      index: "04",
      title: "Full Stack Web Developer – MERN Stack",
      issuer: "SmartInternz",
      category: "Full-Stack Web Certification",
      accent: "mern",
      badgeImage: assetPath("/images/badges/smartinternz.png"),
      badgeAlt: "SmartInternz logo",
      scope:
        "Verified SmartInternz credential covering end-to-end web application development across MongoDB, Express.js, React, and Node.js.",
      skills: ["MongoDB", "Express.js", "React", "Node.js", "REST APIs"],
      url: "https://skillwallet.smartinternz.com/internships/mongo_db/74249bfb363306265299ac4ec44d3cb6",
      linkLabel: "View Credential",
    },
  ] satisfies CertificationItem[],

  resumes: [
    {
      id: "fullstack",
      badge: "FULL STACK",
      role: "Full-Stack / Software Engineer",
      nameLabel: "Jaya Naga Sanjay Mamidi",
      subtitle: "Java 21 · Spring Boot · React · Node.js · PostgreSQL · Redis · Elasticsearch",
      file: assetPath("/resumes/sanjay-fullstack-resume.pdf"),
      downloadName: "Jaya_Naga_Sanjay_Mamidi_FullStack_Resume.pdf",
    },
    {
      id: "aiml",
      badge: "AI / ML",
      role: "AI / ML Engineer",
      nameLabel: "Jaya Naga Sanjay Mamidi",
      subtitle: "PyTorch · TensorFlow · CLIP ViT-L/14 · CNN · Grad-CAM · DWT · Flask",
      file: assetPath("/resumes/sanjay-aiml-resume.pdf"),
      downloadName: "Jaya_Naga_Sanjay_Mamidi_AIML_Resume.pdf",
    },
    {
      id: "data",
      badge: "DATA ENG",
      role: "Data Engineer",
      nameLabel: "Jaya Naga Sanjay Mamidi",
      subtitle: "Databricks · PySpark · Spark SQL · Delta Lake · LakeFlow · Unity Catalog",
      file: assetPath("/resumes/sanjay-data-engineering-resume.pdf"),
      downloadName: "Jaya_Naga_Sanjay_Mamidi_Data_Engineering_Resume.pdf",
    },
  ] satisfies ResumeTrack[],
};
