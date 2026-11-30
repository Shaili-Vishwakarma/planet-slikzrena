/**
 * techGalaxyData.js: Comprehensive, verified data source for the Section 05 Technology Galaxy.
 * SOURCED STRICTLY FROM PORTOFOLIO_DATA.md — Zero invented experience, years, percentages, or fake metrics.
 */

export const TECH_GALAXY_DATA = {
  python: {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    badgeText: 'CORE AI & ML',
    accentColor: '#38bdf8',
    iconKey: 'python',
    shortDescription:
      'High-level, versatile programming language renowned for its expansive scientific computing ecosystem, rapid algorithmic prototyping, and asynchronous web capabilities.',
    howIUseIt:
      'I use Python as my primary architectural language for artificial intelligence pipelines, multi-agent simulation runtimes, and sub-100ms model inference microservices.',
    practicalApplications: [
      'Orchestrating stateful, multi-agent AI systems with cyclic decision graphs in LangGraph.',
      'Training and validating 1D-CNN deep neural network architectures for EEG biosignal classification.',
      'Building asynchronous REST microservices with FastAPI and Flask for real-time model inference.',
      'Conducting clinical biomarker transparency analysis using SHAP and Grad-CAM explainability overlays.',
    ],
    relatedProjects: [
      { name: 'GuardianTwin', role: 'Multi-Agent Simulation', url: 'https://github.com/Shaili-Vishwakarma/GuardianTwin' },
      { name: 'NeuroGuard AI', role: '1D-CNN Neurological Classifier', url: 'https://github.com/yadav-arjun/neuroguard-ai' },
    ],
    relatedTechnologies: ['FastAPI', 'TensorFlow', 'LangGraph', 'Docker', 'MongoDB'],
  },

  react: {
    id: 'react',
    name: 'React',
    category: 'Frontend Development',
    badgeText: 'COMPONENT ARCHITECTURE',
    accentColor: '#00f0ff',
    iconKey: 'react',
    shortDescription:
      'Declarative, component-driven JavaScript library designed by Meta for creating responsive, highly scalable single-page web applications with virtual DOM reconciliation.',
    howIUseIt:
      'I use React as the core client-side foundation across production client portals, interactive 3D control dashboards, and scroll-driven cinematic web experiences.',
    practicalApplications: [
      'Architecting modular component systems with custom React hooks and performance-tuned state management.',
      'Embedding interactive Three.js WebGL scenes and procedural planetary shaders into responsive layouts.',
      'Implementing scroll-driven choreography and spring physics using GSAP ScrollTrigger and Framer Motion.',
      'Developing responsive client platforms communicating with secure Vercel Serverless backends.',
    ],
    relatedProjects: [
      { name: 'Classic Enterprises', role: 'Production Client Platform', url: 'https://classic-enterprises.vercel.app' },
      { name: 'GuardianTwin', role: '3D Simulation Dashboard', url: 'https://github.com/Shaili-Vishwakarma/GuardianTwin' },
      { name: 'Planet Slikzrena', role: 'Interactive 3D Portfolio', url: '#home' },
    ],
    relatedTechnologies: ['TypeScript', 'Next.js 16', 'Three.js', 'Node.js', 'Tailwind CSS'],
  },

  node: {
    id: 'node',
    name: 'Node.js',
    category: 'Backend Development',
    badgeText: 'SERVER RUNTIME',
    accentColor: '#22c55e',
    iconKey: 'node',
    shortDescription:
      'Asynchronous, event-driven JavaScript runtime built on Chrome’s V8 engine, optimized for non-blocking I/O operations and scalable network applications.',
    howIUseIt:
      'I use Node.js to power full-stack REST APIs, serverless cloud functions with instant cold starts, and bi-directional real-time communication channels.',
    practicalApplications: [
      'Developing modular RESTful API endpoints and middleware pipelines using Express.js.',
      'Powering serverless backend APIs on Vercel with strict input validation and IP rate limiting.',
      'Handling low-latency real-time WebSocket communication channels with Socket.io.',
      'Integrating automated transactional email dispatch via Nodemailer SMTP and secure HMAC payment checks.',
    ],
    relatedProjects: [
      { name: 'Classic Enterprises', role: 'Serverless Enquiry API', url: 'https://classic-enterprises.vercel.app' },
      { name: 'Raaही', role: 'Full Stack PWA Backend', url: 'https://github.com/Shaili-Vishwakarma/raahi-' },
    ],
    relatedTechnologies: ['Express.js', 'MongoDB', 'TypeScript', 'Docker', 'Socket.io'],
  },

  java: {
    id: 'java',
    name: 'Java (17+)',
    category: 'Programming Languages',
    badgeText: 'ENTERPRISE SYSTEMS',
    accentColor: '#f97316',
    iconKey: 'java',
    shortDescription:
      'Class-based, object-oriented language known for JVM memory management, strong type safety, concurrency primitives, and mission-critical enterprise platforms.',
    howIUseIt:
      'I use modern Java (17+) with Spring Boot to architect enterprise forensic warranty investigation systems and robust REST microservices.',
    practicalApplications: [
      'Building enterprise REST backends with Spring Boot, Spring Security, and JPA/Hibernate mappings.',
      'Enforcing append-only audit trail state machines with mandatory justification logs and HTTP status standards.',
      'Integrating Tess4J OCR and Apache PDFBox for automated document text and serial number ingestion.',
      'Developing forensic fraud rule heuristics calculating composite risk scores across historical claims.',
    ],
    relatedProjects: [
      { name: 'Claimora', role: 'Enterprise Forensic Platform', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
    ],
    relatedTechnologies: ['Spring Boot', 'PostgreSQL', 'Docker', 'TypeScript', 'Angular'],
  },

  angular: {
    id: 'angular',
    name: 'Angular',
    category: 'Frontend Development',
    badgeText: 'ENTERPRISE SPA',
    accentColor: '#ef4444',
    iconKey: 'angular',
    shortDescription:
      'Comprehensive, opinionated TypeScript web framework featuring built-in dependency injection, reactive forms, and modular enterprise architecture.',
    howIUseIt:
      'I use Angular to build structured enterprise investigation interfaces that manage complex multi-tier workflows, fraud evidence graphs, and audit histories.',
    practicalApplications: [
      'Constructing strictly-typed reactive form hierarchies with multi-step claim triage workflows.',
      'Rendering visual evidence graphs linking flagged claims to cross-invoice duplicate records.',
      'Configuring modular routing with route guards, HTTP interceptors, and RxJS asynchronous streams.',
      'Consuming Spring Boot microservice payloads with full TypeScript contract validation.',
    ],
    relatedProjects: [
      { name: 'Claimora', role: 'Forensic UI & Evidence Visualizer', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
    ],
    relatedTechnologies: ['TypeScript', 'Java (17+)', 'Spring Boot', 'PostgreSQL'],
  },

  docker: {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps & Containers',
    badgeText: 'CONTAINERIZATION',
    accentColor: '#38bdf8',
    iconKey: 'docker',
    shortDescription:
      'Standardized software containerization platform that packages application code alongside all OS libraries, runtime dependencies, and system configurations.',
    howIUseIt:
      'I use Docker to isolate multi-service dependencies, containerize backends, and ensure consistent local development and production deployments.',
    practicalApplications: [
      'Authoring multi-stage Dockerfiles to minimize container image sizes across Node.js, Python, and Java services.',
      'Isolating multi-agent runtimes, database instances, and microservice dependencies.',
      'Standardizing local development environments to eliminate configuration drift.',
      'Packaging reproducible build containers for seamless cloud and staging rollouts.',
    ],
    relatedProjects: [
      { name: 'Claimora', role: 'Containerized Microservices', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
      { name: 'GuardianTwin', role: 'Isolated Multi-Agent Runtime', url: 'https://github.com/Shaili-Vishwakarma/GuardianTwin' },
      { name: 'Raaही', role: 'Containerized PWA Environment', url: 'https://github.com/Shaili-Vishwakarma/raahi-' },
    ],
    relatedTechnologies: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Git & GitHub'],
  },

  tensorflow: {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'AI / Machine Learning',
    badgeText: 'DEEP LEARNING',
    accentColor: '#f97316',
    iconKey: 'tensorflow',
    shortDescription:
      'End-to-end open-source machine learning framework developed by Google for designing, training, and deploying deep artificial neural network architectures.',
    howIUseIt:
      'I use TensorFlow to architect and train custom 1D convolutional neural networks for time-series biosignal classification and industrial NLP models.',
    practicalApplications: [
      'Designing custom 1D-CNN neural network architectures achieving 99.85% accuracy on raw EEG waveforms.',
      'Applying callback training loops with early stopping, dropout regularization, and adaptive optimizers.',
      'Exporting serialized models optimized for sub-100ms CPU inference on live streaming APIs.',
      'Interfacing with Grad-CAM and SHAP attribution models to produce clinical class activation heatmaps.',
    ],
    relatedProjects: [
      { name: 'NeuroGuard AI', role: '1D-CNN Biosignal Classifier', url: 'https://github.com/yadav-arjun/neuroguard-ai' },
    ],
    relatedTechnologies: ['Python', 'Google Gemini AI', 'PostgreSQL', 'Docker'],
  },

  mongodb: {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Databases',
    badgeText: 'DOCUMENT NOSQL',
    accentColor: '#22c55e',
    iconKey: 'mongodb',
    shortDescription:
      'Document-based NoSQL database engine storing JSON-like BSON documents, delivering flexible schema modeling, high write throughput, and dynamic scalability.',
    howIUseIt:
      'I use MongoDB for applications with dynamic schemas, real-time agent state storage, session logs, and location-indexed geospatial records.',
    practicalApplications: [
      'Storing evolving multi-agent telemetry and hazard incident trees in GuardianTwin simulation runs.',
      'Utilizing 2dsphere indexing for geospatial geolocation searches across regional stays in Raaही.',
      'Writing multi-stage aggregation pipelines for data filtering, grouped lookups, and reporting.',
      'Integrating with Mongoose ODM for schema validation, pre-save hooks, and population queries.',
    ],
    relatedProjects: [
      { name: 'GuardianTwin', role: 'Real-Time Telemetry Storage', url: 'https://github.com/Shaili-Vishwakarma/GuardianTwin' },
      { name: 'Raaही', role: 'Geospatial Discovery Store', url: 'https://github.com/Shaili-Vishwakarma/raahi-' },
    ],
    relatedTechnologies: ['Node.js', 'Python', 'Express.js', 'Docker', 'React'],
  },

  github: {
    id: 'github',
    name: 'Git & GitHub',
    category: 'DevOps & Tools',
    badgeText: 'VERSION CONTROL',
    accentColor: '#facc15',
    iconKey: 'github',
    shortDescription:
      'Distributed version control system and collaborative cloud code platform for tracking code evolution, managing branches, and automating CI/CD workflows.',
    howIUseIt:
      'I use Git and GitHub to structure clean development histories with atomic Conventional Commits, maintain branch isolation, and automate deployments.',
    practicalApplications: [
      'Structuring granular, conventional Git commits reflecting verified engineering milestones.',
      'Managing feature branches, pull requests, code reviews, and resolving upstream merge conflicts.',
      'Configuring automated deployment webhooks and preview pipelines on Vercel.',
      'Documenting comprehensive architectural specifications and open-source project repositories.',
    ],
    relatedProjects: [
      { name: 'Planet Slikzrena', role: 'Git Commit History & Architecture', url: '#home' },
      { name: 'Lakshya', role: 'PixxelHack Webathon Top 11 Finalist', url: 'https://github.com/Vidhi-web/Lakshya-pixelhack' },
      { name: 'Claimora', role: 'Enterprise Repository', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
    ],
    relatedTechnologies: ['Docker', 'Vite', 'Node.js', 'TypeScript'],
  },

  typescript: {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Programming Languages',
    badgeText: 'TYPE SAFETY',
    accentColor: '#38bdf8',
    iconKey: 'typescript',
    shortDescription:
      'Strongly-typed superset of JavaScript developed by Microsoft that adds static type definitions, compile-time error detection, and rich IDE tooling.',
    howIUseIt:
      'I use TypeScript across React, Next.js, and Angular platforms to enforce strict contracts, eliminate runtime errors, and streamline large-scale refactoring.',
    practicalApplications: [
      'Defining centralized domain data models and API request/response contracts across client platforms.',
      'Eliminating runtime null reference and type coercion bugs before production deployment.',
      'Typing complex generic functions, custom React hooks, and reactive Angular event emitters.',
      'Refactoring enterprise codebases safely with immediate compiler feedback and autocompletion.',
    ],
    relatedProjects: [
      { name: 'Lakshya', role: 'Next.js 16 Full-Stack Types', url: 'https://github.com/Vidhi-web/Lakshya-pixelhack' },
      { name: 'Claimora', role: 'Angular Enterprise Contracts', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
      { name: 'Planet Slikzrena', role: 'Component Props & Configs', url: '#home' },
    ],
    relatedTechnologies: ['React', 'Next.js 16', 'Angular', 'Node.js', 'PostgreSQL'],
  },

  next: {
    id: 'next',
    name: 'Next.js 16',
    category: 'Frontend Development',
    badgeText: 'FULL STACK REACT',
    accentColor: '#ffffff',
    iconKey: 'next',
    shortDescription:
      'Full-stack production React framework featuring App Router architecture, Server Components, hybrid rendering (SSR/SSG), and integrated serverless endpoints.',
    howIUseIt:
      'I use Next.js 16 to architect high-performance, SEO-optimized web applications with seamless serverless database integrations and AI workflows.',
    practicalApplications: [
      'Architecting Lakshya (PixxelHack Top 11) using Next.js 16 App Router and dynamic route handlers.',
      'Leveraging React Server Components to minimize client bundle weight and maximize initial load speeds.',
      'Writing serverless API routes interfacing securely with Google Gemini and Supabase PostgreSQL.',
      'Building interactive, gamified learning island maps with Recharts and TipTap integrations.',
    ],
    relatedProjects: [
      { name: 'Lakshya', role: 'PixxelHack Webathon Rank 11 Nationwide', url: 'https://lakshya-pixelhack-nu.vercel.app/' },
    ],
    relatedTechnologies: ['React', 'TypeScript', 'Google Gemini AI', 'Supabase', 'Tailwind CSS'],
  },

  postgres: {
    id: 'postgres',
    name: 'PostgreSQL',
    category: 'Databases',
    badgeText: 'RELATIONAL ACID',
    accentColor: '#38bdf8',
    iconKey: 'postgres',
    shortDescription:
      'Advanced open-source object-relational database system renowned for ACID reliability, data integrity, complex queries, and JSONB document support.',
    howIUseIt:
      'I use PostgreSQL to manage relational data models where strict transactional consistency, forensic audit trails, and complex indexing are paramount.',
    practicalApplications: [
      'Designing normalized relational schemas with foreign keys, composite constraints, and B-tree indexes.',
      'Enforcing immutable append-only tables for forensic claim audit logs in Claimora.',
      'Writing optimized SQL queries and join operations utilizing query execution plans.',
      'Leveraging Supabase-managed PostgreSQL with Row Level Security (RLS) for Lakshya.',
    ],
    relatedProjects: [
      { name: 'Claimora', role: 'Forensic Audit Database', url: 'https://github.com/Shaili-Vishwakarma/Claimora' },
      { name: 'Lakshya', role: 'Supabase PostgreSQL Cloud Store', url: 'https://lakshya-pixelhack-nu.vercel.app/' },
    ],
    relatedTechnologies: ['Java (17+)', 'Spring Boot', 'Next.js 16', 'TypeScript', 'Docker'],
  },

  gemini: {
    id: 'gemini',
    name: 'Google Gemini AI',
    category: 'AI / Machine Learning',
    badgeText: 'MULTIMODAL LLM',
    accentColor: '#a855f7',
    iconKey: 'gemini',
    shortDescription:
      'Google’s state-of-the-art multimodal artificial intelligence model family, engineered for deep contextual reasoning, code generation, and structured task execution.',
    howIUseIt:
      'I use Google Gemini AI to build contextual study companions, dynamic roadmap generators, and automated structured reasoning workflows.',
    practicalApplications: [
      'Engineering the Saathi AI study companion in Lakshya, grounded in user streaks and pending tasks.',
      'Generating adaptive, 5-6 phase learning milestone roadmaps dynamically from student career goals.',
      'Designing prompt templates with structured JSON outputs and temperature controls.',
      'Creating adaptive timetable schedules balancing daily focus tasks against student burnout limits.',
    ],
    relatedProjects: [
      { name: 'Lakshya', role: 'AI Learning Engine & Saathi Companion', url: 'https://lakshya-pixelhack-nu.vercel.app/' },
    ],
    relatedTechnologies: ['Next.js 16', 'TypeScript', 'Python', 'TensorFlow', 'PostgreSQL'],
  },
};
