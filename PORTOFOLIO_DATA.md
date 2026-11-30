# Shaili Vishwakarma — Complete Portfolio Data Source

This file contains the consolidated, verified personal details, technical skills, projects, experience, hackathons, certifications, and educational records for **Shaili Vishwakarma**. Use this as the single source of truth when populating any new portfolio template, website, or resume.

---

## 1. Personal & Contact Information

| Field                              | Detail                                                                                                               |
| :--------------------------------- | :------------------------------------------------------------------------------------------------------------------- |
| **Full Name**                      | Shaili Vishwakarma                                                                                                   |
| **Current Headline / Role**        | 3rd-year IT Engineering Student · TCET Mumbai \| Full Stack Developer & AI/ML Explorer                               |
| **College / University**           | Thakur College of Engineering & Technology (TCET), Mumbai                                                            |
| **Email**                          | [shailivish7071@gmail.com](mailto:shailivish7071@gmail.com)                                                          |
| **GitHub**                         | [https://github.com/Shaili-Vishwakarma](https://github.com/Shaili-Vishwakarma)                                       |
| **LinkedIn**                       | [https://www.linkedin.com/in/shaili-vishwakarma-772b53323](https://www.linkedin.com/in/shaili-vishwakarma-772b53323) |
| **Twitter / X**                    | [https://x.com/shailivish7071](https://x.com/shailivish7071) (`@shailivish7071`)                                     |
| **Instagram**                      | [https://www.instagram.com/shaili1203/](https://www.instagram.com/shaili1203/) (`@shaili1203`)                       |
| **Resume Asset Path**              | `/Shaili_Vishwakarma_Resume.pdf` (stored in `public/`)                                                               |
| **Primary Tagline / Availability** | "Open to Opportunities" · "Seeking Remote / WFH Full Stack Developer Internship"                                     |

---

## 2. Bio & About Summaries

### Concise Version (Recommended for Hero / Summary):

> "3rd-year IT Engineering student (CGPA 9.06) at TCET Mumbai seeking a remote full stack developer internship. Experienced in MERN, Next.js, Spring Boot, and AI/ML."

### Extended Version:

> "I'm Shaili Vishwakarma, a 3rd-year IT Engineering undergraduate at TCET Mumbai with a strong passion for architecting reliable, end-to-end software systems. Over the past year, I have built and deployed production-grade applications across modern web stacks and intelligent systems—from developing serverless client platforms and multi-agent AI digital twins to architecting enterprise warranty fraud forensic systems with Spring Boot. I am actively seeking a remote Full Stack Developer internship where I can contribute clean, scalable code and solve real problems from day one."

---

## 3. Technical Skills

- **Full Stack Core:** MERN Stack (MongoDB, Express.js, React, Node.js), Next.js, Spring Boot, Angular
- **Core Computer Science:** Data Structures & Algorithms (DSA), Database Management Systems (DBMS), Operating Systems (OS), Computer Networks (CN), System Design Fundamentals
- **Programming Languages:** Python, JavaScript, TypeScript, Java, C++, SQL
- **Frontend Development:** React, Angular, Next.js, Three.js, Framer Motion, Tailwind CSS, HTML5, CSS3, TipTap, Recharts
- **Backend Development:** Spring Boot, Node.js, Express.js, FastAPI, Flask, RESTful APIs, Microservices, LangChain, LangGraph
- **Databases:** PostgreSQL, MongoDB, MySQL, Supabase, InfluxDB, Neo4j
- **AI / Machine Learning:** Google Gemini AI, TensorFlow, Keras, Scikit-learn, SHAP, Grad-CAM, OpenAI API
- **DevOps, Cloud & Tools:** Git, Docker, Apache PDFBox, Tess4J, Vercel Serverless, Vite, Nodemailer, Socket.io, Cloudinary, Postman

---

## 4. Work Experience

### Freelance Web Developer — Classic Enterprises, Mumbai

- **Domain:** Industrial Manufacturing
- **Duration:** March 2026 (Completed & Deployed)
- **Live Site:** [https://classic-enterprises.vercel.app](https://classic-enterprises.vercel.app)
- **GitHub:** [https://github.com/Shaili-Vishwakarma/Classic-Enterprises-](https://github.com/Shaili-Vishwakarma/Classic-Enterprises-)
- **Tech Stack:** React, Vite, Node.js, Vercel Serverless Functions, Nodemailer, Framer Motion
- **Key Deliverables:**
  - Designed and deployed an end-to-end production web platform for an ISO 9001:2015 certified manufacturer of cable trays, poles, and electrical panels.
  - Engineered a secure Vercel Serverless enquiry API with strict input sanitization, CORS restrictions, and in-memory IP-based rate limiting to prevent spam.
  - Integrated automated Gmail SMTP quote dispatch via Nodemailer, delivering structured enquiry data directly to client administrators.
  - Implemented animated product spec showcases for 5 industrial product ranges using custom IntersectionObserver hooks and Framer Motion.

---

## 5. Projects

### 1. Claimora — Forensic Warranty Claims Investigation & Fraud-Risk Analysis Platform

- **Type:** Enterprise Security Platform · Forensic Investigation (Company-Sponsored Training Project evaluated by a finance company)
- **Role:** Lead Architect & Full Stack Developer
- **Timeline / Status:** Oct 2026 – Present (Active Development)
- **Tech Stack:** Java 17, Spring Boot, Angular, TypeScript, PostgreSQL, Apache PDFBox, Tess4J, Docker, REST API
- **GitHub:** [https://github.com/Shaili-Vishwakarma/Claimora](https://github.com/Shaili-Vishwakarma/Claimora)
- **Live Demo:** In active staging
- **Overview:** Enterprise-grade forensic investigation platform engineered to automate warranty fraud detection, accelerate claim triage, and enforce an immutable, append-only chain of custody.
- **Key Features & Architecture:**
  - **Digital Fingerprinting:** Computes cryptographic SHA-256 hashes upon document ingestion to detect cross-claim duplicate invoices and image tampering.
  - **Automated OCR Extraction:** Integrates Tess4J and Apache PDFBox to parse serial numbers, purchase dates, and line items into validated JSON payloads.
  - **Pluggable Fraud Rules Engine:** Evaluates 6 forensic heuristics (Duplicate Invoice, Serial Reuse within 90 days, Date Conflict, Invoice Mismatch, Duplicate Photo, Repair Parts Mismatch) with composite risk scoring (0–100).
  - **Append-Only Audit Trail:** Strict state machine transitions (`OPEN` → `UNDER_INVESTIGATION` → `RESOLVED`/`DISMISSED`) requiring mandatory justifications; rejects any unauthorized updates with HTTP 405.
  - **Visual Evidence Graph:** Interactive relational graph visually linking flagged fraud findings to cross-claim duplicate evidence.

---

### 2. Dataknot — Active Metadata & Data Contract Graph

- **Type:** Data Infrastructure Platform · Collaborative Research
- **Role:** Co-Researcher & Systems Builder
- **Timeline / Status:** Jan 2026 – Present (Research & Ideation)
- **Tech Stack:** Data Lineage, Metadata Graph, Data Contracts, Enterprise AI Safety
- **GitHub / Demo:** Research repository
- **Overview:** An active metadata graph that continuously observes real data lineage across databases, pipelines, dashboards, and AI models to auto-generate data contracts from query behavior and catch silent schema drift before downstream systems corrupt.
- **Key Features:**
  - Continuous data lineage mapping across modern data stacks.
  - Automated data contract generation inferred from live query patterns without manual documentation overhead.
  - Drift detection engine comparing incoming schemas with established contracts.
  - Automated fix suggestions and pull request creation when breaking changes occur.

---

### 3. Lakshya (लक्ष्य) — AI Learning Roadmap & Execution Engine

- **Type:** AI & Productivity Platform · PixxelHack Webathon Top 11 Finalist
- **Role:** Full Stack & AI Engineer
- **Timeline / Status:** Completed & Deployed · August 2026
- **Tech Stack:** Next.js 16, TypeScript, Google Gemini AI, Supabase, Tailwind CSS, Framer Motion, Recharts, TipTap
- **Live App:** [https://lakshya-pixelhack-nu.vercel.app/](https://lakshya-pixelhack-nu.vercel.app/)
- **GitHub:** [https://github.com/Vidhi-web/Lakshya-pixelhack](https://github.com/Vidhi-web/Lakshya-pixelhack)
- **Overview:** Built for the PixxelHack Webathon (TCET-ACM-SIGITE) and ranked 11th nationwide out of hundreds of teams. Replaces static to-do lists with adaptive, gamified AI learning roadmaps.
- **Key Features:**
  - **AI Island Roadmap:** Generates 5–6 sequential phase islands customized to student goals (GATE, UPSC, DSA, Placements) with milestone progression.
  - **Saathi AI Study Companion:** Contextual assistant powered by Google Gemini grounded in user streaks and pending tasks.
  - **Adaptive Timetable Scheduler:** Balances maximum 3 focus tasks per day aligned with customized wake/sleep hours to prevent burnout.
  - **Pomodoro Session Logger:** Automated session tracking persisting deep-work telemetry into Supabase.
  - **Productivity Analytics:** Visual Dream Meter readiness index and Recharts completion graphs.

---

### 4. Classic Enterprises — Industrial Manufacturer Web Platform

- **Type:** Web App · Production Freelance Client
- **Role:** Freelance Full Stack Developer
- **Timeline / Status:** Completed & Deployed · March 2026
- **Tech Stack:** React, Vite, Node.js, Vercel Serverless, Nodemailer, Framer Motion
- **Live Site:** [https://classic-enterprises.vercel.app](https://classic-enterprises.vercel.app)
- **GitHub:** [https://github.com/Shaili-Vishwakarma/Classic-Enterprises-](https://github.com/Shaili-Vishwakarma/Classic-Enterprises-)
- **Overview:** Professional client showcase and enquiry portal connecting builders with customized industrial solutions.
- **Key Features:**
  - Specification showcases for Cable Trays, Lighting Poles, Mast Poles, Panels, and Earthing Solutions.
  - Serverless enquiry API with 10KB size limits, CORS restrictions, and IP rate limiting.
  - Direct admin email quote dispatching using Nodemailer SMTP.
  - Floating quick-action bar for instant WhatsApp, brochure download, and email.

---

### 5. GuardianTwin — AI-Powered Digital Twin & Emergency Multi-Agent System

- **Type:** Web App · Multi-Agent Simulation
- **Role:** Systems Developer
- **Timeline / Status:** Completed · Jan 2026 – Mar 2026
- **Tech Stack:** Python, FastAPI, React, LangGraph, LangChain, Three.js, MongoDB, OpenAI API, Docker
- **GitHub:** [https://github.com/Shaili-Vishwakarma/GuardianTwin](https://github.com/Shaili-Vishwakarma/GuardianTwin)
- **Overview:** Coordinates 5 autonomous AI agents over a real-time 3D building digital twin to forecast hazard propagation, monitor occupants, and dynamically calculate optimal evacuation paths.
- **Key Features:**
  - **LangGraph Multi-Agent Orchestration:** Coordinates specialized agents (`FireSense`, `TrackSense`, `RoutePilot`, `SystemCtrl`, `CommRelay`) collaborating on real-time threat response.
  - **3D Building Navigation:** A\* pathfinding over a 4-story, 1,600-node / 3,088-connection graph steering occupants around live hazard costs.
  - **Hazard Propagation Simulation:** Cellular-automata model predicting fire spread paths and initiating automatic HVAC shutdown and elevator recall.
  - **Interactive 3D Control Dashboard:** Three.js visualizer with natural language querying capabilities for facility operators.

---

### 6. NeuroGuard AI — 1D-CNN EEG Neurological Disorder Detection

- **Type:** Deep Learning Model · Clinical Decision Support API
- **Role:** Independent ML Researcher
- **Timeline / Status:** Completed · Oct 2025 – Dec 2025
- **Tech Stack:** Python, Flask, TensorFlow, Keras, SHAP, Grad-CAM, Plotly.js, Twilio API, Scikit-learn, Gunicorn
- **GitHub:** [https://github.com/yadav-arjun/neuroguard-ai](https://github.com/yadav-arjun/neuroguard-ai)
- **Overview:** Deep learning platform classifying neurological disorders from 10-channel raw brainwave signals with explainable AI attribution.
- **Key Features:**
  - Custom 1D-CNN architecture achieving **99.85% accuracy** across 2,132 EEG samples.
  - **Sub-100ms CPU inference** (~50–100ms) enabling real-time edge monitoring without GPU reliance.
  - Dual explainability layers: 1D Grad-CAM heatmaps and Deep SHAP attribution overlays to visualize clinical biomarker windows.
  - Automated emergency alerts via Twilio SMS and Gmail SMTP upon anomaly detection.
  - Plotly.js streaming dashboard rendering multi-channel brainwave signals live.

---

### 7. Raaही — PWA Travel Discovery, Booking & Social Companion

- **Type:** Progressive Web App · Full Stack Platform
- **Role:** Full Stack Developer
- **Timeline / Status:** Completed · Aug 2025 – Oct 2025
- **Tech Stack:** Node.js, Express.js, MongoDB, EJS, Socket.io, Razorpay, Leaflet.js, Cloudinary, Docker
- **GitHub:** [https://github.com/Shaili-Vishwakarma/raahi-](https://github.com/Shaili-Vishwakarma/raahi-)
- **Overview:** Progressive Web App centralizing homestays, authentic regional cuisine, local experiences, and verified travel essentials across India.
- **Key Features:**
  - Multi-category geolocation search powered by Leaflet.js, OpenStreetMap, and Overpass API (no paid API dependencies).
  - Booking calendar with real-time checkout and secure Razorpay HMAC-SHA256 signature verification.
  - Real-time WebSocket chat rooms connecting travelers with local hosts via Socket.io.
  - Social travel stories feed with photo sharing and interactive engagement.
  - Offline-capable PWA with service workers, dark mode, and Docker containerization.

---

## 6. Hackathons & Competitive Honors

1. **Smart India Hackathon (SIH) 2026**
   - **Organizer:** Ministry of Education & AICTE (Government of India)
   - **Timeline:** 2026 · Current
   - **Achievement:** Selected in TCET internal college rounds; successfully submitted solutions for 2 national problem statements (PS), currently advancing through national evaluation.

2. **PixxelHack Webathon 2026**
   - **Organizer:** TCET-ACM-SIGITE
   - **Timeline:** August 2026
   - **Achievement:** **Ranked 11th Nationwide** for architecting _Lakshya_ (AI learning engine with Google Gemini & Supabase). Received Merit Certificate.

3. **Smart India Hackathon 2025**
   - **Organizer:** Government of India
   - **Timeline:** 2025
   - **Achievement:** Selected as College-Level Finalist at India's largest national hackathon.

4. **MumbaiHacks 2025**
   - **Organizer:** Mumbai Tech Community
   - **Timeline:** 2025
   - **Achievement:** Selected as Finalist at Mumbai's premier hackathon.

5. **eRaksha Hackathon 2025**
   - **Organizer:** IIT Delhi & Cyber Peace Foundation
   - **Timeline:** 2025
   - **Achievement:** Recognized Finalist at national cybersecurity and technology hackathon.

---

## 7. Certifications & Academic Honors

- **PixxelHack Webathon Rank 11 Finalist & Merit Certificate** — TCET-ACM-SIGITE (August 2026)
- **Certified in Full Stack Development (Sigma 8.0)** — Apna College (2025)
- **Industrial Program on AI: Text Classification with TensorFlow** — Personifwy (2025)
- **National Level Mathematics Olympiad II — Rank 9 within TCET** — NLOM (2025)
- **MumbaiHacks 2025 Participation & Finalist Certificate** — MumbaiHacks (2025)
- **Entrepreneurship Development & Startup Finance** — AXIOS EDIC TCET (2025)
- **Model United Nations Delegate (UNHRC, Denmark)** — TCET-MUN (2024)

---

## 8. Education

- **Degree:** Bachelor of Engineering (B.E.) in Information Technology
- **Institution:** Thakur College of Engineering & Technology (TCET), Mumbai (Affiliated with University of Mumbai)
- **Duration:** Aug 2024 – May 2028 (Currently in 3rd Year)
- **Cumulative Grade:** **CGPA: 9.06**
- **Core Coursework:** Data Structures & Algorithms, Database Management Systems, Operating Systems, Computer Networks, Artificial Intelligence & Machine Learning, Discrete Mathematics, Software Engineering

---

## 9. Quick Key Stats (For Portfolio Counters / Widgets)

- **Projects Shipped:** 07
- **Hackathon Finalist Recognitions:** 05
- **Academic CGPA:** 9.06
- **Tech Stack Items:** 35+
- **National Standing:** Rank 11 Nationwide (PixxelHack), Rank 9 Math Olympiad (TCET)
