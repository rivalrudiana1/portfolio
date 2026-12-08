// English mirror of portfolioData.js — same shape, translated content.
// Contact links, images, metric values stay identical.

export const personalInfoEn = {
  name: "Rival Rudiana Putra",
  role: "Full-Stack Developer & Data Architecture Specialist",
  summary:
    "Fresh D3 Informatics Engineering graduate from ULBI (GPA 3.79). Specialist in complex data architectures (fuzzy matching, time-overlap queries, predictive algorithms) with student-legislative leadership experience.",
  location: "Bandung, West Java",
  photo: "/images/profile.jpg",
  siteUrl: "https://portfolio-eight-brown-x3erim3vum.vercel.app",
  metrics: [
    { value: 46973, display: "46,973+", label: "Operational Data Rows Synchronized" },
    { value: 700, display: "700+", label: "Active E-Voting Users" },
    { value: 3.79, display: "3.79", label: "Informatics GPA", decimals: 2 },
  ],
  projects: [
    {
      slug: "audit-sinkronisasi-pemakaman",
      title: "Cemetery Data Audit & Synchronization System",
      tech: ["Laravel", "React", "MySQL"],
      image: "/images/projects/Audys-169.png",
      desc: "Production-scale system processing 46,973 data rows. Data normalization with Exact & Fuzzy Matching.",
      fullDesc:
        "Enterprise-grade application for the Bandung Ciptabintar agency, resolving duplication and desynchronization of cemetery records between the legacy system and the latest field survey.",
      challenge:
        "Tens of thousands of historical records with inconsistent naming formats and typos, impossible to reconcile manually.",
      solution:
        "Implemented Levenshtein-distance Fuzzy Matching combined with Exact Matching to automatically align grave names and blocks with high accuracy.",
      impact:
        "Boosted data-audit efficiency by up to 80% and consolidated 46,973+ rows into a single central database.",
      githubUrl: "https://github.com/rivalrudiana1/Audit",
      liveUrl: null,
    },
    {
      slug: "warehouse-management-system",
      title: "Warehouse Management System (WMS)",
      tech: ["Laravel", "React", "Recharts", "WMA", "ROP"],
      image: "/images/projects/wms-169.png",
      desc: "Inventory forecasting with Weighted Moving Average (WMA) & Reorder Point (ROP), plus a real-time analytics dashboard.",
      fullDesc:
        "Full-stack warehouse management system digitizing B2B workflows, purchase orders, and end-to-end inventory tracking, with an interactive analytics dashboard and WMA/ROP simulation.",
      challenge:
        "The company kept running out of critical stock without warning, or overstocking slow-moving items.",
      solution:
        "Applied WMA for demand forecasting based on historical weights and ROP for automatic reorder notifications, visualized with Recharts.",
      impact:
        "Reduced stockout risk and optimized inventory capital expenditure through data-driven decisions.",
      repoLinks: [
        { label: "Frontend", url: "https://github.com/rivalrudiana1/WMA-ROP" },
        { label: "Backend", url: "https://github.com/rivalrudiana1/WMA-ROP-BE" },
      ],
      liveUrl: null,
    },
    {
      slug: "campus-facility-booking",
      title: "Campus Facility Booking System",
      tech: ["Laravel 11", "PHP 8.2", "MySQL", "RBAC"],
      image: "/images/projects/peminjaman-ruangan-169.png",
      desc: "Real-time validation with time-overlap queries, RBAC, and tiered approval workflows to prevent double booking.",
      fullDesc:
        "Campus facility booking system letting students and lecturers reserve rooms, labs, and equipment. Structured relational database with foreign keys, strict server-side validation, and document-type filtering.",
      challenge:
        "The previous manual system was prone to scheduling conflicts for the same time slots.",
      solution:
        "Built precise time-overlap query validation filtering approved reservations, plus Role-Based Access Control for tiered campus approval workflows.",
      impact:
        "Systematically eliminated double booking and automated the bureaucratic approval flow.",
      githubUrl: null,
      liveUrl: null,
    },
    {
      slug: "e-voting-pemira-ulbi",
      title: "E-Voting PEMIRA ULBI",
      tech: ["Laravel", "Tailwind CSS", "Alpine.js"],
      image: "/images/projects/pemira-169.png",
      desc: "Campus election app serving 700+ students, built with a 3-person team under strict council regulations.",
      fullDesc:
        "Digital student general-election (PEMIRA) platform for ULBI. Translated strict student-council election rules into a digital verification flow that preserves data integrity and prevents double voting.",
      challenge:
        "Turning rigid election regulations into a transparent, secure digital system adopted for the long term.",
      solution:
        "Built an anti-double-voter verification flow with strict server-side validation, in a 3-person cross-functional team owning the core election logic.",
      impact:
        "Facilitated 700+ student votes transparently and securely; the system was adopted for long-term campus use.",
      githubUrl: "https://github.com/rivalrudiana1/pemira24",
      liveUrl: null,
    },
    {
      slug: "iot-hydroponic-dashboard",
      title: "IoT Hydroponic Monitoring Dashboard",
      tech: ["ESP32", "React", "Express", "REST API"],
      image: "/images/projects/Hydrodash-169.png",
      desc: "Real-time dashboard for pH, temperature, and TDS readings streamed from an ESP32 microcontroller.",
      fullDesc:
        "Dashboard ingesting and integrating a continuous data stream from an ESP32, visualizing 3 sensors (pH, temperature, TDS) in real time to optimize hydroponic care decisions.",
      challenge:
        "Continuous sensor data needed processing and visualization readable by farmers/operators in real time.",
      solution:
        "Designed an ESP32 data-ingest architecture over REST API with real-time web dashboard visualization.",
      impact:
        "Made real-time monitoring of nutrient and temperature conditions effortless.",
      githubUrl: null,
      liveUrl: null,
    },
    {
      slug: "cukimai-ai-konsultasi",
      title: "Mahasense: Consultation and Understanding of Campus Issues",
      tech: ["Python", "Streamlit", "scikit-learn", "Groq"],
      image: "/images/projects/Mahasense-169.png",
      desc: "AI student counseling app (NLP + LLM): classifies concerns into main, supporting, and severity categories, then Groq LLM drafts solutions + to-do list.",
      fullDesc:
        "Mahasense: Consultation and Understanding of Campus Issues with Machine Learning and Artificial Intelligence. Users write their problem in free text; an NLP pipeline (TF-IDF Vectorizer + multi-output Logistic Regression, trained via train_model.py / auto_train.py on dataset.csv) maps it to a main category, supporting category, and severity level, then the Groq API (groq_client.py) composes a personalized solution and action list.",
      challenge:
        "Unstructured student complaints are hard to categorize manually for relevant advice.",
      solution:
        "Trained a classification pipeline (TF-IDF + three-head Logistic Regression, stored as model_*.pkl / vectorizer.pkl / encoder_*.pkl), orchestrated with a Groq LLM prompt that receives the classification as context.",
      impact:
        "Turns free-form venting into structured analysis plus a concrete action plan in one click.",
      githubUrl: "https://github.com/rivalrudiana1/Mahasense",
      liveUrl: null,
    },
  ],
  experience: [
    {
      role: "Software Engineer Intern",
      company: "Dinas Ciptabintar Kota Bandung — UPTD TPU Pandu",
      period: "2026",
      desc: "Developed a cemetery data audit & synchronization system (~47k entries) with a Laravel MVC architecture (PHP 8), Tailwind CSS, Alpine.js, and Vite.",
    },
    {
      role: "Full-Stack Developer",
      company: "PEMIRA ULBI",
      period: "Nov 2024 — Jan 2025",
      desc: "Built the PEMIRA e-voting and election management system with a 3-person team; translated council rules into anti-double-voter digital verification for 700+ students.",
    },
    {
      role: "Freelance Web Developer",
      company: "Independent Clients",
      period: "2025 — Present",
      desc: "Built a dynamic company profile with Laravel 10 in 3 days, interactive landing pages, and relational database queries.",
    },
    {
      role: "Network Installer Intern",
      company: "GraPari Telkom Group Lembong",
      period: "Jan 2022 — Jun 2022",
      desc: "Installed fiber-optic cabling and troubleshot networks to keep end-user connections stable.",
    },
  ],
  organization: [
    {
      role: "Vice Chairperson",
      company: "Student Consultative Assembly (MPM) ULBI",
      period: "Mar 2025 — Apr 2026",
      desc: "Directed legislative strategy and operations; bridged student bodies and university bureaucracy.",
    },
    {
      role: "Commission 3 Member — Aspiration & Advocacy",
      company: "MPM ULBI",
      period: "May 2024 — Feb 2025",
      desc: "Advocated student aspirations and drafted the General Election Bill.",
    },
    {
      role: "Vice Chief Executive",
      company: "Young Legislators Committee",
      period: "Oct 2024 — Jan 2025",
      desc: "Executed new-legislator onboarding from planning to closing.",
    },
  ],
  education: [
    {
      school: "Universitas Logistik dan Bisnis Internasional",
      degree: "Diploma III (D3), Informatics Engineering — GPA 3.79",
      period: "Sep 2023 — Sep 2026",
      desc: "Focused on software engineering, relational databases, and full-stack application architecture.",
    },
    {
      school: "SMK Negeri 2 Bandung",
      degree: "Computer & Network Engineering — Average 85",
      period: "Jul 2020 — Jun 2023",
      desc: 'Earned a "Competent" predicate in computer network engineering.',
    },
  ],
  contact: {
    email: "rivalrudiana@gmail.com",
    phone: "+62 895-3151-5489",
    github: "https://github.com/rivalrudiana1",
    linkedin: "https://linkedin.com/in/rival-rudiana-411858429",
  },
  certifications: [
    {
      title: "SAP Course BC400 — Introduction to the ABAP Workbench",
      issuer: "SAP University Partnership Program / EDUGATE",
      year: "2025",
      file: "/certificates/sap-bc400-abap-workbench.pdf",
      thumb: "/certificates/thumbs/sap-bc400-abap-workbench.jpg",
      type: "pdf",
    },
    {
      title: "Public Lecture — Large Language Models (LLMs) and Advanced Algorithms",
      issuer: "ULBI / HIMATIF-23",
      year: "2025",
      file: "/certificates/kuliah-umum-llm-2025.png",
      type: "image",
    },
    {
      title: "PEMIRA ULBI 2025 — Logistics Division Member",
      issuer: "PEMIRA ULBI",
      year: "2025",
      file: "/certificates/pemira-2025.jpeg",
      type: "image",
    },
    {
      title: "MPM ULBI Board 2024/2025 — Commission 3 Member (Aspiration)",
      issuer: "Student Consultative Assembly ULBI",
      year: "2025",
      file: "/certificates/kepengurusan-mpm-2024-2025.pdf",
      thumb: "/certificates/thumbs/kepengurusan-mpm-2024-2025.jpg",
      type: "pdf",
    },
    {
      title: "Internship — Bandung Ciptabintar Agency",
      issuer: "Bandung Ciptabintar Agency",
      year: "2026",
      file: "/certificates/magang-ciptabintar.pdf",
      thumb: "/certificates/thumbs/magang-ciptabintar.jpg",
      type: "pdf",
    },
    {
      title: "hacktiv8 2026 — Participant",
      issuer: "hacktiv8",
      year: "2026",
      file: "/certificates/hacktiv8-2026.pdf",
      thumb: "/certificates/thumbs/hacktiv8-2026.jpg",
      type: "pdf",
    },
    {
      title: "First-Level Computer Network Technician — BNSP",
      issuer: "BNSP",
      year: "2026",
      file: "/certificates/kompetensi-2026.pdf",
      thumb: "/certificates/thumbs/kompetensi-2026.jpg",
      type: "pdf",
    },
    {
      title: "TOEIC Prediction Test — Score 580",
      issuer: "ULBI Language Center",
      year: "2026",
      file: "/certificates/toeic.pdf",
      thumb: "/certificates/thumbs/toeic.jpg",
      type: "pdf",
    },
    {
      title: "ACAD CSIRT Summit 2025 — Participant",
      issuer: "ACAD CSIRT × BSSN",
      year: "2025",
      file: "/certificates/acad-csirt-summit-2025.pdf",
      thumb: "/certificates/thumbs/acad-csirt-summit-2025.jpg",
      type: "pdf",
    },
  ],
  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Intermediate / Conversational" },
  ],
};

export { skillsData as skillsDataEn } from './portfolioData.js';
