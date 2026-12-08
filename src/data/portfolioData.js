export const personalInfo = {
  name: "Rival Rudiana Putra",
  role: "Full-Stack Developer & Data Architecture Specialist",
  summary:
    "Lulusan D3 Teknik Informatika ULBI (IPK 3.79). Spesialis arsitektur data kompleks (fuzzy matching, time-overlap query, algoritma prediktif) dengan pengalaman memimpin organisasi legislatif mahasiswa.",
  location: "Kota Bandung, Jawa Barat",
  photo: "/images/profile.jpg",
  siteUrl: "https://portfolio-eight-brown-x3erim3vum.vercel.app",
  metrics: [
    {
      value: 46973,
      display: "46.973+",
      label: "Baris Data Operasional Disinkronisasi",
    },
    { value: 700, display: "700+", label: "Pengguna Aktif E-Voting" },
    {
      value: 3.79,
      display: "3.79",
      label: "IPK Teknik Informatika",
      decimals: 2,
    },
  ],
  projects: [
    {
      slug: "audit-sinkronisasi-pemakaman",
      title: "Sistem Audit & Sinkronisasi Data Pemakaman",
      tech: ["Laravel", "React", "MySQL"],
      image: "/images/projects/Audys-169.png",
      desc: "Sistem skala produksi memproses 46.973 baris data. Normalisasi data serta implementasi Exact & Fuzzy Matching.",
      fullDesc:
        "Aplikasi enterprise-grade untuk Dinas Ciptabintar yang mengatasi duplikasi dan asinkronisasi data pemakaman antara sistem lama dan pendataan lapangan terbaru.",
      challenge:
        "Puluhan ribu data historis dengan inkonsistensi format penamaan dan typo yang sulit disatukan secara manual.",
      solution:
        "Mengimplementasikan algoritma Levenshtein distance untuk Fuzzy Matching yang dikombinasikan dengan Exact Matching untuk menyelaraskan nama dan blok makam secara otomatis.",
      impact:
        "Meningkatkan efisiensi audit data hingga 80% dan mengonsolidasikan 46.973+ baris data ke satu database terpusat.",
      githubUrl: "https://github.com/rivalrudiana1/Audit",
      liveUrl: null,
    },
    {
      slug: "warehouse-management-system",
      title: "Warehouse Management System (WMS)",
      tech: ["React", "Express", "PostgreSQL", "Recharts", "WMA", "ROP"],
      image: "/images/projects/wms-169.png",
      desc: "Fitur prediksi inventaris menggunakan Weighted Moving Average (WMA) & Reorder Point (ROP) dengan dashboard analitik real-time.",
      fullDesc:
        "Sistem manajemen gudang full-stack yang mendigitalkan alur B2B, purchase order, dan pelacakan inventaris end-to-end, dilengkapi dashboard analitik interaktif dan simulasi WMA/ROP.",
      challenge:
        "Perusahaan sering kehabisan barang kritis tanpa peringatan atau menimbun barang yang perputarannya lambat.",
      solution:
        "Menerapkan WMA untuk peramalan permintaan berbasis bobot historis dan ROP untuk notifikasi otomatis kapan barang harus dipesan kembali, divisualkan via Recharts.",
      impact:
        "Mengurangi risiko stockout dan mengoptimalkan belanja modal inventaris dengan keputusan berbasis data.",
      repoLinks: [
        { label: "Frontend", url: "https://github.com/rivalrudiana1/WMA-ROP" },
        {
          label: "Backend",
          url: "https://github.com/rivalrudiana1/WMA-ROP-BE",
        },
      ],
      liveUrl: null,
    },
    {
      slug: "campus-facility-booking",
      title: "Campus Facility Booking System",
      tech: ["Laravel 11", "PHP 8.2", "MySQL", "RBAC"],
      image: "/images/projects/peminjaman-ruangan-169.png",
      desc: "Validasi real-time dengan time-overlap query, RBAC, dan approval workflow berjenjang untuk mencegah double booking.",
      fullDesc:
        "Sistem pemesanan fasilitas kampus yang memfasilitasi organisasi mahasiswa dalam meminjam ruangan, lab, dan peralatan. Arsitektur database relasional terstruktur dengan foreign key, server-side validation, dan filter tipe dokumen.",
      challenge:
        "Sistem manual sebelumnya rentan konflik jadwal peminjaman di waktu yang sama.",
      solution:
        "Membangun validasi time-overlap query yang presisi memfilter reservasi berstatus disetujui, plus Role-Based Access Control untuk alur persetujuan birokrasi kampus.",
      impact:
        "Mencegah double booking secara sistemik dan mengotomatisasi alur birokrasi persetujuan peminjaman.",
      githubUrl: null,
      liveUrl: null,
    },
    {
      slug: "e-voting-pemira-ulbi",
      title: "E-Voting PEMIRA ULBI",
      tech: ["Laravel", "Tailwind CSS", "Alpine.js"],
      image: "/images/projects/pemira-169.png",
      desc: "Aplikasi pemilihan kampus untuk 700+ mahasiswa, dibangun bersama tim 3 orang dengan tata tertib dewan yang ketat.",
      fullDesc:
        "Platform pemilihan raya mahasiswa (PEMIRA) digital ULBI. Memprogram logika pemilihan dari tata tertib dewan mahasiswa menjadi alur verifikasi digital untuk menjaga integritas data dan mencegah pemilih ganda.",
      challenge:
        "Menerjemahkan regulasi pemilihan yang ketat menjadi sistem digital yang transparan, aman, dan diadopsi jangka panjang.",
      solution:
        "Membangun alur verifikasi anti-double-voter, validasi server-side ketat, dan kolaborasi lintas fungsi 3 orang untuk logika inti pemilihan.",
      impact:
        "Memfasilitasi 700+ suara mahasiswa secara transparan dan aman; sistem diadopsi untuk penggunaan jangka panjang di kampus.",
      githubUrl: "https://github.com/rivalrudiana1/pemira24",
      liveUrl: null,
    },
    {
      slug: "iot-hydroponic-dashboard",
      title: "IoT Hydroponic Monitoring Dashboard",
      tech: ["ESP32", "Laravel", "REST API"],
      image: "/images/projects/Hydrodash-169.png",
      desc: "Dashboard pemantauan pH, suhu, dan TDS secara real-time dari mikrokontroler ESP32 untuk perawatan hidroponik.",
      fullDesc:
        "Dashboard yang memproses dan mengintegrasikan aliran data kontinu dari ESP32, memvisualkan 3 sensor (pH, suhu, TDS) secara real-time untuk mengoptimalkan keputusan perawatan tanaman.",
      challenge:
        "Data sensor kontinu perlu diolah dan divisualkan agar mudah dibaca petani/operator secara real-time.",
      solution:
        "Merancang arsitektur ingest data ESP32 via REST API berbasis Laravel dan visualisasi real-time di dashboard web.",
      impact:
        "Memudahkan pemantauan kondisi nutrisi dan suhu tanaman secara real-time.",
      githubUrl: null,
      liveUrl: null,
    },

    {
      slug: "warehouse-management-system",
      title: "Warehouse Management System (WMS)",
      tech: ["React", "Express", "PostgreSQL", "Recharts", "WMA", "ROP"],
      image: "/images/projects/wms-169.png",
      desc: "Fitur prediksi inventaris menggunakan Weighted Moving Average (WMA) & Reorder Point (ROP) dengan dashboard analitik real-time.",
      fullDesc:
        "Sistem manajemen gudang full-stack yang mendigitalkan alur B2B, purchase order, dan pelacakan inventaris end-to-end, dilengkapi dashboard analitik interaktif dan simulasi WMA/ROP.",
      challenge:
        "Perusahaan sering kehabisan barang kritis tanpa peringatan atau menimbun barang yang perputarannya lambat.",
      solution:
        "Menerapkan WMA untuk peramalan permintaan berbasis bobot historis dan ROP untuk notifikasi otomatis kapan barang harus dipesan kembali, divisualkan via Recharts.",
      impact:
        "Mengurangi risiko stockout dan mengoptimalkan belanja modal inventaris dengan keputusan berbasis data.",
      repoLinks: [
        { label: "Frontend", url: "https://github.com/rivalrudiana1/WMA-ROP" },
        {
          label: "Backend",
          url: "https://github.com/rivalrudiana1/WMA-ROP-BE",
        },
      ],
      liveUrl: null,
    },
    {
      slug: "mahasense-ai-konsultasi",
      title: "Mahasense: Consultation and Understanding of Campus Issues",
      tech: ["Python", "Streamlit", "scikit-learn", "Groq"],
      image: "/images/projects/Mahasense-169.png",
      desc: "Aplikasi konsultasi mahasiswa bertenaga AI (NLP + LLM): klasifikasi keluhan ke kategori utama, pendukung, dan tingkat, lalu Groq LLM menyusun solusi + to-do list.",
      fullDesc:
        "Mahasense: Consultation and Understanding of Campus Issues with Machine Learning and Artificial Intelligence. Pengguna menuliskan permasalahannya dalam teks bebas; pipeline NLP (TF-IDF Vectorizer + Logistic Regression multi-output, dilatih via train_model.py / auto_train.py dari dataset.csv) memetakan keluhan ke kategori utama, kategori pendukung, dan tingkat keparahan, kemudian Groq API (groq_client.py) menyusun solusi personal dan daftar tindakan.",
      challenge:
        "Keluhan mahasiswa tidak terstruktur dan sulit dikategorikan manual agar mendapat saran yang relevan.",
      solution:
        "Melatih pipeline klasifikasi (TF-IDF + Logistic Regression tiga head prediksi, tersimpan sebagai model_*.pkl / vectorizer.pkl / encoder_*.pkl) dan mengorkestrasikannya dengan prompt Groq LLM yang menerima hasil klasifikasi sebagai konteks.",
      impact:
        "Mengubah curhatan bebas menjadi analisis terstruktur plus rencana aksi konkret dalam sekali klik.",
      githubUrl: "https://github.com/rivalrudiana1/Mahasense",
      liveUrl: null,
    },
  ],
  experience: [
    {
      role: "Software Engineer Intern",
      company: "Dinas Ciptabintar Kota Bandung — UPTD TPU Pandu",
      period: "2026",
      desc: "Mengembangkan sistem audit dan sinkronisasi data pemakaman (~47rb entri) dengan arsitektur MVC Laravel (PHP 8), Tailwind CSS, Alpine.js, dan Vite.",
    },
    {
      role: "Full-Stack Developer",
      company: "PEMIRA ULBI",
      period: "Nov 2024 — Jan 2025",
      desc: "Membangun sistem E-Voting dan manajemen PEMIRA bersama tim 3 orang; menerjemahkan tata tertib dewan menjadi verifikasi digital anti double-voter untuk 700+ mahasiswa.",
    },
    {
      role: "Freelance Web Developer",
      company: "Klien Independen",
      period: "2025 — Sekarang",
      desc: "Membangun company profile dinamis dengan Laravel 10 dalam 3 hari, landing page interaktif, dan query database relasional.",
    },
    {
      role: "Network Installer Intern",
      company: "GraPari Telkom Group Lembong",
      period: "Jan 2022 — Jun 2022",
      desc: "Instalasi kabel fiber optik dan troubleshooting jaringan untuk menjaga stabilitas koneksi pengguna akhir.",
    },
  ],
  organization: [
    {
      role: "Wakil Ketua Umum",
      company: "Majelis Permusyawaratan Mahasiswa (MPM) ULBI",
      period: "Mar 2025 — Apr 2026",
      desc: "Mengarahkan strategi dan operasional legislatif; menjembatani badan mahasiswa dan birokrasi universitas.",
    },
    {
      role: "Anggota Komisi 3 Aspirasi & Advokasi",
      company: "MPM ULBI",
      period: "Mei 2024 — Feb 2025",
      desc: "Mengadvokasi aspirasi mahasiswa dan menyusun rancangan UU Pemilihan Raya.",
    },
    {
      role: "Wakil Ketua Pelaksana",
      company: "Kepanitiaan Legislatif Muda",
      period: "Okt 2024 — Jan 2025",
      desc: "Mengeksekusi pengkaderan anggota legislatif baru dari perencanaan hingga penutupan.",
    },
  ],
  education: [
    {
      school: "Universitas Logistik dan Bisnis Internasional",
      degree: "Diploma III (D3), Teknik Informatika — IPK 3.79",
      period: "Sep 2023 — Sep 2026",
      desc: "Fokus pada rekayasa perangkat lunak, basis data relasional, dan arsitektur aplikasi full-stack.",
    },
    {
      school: "SMK Negeri 2 Bandung",
      degree: "Teknik Komputer Jaringan — Rata-rata 85",
      period: "Jul 2020 — Jun 2023",
      desc: 'Meraih predikat "Kompeten" dalam teknik komputer jaringan.',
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
      title:
        "Kuliah Umum — Large Language Models (LLMs) dan Algoritma Mutakhir",
      issuer: "ULBI / HIMATIF-23",
      year: "2025",
      file: "/certificates/kuliah-umum-llm-2025.png",
      type: "image",
    },
    {
      title: "PEMIRA ULBI 2025 — Anggota Divisi Logistik",
      issuer: "PEMIRA ULBI",
      year: "2025",
      file: "/certificates/pemira-2025.jpeg",
      type: "image",
    },
    {
      title: "Kepengurusan MPM ULBI 2024/2025 — Anggota Komisi 3 (Aspirasi)",
      issuer: "Majelis Permusyawaratan Mahasiswa ULBI",
      year: "2025",
      file: "/certificates/kepengurusan-mpm-2024-2025.pdf",
      thumb: "/certificates/thumbs/kepengurusan-mpm-2024-2025.jpg",
      type: "pdf",
    },
    {
      title: "Magang — Dinas Ciptabintar Kota Bandung",
      issuer: "Dinas Ciptabintar Kota Bandung",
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
      title: "Teknisi Muda Jaringan Komputer — BNSP",
      issuer: "BNSP",
      year: "2026",
      file: "/certificates/kompetensi-2026.pdf",
      thumb: "/certificates/thumbs/kompetensi-2026.jpg",
      type: "pdf",
    },
    {
      title: "TOEIC Prediction Test — Skor 580",
      issuer: "Pusat Bahasa ULBI",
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
    { name: "Bahasa Indonesia", level: "Penutur Asli" },
    { name: "Bahasa Inggris", level: "Menengah / Conversational" },
  ],
};

export const skillsData = [
  {
    category: "Languages & Core",
    skills: ["PHP 8.2", "JavaScript", "HTML5/CSS3", "Node.js", "Python", "SQL"],
  },
  {
    category: "Frameworks & Libs",
    skills: [
      "Laravel 11",
      "React.js",
      "Express.js",
      "Tailwind CSS",
      "Alpine.js",
      "Vite",
      "Streamlit",
      "scikit-learn",
      "Prisma ORM",
    ],
  },
  {
    category: "Databases & IoT",
    skills: [
      "MySQL",
      "PostgreSQL",
      "RESTful API",
      "ESP32",
      "IoT Sensor Integration",
    ],
  },
  {
    category: "Architecture & Logic",
    skills: [
      "Fuzzy Matching",
      "Time-Overlap Query",
      "WMA / ROP",
      "Data Normalization",
      "RBAC",
      "Git/GitHub",
      "MVC Pattern",
      "Linear Regression",
    ],
  },
];
