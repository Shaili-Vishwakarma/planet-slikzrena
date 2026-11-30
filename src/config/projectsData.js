/**
 * Centralized Project Galaxy Data Source
 * Sourced directly from PORTOFOLIO_DATA.md single source of truth.
 */

export const PROJECTS_DATA = [
  {
    id: 'claimora',
    name: 'Claimora',
    subtitle: 'Fraud Detection',
    badge: '01 // ENTERPRISE SECURITY',
    category: 'Forensic Investigation · Enterprise Security',
    tagline: 'Forensic Warranty Claims Investigation & Fraud-Risk Analysis Platform',
    shortDescription: 'Enterprise-grade forensic investigation platform engineered to automate warranty fraud detection, accelerate claim triage, and enforce an immutable chain of custody.',
    fullDescription: 'Enterprise forensic investigation platform engineered to automate warranty fraud detection, accelerate claim triage, and enforce an immutable, append-only chain of custody with cryptographic SHA-256 digital fingerprinting, automated Tess4J/PDFBox OCR extraction, and a 6-heuristic fraud rules engine.',
    role: 'Lead Architect & Full Stack Developer',
    timeline: 'Oct 2026 – Present',
    status: 'Active Development',
    tags: ['Java 17', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker'],
    allTech: ['Java 17', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Apache PDFBox', 'Tess4J', 'Docker', 'REST API'],
    highlights: [
      'Digital Fingerprinting: Computes SHA-256 hashes upon document ingestion to detect cross-claim duplicate invoices and image tampering.',
      'Automated OCR Extraction: Integrates Tess4J & PDFBox to parse serial numbers, purchase dates, and line items into structured JSON payloads.',
      'Pluggable Fraud Rules Engine: Evaluates 6 forensic heuristics (Duplicate Invoice, Serial Reuse in 90 days, Date Conflict, Parts Mismatch) with 0–100 risk scoring.',
      'Append-Only Audit Trail: Strict state machine transitions (OPEN → UNDER_INVESTIGATION → RESOLVED) requiring mandatory justifications.',
      'Visual Evidence Graph: Interactive relational graph visually linking flagged fraud findings to cross-claim duplicate evidence.'
    ],
    github: 'https://github.com/Shaili-Vishwakarma/Claimora',
    liveDemo: null,
    metrics: [
      { label: 'Risk Heuristics', value: '06 Forensic Rules' },
      { label: 'Integrity', value: 'SHA-256 Hashes' },
      { label: 'Architecture', value: 'Append-Only Audit' }
    ],
    planetTheme: {
      color: '#38bdf8',
      emissive: '#0369a1',
      secondaryColor: '#0284c7',
      glowColor: '#7dd3fc',
      surfaceType: 'oceanic-ice',
      radius: 0.88,
      hasRing: false
    }
  },
  {
    id: 'lakshya',
    name: 'Lakshya',
    subtitle: 'Student OS',
    badge: '02 // AI & PRODUCTIVITY',
    category: 'AI & Productivity · PixxelHack Top 11 Finalist',
    tagline: 'AI Learning Roadmap & Execution Engine',
    shortDescription: 'Replaces static to-do lists with adaptive, gamified AI learning roadmaps and an intelligent study companion.',
    fullDescription: 'Built for the PixxelHack Webathon (TCET-ACM-SIGITE) and ranked 11th nationwide. Replaces static task lists with adaptive AI learning roadmaps (AI Island Roadmaps), context-aware Saathi AI companion powered by Google Gemini, burnout-prevention timetable scheduler, and Supabase deep-work telemetry.',
    role: 'Full Stack & AI Engineer',
    timeline: 'August 2026',
    status: 'Completed & Deployed',
    tags: ['Next.js 16', 'TypeScript', 'Google Gemini AI', 'Supabase', 'Tailwind CSS', 'Recharts'],
    allTech: ['Next.js 16', 'TypeScript', 'Google Gemini AI', 'Supabase', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'TipTap'],
    highlights: [
      'Ranked 11th Nationwide: Recognized out of hundreds of engineering teams in PixxelHack Webathon.',
      'AI Island Roadmap: Generates 5–6 sequential milestone phase islands customized to student exam goals (GATE, UPSC, DSA, Placements).',
      'Saathi AI Study Companion: Contextual mentor powered by Google Gemini grounded in user streaks and pending tasks.',
      'Adaptive Timetable Scheduler: Balances maximum 3 focus tasks per day aligned with circadian wake/sleep hours to prevent burnout.',
      'Productivity Analytics: Visual Dream Meter readiness index and Recharts completion graphs persisted in Supabase.'
    ],
    github: 'https://github.com/Vidhi-web/Lakshya-pixelhack',
    liveDemo: 'https://lakshya-pixelhack-nu.vercel.app/',
    metrics: [
      { label: 'National Standing', value: 'Rank 11 / PixxelHack' },
      { label: 'AI Engine', value: 'Google Gemini' },
      { label: 'Telemetry', value: 'Supabase Realtime' }
    ],
    planetTheme: {
      color: '#f97316',
      emissive: '#9a3412',
      secondaryColor: '#ea580c',
      glowColor: '#fdba74',
      surfaceType: 'desert-banded',
      radius: 0.92,
      hasRing: false
    }
  },
  {
    id: 'guardiantwin',
    name: 'GuardianTwin',
    subtitle: 'Digital Twin City',
    badge: '03 // FEATURED SIMULATION',
    category: 'Multi-Agent Simulation · 3D Infrastructure',
    tagline: 'AI-Powered Digital Twin & Emergency Multi-Agent System',
    shortDescription: 'A digital twin platform for city infrastructure monitoring and simulation.',
    fullDescription: 'Coordinates 5 autonomous AI agents over a real-time 3D building digital twin to forecast hazard propagation, monitor occupants, and dynamically calculate optimal evacuation paths using A* search across a 1,600-node graph.',
    role: 'Systems Developer',
    timeline: 'Jan 2026 – Mar 2026',
    status: 'Completed',
    tags: ['React', 'Node.js', 'Python', 'GIS', 'LangGraph', 'Three.js'],
    allTech: ['Python', 'FastAPI', 'React', 'LangGraph', 'LangChain', 'Three.js', 'MongoDB', 'OpenAI API', 'Docker'],
    highlights: [
      'LangGraph Multi-Agent Orchestration: Coordinates 5 specialized agents (FireSense, TrackSense, RoutePilot, SystemCtrl, CommRelay) on threat response.',
      '3D Dynamic Navigation: A* pathfinding over a 4-story, 1,600-node / 3,088-connection graph steering occupants around live hazard costs.',
      'Hazard Propagation Simulation: Cellular-automata model predicting smoke and fire spread dynamics with automated HVAC shutdown.',
      'Interactive 3D Dashboard: Three.js visualizer with natural language spatial querying capabilities for facility operators.'
    ],
    github: 'https://github.com/Shaili-Vishwakarma/GuardianTwin',
    liveDemo: null,
    metrics: [
      { label: 'Autonomous Agents', value: '05 LangGraph Nodes' },
      { label: 'Spatial Graph', value: '1,600 Nav Nodes' },
      { label: 'Visualization', value: 'Realtime Three.js' }
    ],
    planetTheme: {
      color: '#a855f7',
      emissive: '#581c87',
      secondaryColor: '#9333ea',
      glowColor: '#d8b4fe',
      surfaceType: 'cyber-city',
      radius: 1.15,
      hasRing: true,
      ringColor: '#c084fc'
    }
  },
  {
    id: 'neuroguard',
    name: 'NeuroGuard',
    subtitle: 'EEG Seizure Detection',
    badge: '04 // DEEP LEARNING & XAI',
    category: 'Deep Learning Model · Clinical Decision Support',
    tagline: '1D-CNN EEG Neurological Disorder Detection & Explainability',
    shortDescription: 'Deep learning platform classifying neurological disorders from raw 10-channel brainwaves with explainable AI.',
    fullDescription: 'Custom 1D-CNN architecture achieving 99.85% diagnostic accuracy across 2,132 clinical EEG samples with sub-100ms CPU edge inference. Features dual explainability (1D Grad-CAM heatmaps & Deep SHAP) and automated emergency dispatch via Twilio SMS and SMTP.',
    role: 'Independent ML Researcher',
    timeline: 'Oct 2025 – Dec 2025',
    status: 'Completed',
    tags: ['Python', 'Flask', 'TensorFlow', 'Keras', 'SHAP', 'Grad-CAM'],
    allTech: ['Python', 'Flask', 'TensorFlow', 'Keras', 'SHAP', 'Grad-CAM', 'Plotly.js', 'Twilio API', 'Scikit-learn', 'Gunicorn'],
    highlights: [
      '99.85% Diagnostic Accuracy: Custom 1D-CNN architecture benchmarked across 2,132 multi-channel EEG samples.',
      'Sub-100ms CPU Inference: Ultra-low latency execution (~50–100ms) enabling real-time edge monitoring without GPU hardware.',
      'Dual Explainability Layers: 1D Grad-CAM heatmaps and Deep SHAP attribution overlays to visualize clinical biomarker windows.',
      'Automated Telemetry Dispatch: Emergency Twilio SMS and Gmail SMTP alerts triggered automatically upon anomaly detection.'
    ],
    github: 'https://github.com/yadav-arjun/neuroguard-ai',
    liveDemo: null,
    metrics: [
      { label: 'Model Accuracy', value: '99.85% (2,132 EEG)' },
      { label: 'Latency', value: '<100ms CPU Inference' },
      { label: 'XAI Framework', value: 'Grad-CAM + SHAP' }
    ],
    planetTheme: {
      color: '#c084fc',
      emissive: '#4a0e4e',
      secondaryColor: '#a855f7',
      glowColor: '#e9d5ff',
      surfaceType: 'bio-neural',
      radius: 0.95,
      hasRing: false
    }
  },
  {
    id: 'dataknot',
    name: 'Dataknot',
    subtitle: 'Data Quality Platform',
    badge: '05 // DATA INFRASTRUCTURE',
    category: 'Active Metadata Graph · Collaborative Research',
    tagline: 'Active Metadata & Data Contract Graph',
    shortDescription: 'Active metadata graph continuously observing data lineage across pipelines to auto-generate data contracts.',
    fullDescription: 'Collaborative research building an active metadata graph that continuously observes real data lineage across databases, pipelines, dashboards, and AI models to auto-generate data contracts from query behavior and catch silent schema drift before downstream systems corrupt.',
    role: 'Co-Researcher & Systems Builder',
    timeline: 'Jan 2026 – Present',
    status: 'Research & Ideation',
    tags: ['Metadata Graph', 'Data Contracts', 'Python', 'Neo4j', 'PostgreSQL'],
    allTech: ['Metadata Graph', 'Data Contracts', 'Python', 'Neo4j', 'PostgreSQL', 'Data Lineage', 'Docker'],
    highlights: [
      'Continuous Lineage Mapping: Observes real data lineage across heterogeneous databases, pipelines, and ML models.',
      'Automated Data Contract Generation: Inferred automatically from live query behavior without manual specification overhead.',
      'Schema Drift Engine: Proactive divergence detection comparing live schemas against established contracts.',
      'Automated PR Creation: Formulates automated fix suggestions and pull requests when breaking schema changes occur.'
    ],
    github: 'https://github.com/Shaili-Vishwakarma',
    liveDemo: null,
    metrics: [
      { label: 'Lineage Scope', value: 'End-to-End Pipeline' },
      { label: 'Contract Engine', value: 'Auto-Inferred Schema' },
      { label: 'Prevention', value: 'Drift & Corruption Safe' }
    ],
    planetTheme: {
      color: '#2dd4bf',
      emissive: '#0f766e',
      secondaryColor: '#14b8a6',
      glowColor: '#99f6e4',
      surfaceType: 'crystalline-lattice',
      radius: 0.90,
      hasRing: false
    }
  }
];
