# MISSION LOG // Dev Timeline & Operations Index

This document defines the structured **Mission Log** data for Shaili Vishwakarma's portfolio. It formats milestones, projects, hackathons, and production deployments into an aesthetic, mission-based operational timeline.

---

## 🧭 Timeline Sequencing Logic

### Recommended Ordering: Reverse-Chronological (Present ➔ Past)

- **Why it works best for recruiters & visitors:** Visitors spend less than 30 seconds scanning. Placing your most sophisticated, active work (**Claimora**, **SIH 2026**, **Lakshya Rank 11**) at the very top immediately proves senior capability. Older foundation milestones appear as you scroll down.
- **Mission numbering:**
  - **Option A (Latest = Mission 01):** `MS // 01` (Current Flagship) ➔ `MS // 10` (Foundation). Cleanest for recruiters.
  - **Option B (Origin = Level 01):** `LVL // 01` (2024 Origin) ascending to `LVL // 10` (Current Endgame). Best if your UI has a literal ascending progression bar.

Below is the **Reverse-Chronological Sequence** (`MS // 01` ➔ `MS // 10`).

---

## 🛰️ Mission Sequence Overview

| Sequence | Mission Code | Period                  | Codename / Title                                 | Status               | Category               |
| :------: | :----------- | :---------------------- | :----------------------------------------------- | :------------------- | :--------------------- |
|  **01**  | `MS // 01`   | **Oct 2026 – Present**  | Claimora — Forensic Warranty Fraud Engine        | `ACTIVE_OPERATION`   | Flagship Platform      |
|  **02**  | `MS // 02`   | **2026 · Current**      | Smart India Hackathon (SIH) 2026                 | `ACTIVE_EVALUATION`  | National Hackathon     |
|  **03**  | `MS // 03`   | **August 2026**         | Lakshya (लक्ष्य) — AI Learning Roadmap Engine    | `DEPLOYED`           | PixxelHack Top 11      |
|  **04**  | `MS // 04`   | **March 2026**          | Classic Enterprises — Industrial Client Platform | `SHIPPED_PRODUCTION` | Client Web App         |
|  **05**  | `MS // 05`   | **Jan 2026 – Present**  | Dataknot — Active Metadata & Data Contract Graph | `RESEARCH_PHASE`     | Data Infrastructure    |
|  **06**  | `MS // 06`   | **Jan 2026 – Mar 2026** | GuardianTwin — 3D Emergency Digital Twin         | `COMPLETED`          | Multi-Agent Simulation |
|  **07**  | `MS // 07`   | **2025 – 2026**         | National Competitive Hackathon Circuit           | `ACCOMPLISHED`       | Competitive Honors     |
|  **08**  | `MS // 08`   | **Oct 2025 – Dec 2025** | NeuroGuard AI — 1D-CNN EEG Disorder Analysis     | `COMPLETED`          | Deep Learning API      |
|  **09**  | `MS // 09`   | **Aug 2025 – Oct 2025** | Raaही — PWA Travel Companion & Discovery         | `COMPLETED`          | Full Stack PWA         |
|  **10**  | `MS // 10`   | **Aug 2024 – May 2028** | B.E. Information Technology @ TCET Mumbai        | `IN_PROGRESS`        | Academic Base (9.06)   |

---

## 📑 Detailed Mission Logs

### `MS // 01` — Operation Claimora

- **Timeline:** October 2026 – Present
- **Status:** `ACTIVE_OPERATION` (Green Pulse)
- **Classification:** Flagship Platform · Forensic Investigation
- **Role:** Lead Architect & Full Stack Developer
- **Affiliation:** Company-Sponsored Training Project (Evaluated by finance firm)
- **Mission Brief:** Architected an evidence-centric digital forensic platform engineered to automate warranty fraud detection, accelerate claim triage, and enforce an immutable chain of custody.
- **Core Tech Stack:** `Java 17`, `Spring Boot`, `Angular`, `TypeScript`, `PostgreSQL`, `Tess4J`, `Apache PDFBox`, `Docker`
- **Key Deliverables & Specs:**
  - **SHA-256 Document Fingerprinting:** Ingestion engine hashing invoices and receipts to catch cross-claim re-use and image tampering across unrelated claims.
  - **Automated OCR Pipeline:** Tess4J & Apache PDFBox extracting serial numbers, purchase dates, and line items into verified JSON payloads.
  - **Pluggable 6-Rule Risk Engine:** Evaluates heuristics (Duplicate Invoices, Serial Re-use within 90 days, Date Conflicts, Invoice Mismatches, Photo Duplication, Repair Parts Discrepancies) with composite risk scoring (0–100).
  - **Append-Only Chain of Custody:** Strict finite state machine transitions requiring justification; rejects direct mutation attempts with HTTP 405.
  - **Visual Evidence Graph:** Interactive node diagram mapping flagged fraud links directly to conflicting evidence.
- **Coordinates:** [GitHub Repository](https://github.com/Shaili-Vishwakarma/Claimora)

---

### `MS // 02` — Smart India Hackathon (SIH) 2026

- **Timeline:** 2026 · Current
- **Status:** `ACTIVE_EVALUATION` (Green Pulse)
- **Classification:** National Hackathon · Ministry of Education & AICTE
- **Role:** Core Developer & Problem Solver
- **Affiliation:** Government of India / TCET Team
- **Mission Brief:** Selected in TCET internal college rounds for India's largest nationwide hackathon. Engineered and submitted comprehensive technical solutions for two separate problem statements (PS) directly under evaluation by central ministries.
- **Core Tech Stack:** `Rapid Prototyping`, `System Design`, `National Problem Statements`, `Full Stack Architecture`
- **Key Deliverables & Specs:**
  - Qualified internal college screening rounds among hundreds of engineering applicants.
  - Authored complete technical architecture, data flow diagrams, and functional prototypes for 2 Ministry of Education & AICTE problem statements.
  - Currently advancing in central national evaluation rounds.
- **Coordinates:** Internal College Rounds Cleared · National Round Active

---

### `MS // 03` — Operation Lakshya (लक्ष्य)

- **Timeline:** August 2026
- **Status:** `DEPLOYED` · `TOP 11 NATIONAL FINALIST`
- **Classification:** AI & Productivity Platform · Webathon Finalist
- **Role:** Full Stack & AI Engineer
- **Affiliation:** PixxelHack Webathon (TCET-ACM-SIGITE)
- **Mission Brief:** Replaced static to-do lists with an adaptive, gamified AI learning roadmap and daily execution engine. Ranked 11th nationwide out of hundreds of competitive teams.
- **Core Tech Stack:** `Next.js 16`, `TypeScript`, `Google Gemini AI`, `Supabase`, `Tailwind CSS`, `Framer Motion`, `Recharts`, `TipTap`
- **Key Deliverables & Specs:**
  - **AI Island Roadmap:** Generates 5–6 milestone phase islands tailored to goal categories (Placements, GATE, UPSC, DSA) with Duolingo-style XP progression.
  - **Saathi AI Study Companion:** Contextual real-time coach powered by Google Gemini grounded in user streaks and pending tasks.
  - **Adaptive Timetable Scheduler:** Balances maximum 3 focus tasks per day across personalized sleep/wake hours to avoid student burnout.
  - **Pomodoro Session Logger:** Automated focus timer persisting deep-work telemetry into Supabase.
  - **Productivity Analytics:** Visual Dream Meter readiness index and Recharts area graphs.
- **Coordinates:** [Live Production App](https://lakshya-pixelhack-nu.vercel.app/) · [GitHub Repository](https://github.com/Vidhi-web/Lakshya-pixelhack)

---

### `MS // 04` — Classic Enterprises Production Deployment

- **Timeline:** March 2026
- **Status:** `SHIPPED_PRODUCTION`
- **Classification:** Production Client · Industrial Manufacturing
- **Role:** Freelance Full Stack Developer
- **Affiliation:** Classic Enterprises, Mumbai (ISO 9001:2015 Manufacturer)
- **Mission Brief:** Designed and shipped a full production web platform for a leading cable tray and electrical panel manufacturer, automating lead capture and client quoting.
- **Core Tech Stack:** `React`, `Vite`, `Node.js`, `Vercel Serverless`, `Nodemailer SMTP`, `Framer Motion`
- **Key Deliverables & Specs:**
  - Shipped interactive product showcases across 5 industrial product lines with custom dimension tables and raw material specs.
  - Built a secure Vercel Serverless enquiry backend with strict input sanitization, CORS restrictions, and in-memory IP-based rate limiting to prevent spam.
  - Automated email dispatch via Nodemailer SMTP delivering formatted quote inquiries directly to client admin.
  - Integrated a persistent floating action bar for WhatsApp chat, PDF brochure download, and direct quotes.
- **Coordinates:** [Live Client Site](https://classic-enterprises.vercel.app) · [GitHub Repository](https://github.com/Shaili-Vishwakarma/Classic-Enterprises-)

---

### `MS // 05` — Dataknot Research Initiative

- **Timeline:** January 2026 – Present
- **Status:** `RESEARCH_PHASE`
- **Classification:** Data Infrastructure · Enterprise AI Pipeline Safety
- **Role:** Co-Researcher & Systems Builder
- **Affiliation:** Collaborative Research
- **Mission Brief:** Researching an active metadata graph platform that continuously observes query behavior across databases and AI pipelines to auto-generate data contracts and catch silent schema drift before downstream models corrupt.
- **Core Tech Stack:** `Active Metadata Graph`, `Data Lineage`, `Data Contracts`, `Enterprise AI Safety`
- **Key Deliverables & Specs:**
  - Maps end-to-end data lineage across databases, pipelines, dashboards, and AI model ingestion points.
  - Auto-generates data contracts from observed query patterns without manual schema documentation.
  - Drift detection engine comparing incoming schemas with active contracts to identify silent column shifts.
  - Generates automated fix suggestions and pull requests when data relationships drift.
- **Coordinates:** Research Staging

---

### `MS // 06` — GuardianTwin AI Digital Twin Simulation

- **Timeline:** January 2026 – March 2026
- **Status:** `COMPLETED`
- **Classification:** Multi-Agent Simulation · Emergency Response
- **Role:** Systems Developer
- **Affiliation:** AI Simulation Lab
- **Mission Brief:** Orchestrated 5 specialized autonomous AI agents over a live 3D building digital twin to forecast fire spread, monitor occupants, and dynamically calculate optimal evacuation paths.
- **Core Tech Stack:** `Python`, `FastAPI`, `React`, `LangGraph`, `LangChain`, `Three.js`, `MongoDB Atlas`, `Docker`
- **Key Deliverables & Specs:**
  - **LangGraph Multi-Agent Orchestration:** Coordinated specialized agents (`FireSense`, `TrackSense`, `RoutePilot`, `SystemCtrl`, `CommRelay`) collaborating on hazard mitigation.
  - **3D Building Navigation:** A\* pathfinding over a 4-story, 1,600-node / 3,088-connection graph steering occupants around dynamic danger zones.
  - **Cellular-Automata Fire Simulation:** Real-time hazard prediction triggering automated HVAC shutdown, elevator recall, and suppression lockdowns.
  - **Interactive 3D Control Dashboard:** Three.js visualizer with natural language operator queries via GPT-4o.
- **Coordinates:** [GitHub Repository](https://github.com/Shaili-Vishwakarma/GuardianTwin)

---

### `MS // 07` — National Competitive Hackathon Circuit

- **Timeline:** 2025 – 2026
- **Status:** `ACCOMPLISHED` · `5x FINALIST`
- **Classification:** Competitive Honors · Hackathon Track
- **Role:** Competitive Builder & Finalist
- **Affiliation:** SIH (2025 & 2026) · MumbaiHacks · eRaksha (IIT Delhi) · PixxelHack
- **Mission Brief:** Built and shipped high-pressure prototypes across national hackathons, winning finalist titles and merit recognition across India.
- **Core Tech Stack:** `Rapid Prototyping`, `AI/ML Engineering`, `Full Stack Web`, `Team Leadership`
- **Key Deliverables & Specs:**
  - **PixxelHack Webathon 2026:** Rank 11 Nationwide out of 100+ national teams (Merit Certificate).
  - **Smart India Hackathon 2026:** Selected in TCET internal college rounds; 2 problem statements submitted.
  - **Smart India Hackathon 2025:** College-level finalist at India's largest hackathon.
  - **MumbaiHacks 2025:** Finalist at Mumbai's premier student developer hackathon.
  - **eRaksha Hackathon 2025:** Recognized finalist at IIT Delhi's national cybersecurity hackathon.
- **Coordinates:** [Achievements View](/achievements)

---

### `MS // 08` — NeuroGuard AI Clinical Signal Analysis

- **Timeline:** October 2025 – December 2025
- **Status:** `COMPLETED`
- **Classification:** Deep Learning Research · Healthcare AI API
- **Role:** Independent ML Researcher
- **Affiliation:** Clinical AI Research
- **Mission Brief:** Engineered a 1D-CNN deep learning model detecting neurological disorders from 10-channel raw brainwave signals, integrating explainable AI for clinical decision support.
- **Core Tech Stack:** `Python`, `Flask`, `TensorFlow`, `Keras`, `SHAP`, `Grad-CAM`, `Plotly.js`, `Twilio API`
- **Key Deliverables & Specs:**
  - Custom 1D-CNN architecture attaining **99.85% classification accuracy** across 2,132 EEG samples.
  - **Sub-100ms CPU inference** (~50–100ms) making the model deployable in emergency clinics without dedicated GPU hardware.
  - Dual explainability layers: 1D Grad-CAM heatmaps and Deep SHAP feature attribution to visually highlight abnormal signal windows.
  - Automated alert triggers dispatching emergency SMS via Twilio and Gmail SMTP doctor summaries upon critical anomaly detection.
  - Interactive Plotly.js streaming dashboard rendering multi-channel brainwave signals live.
- **Coordinates:** [GitHub Repository](https://github.com/yadav-arjun/neuroguard-ai)

---

### `MS // 09` — Operation Raaही

- **Timeline:** August 2025 – October 2025
- **Status:** `COMPLETED`
- **Classification:** Progressive Web App · Full Stack Travel Platform
- **Role:** Full Stack Developer
- **Affiliation:** Independent Build
- **Mission Brief:** Full-stack travel discovery, homestay booking, and social companion platform centralizing stays, local food, and emergency support for Indian travelers.
- **Core Tech Stack:** `Node.js`, `Express.js`, `MongoDB`, `EJS`, `Socket.io`, `Razorpay`, `Leaflet.js`, `Cloudinary`, `Docker`
- **Key Deliverables & Specs:**
  - Multi-category geolocation search powered by Leaflet.js, OpenStreetMap, and Overpass API with zero paid API dependencies.
  - Real-time checkout booking calendar integrated with secure Razorpay HMAC-SHA256 signature verification.
  - Real-time WebSocket chat rooms connecting travelers with verified homestay hosts via Socket.io.
  - Social stories feed with photo sharing, reviews, and community engagement.
  - Offline-capable PWA with service workers, dark mode, and AWS Elastic Beanstalk + Docker container setup.
- **Coordinates:** [GitHub Repository](https://github.com/Shaili-Vishwakarma/raahi-)

---

### `MS // 10` — Academic Foundation & Systems Engineering Base

- **Timeline:** August 2024 – May 2028
- **Status:** `IN_PROGRESS` · `STANDOUT METRIC: 9.06 CGPA`
- **Classification:** Academic Base · Undergraduate Degree
- **Role:** 3rd-Year Undergraduate · Rank 9 NLOM Olympiad
- **Affiliation:** Thakur College of Engineering & Technology (TCET), Mumbai
- **Mission Brief:** Pursuing Bachelor of Engineering (B.E.) in Information Technology with a 9.06 CGPA, focusing on fundamental computer science principles, system architecture, and algorithmic problem-solving.
- **Core Tech Stack:** `Algorithms`, `Data Structures`, `DBMS`, `Operating Systems`, `Computer Networks`, `Mathematics`
- **Key Deliverables & Specs:**
  - Maintains an academic score of **9.06 CGPA** across 5 semesters.
  - Ranked **9th at the National Level Mathematics Olympiad II (NLOM)** within TCET.
  - Coursework: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, AI/ML.
- **Coordinates:** TCET Mumbai · 2024–2028

---

## 🎨 Recommended UI Visual Treatment for "Mission Log"

To make this feel like a clean, aesthetic **cyber-telemetry / mission terminal**:

1. **Header HUD Bar:**
   - Display live mission telemetry:
     `LOGS: 10` · `ACTIVE: 03` · `FINALIST: 05` · `SYS_STATUS: NOMINAL`
2. **Left Status Beacon:**
   - Green pulsing beacon for active missions (`MS // 01`, `MS // 02`, `MS // 05`).
   - Subtle metallic badge for completed/deployed deployments (`MS // 03`, `MS // 04`, `MS // 06`, `MS // 08`, `MS // 09`).
3. **Card Accents by Mission Type:**
   - Flagship / Forensic Engineering ➔ Teal / Cyan accent
   - National Hackathon Track ➔ Amber / Gold accent
   - Production Client ➔ Slate / Ice Blue accent
   - Research / AI Multi-Agent ➔ Purple / Indigo accent
4. **Interactive Expansion:**
   - Default state: Compact log entry showing Mission Code, Timestamp, Title, Role, and 2-line brief.
   - Expanded state: Detailed specs, full tech stack badges, and GitHub / Live Demo action pills.
