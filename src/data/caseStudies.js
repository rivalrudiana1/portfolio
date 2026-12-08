// Detail studi kasus per project slug — bilingual { id, en }.
// Diagram dirender oleh ArchitectureDiagram via field `diagram`.
// Untuk project tanpa detail khusus, halaman memakai template generik
// dari portfolioData (fullDesc/challenge/solution/impact) + learnings fallback.

export const caseStudyDetails = {
  'audit-sinkronisasi-pemakaman': {
    diagram: 'fuzzy',
    architecture: {
      id: 'CSV lapangan + DB legacy → normalisasi → Exact Match → Fuzzy Match (Levenshtein) → review manual → DB terpusat MySQL.',
      en: 'Field CSV + legacy DB → normalization → Exact Match → Fuzzy Match (Levenshtein) → manual review → centralized MySQL.',
    },
    steps: {
      id: [
        'Normalisasi nama & blok makam (case folding, trim, singkatan standar).',
        'Exact matching untuk pasangan identik 1:1.',
        'Fuzzy matching Levenshtein dengan threshold untuk typo & variasi penulisan.',
        'Review manual untuk skor ambigu sebelum merge final.',
        'Konsolidasi 46.973+ baris ke satu database terpusat.',
      ],
      en: [
        'Normalized grave names & blocks (case folding, trim, standard abbreviations).',
        'Exact matching for identical 1:1 pairs.',
        'Levenshtein fuzzy matching with thresholds for typos & spelling variants.',
        'Manual review for ambiguous scores before final merge.',
        'Consolidated 46,973+ rows into one central database.',
      ],
    },
    learnings: {
      id: [
        'Fuzzy matching butuh threshold per kolom, bukan satu angka global.',
        'Audit trail (siapa merge apa) sama pentingnya dengan algoritmanya.',
        'Batch processing + indeks DB menentukan-cepat-tidaknya 47rb baris.',
      ],
      en: [
        'Fuzzy matching needs per-column thresholds, not one global number.',
        'An audit trail (who merged what) matters as much as the algorithm.',
        'Batch processing + DB indexes decide how fast 47k rows run.',
      ],
    },
  },
  'warehouse-management-system': {
    diagram: 'wma',
    architecture: {
      id: 'Transaksi gudang → histori permintaan → WMA (bobot) → forecast → ROP (lead time + safety stock) → notifikasi reorder → dashboard Recharts.',
      en: 'Warehouse transactions → demand history → WMA (weighted) → forecast → ROP (lead time + safety stock) → reorder alerts → Recharts dashboard.',
    },
    steps: {
      id: [
        'Hitung forecast WMA dari histori dengan bobot periode terbaru lebih besar.',
        'Hitung ROP = (rata-rata pemakaian × lead time) + safety stock.',
        'Trigger notifikasi saat stok ≤ ROP.',
        'Visualisasikan forecast vs aktual di dashboard Recharts real-time.',
      ],
      en: [
        'Computed WMA forecast from history with higher weights on recent periods.',
        'Computed ROP = (avg usage × lead time) + safety stock.',
        'Triggered alerts when stock ≤ ROP.',
        'Visualized forecast vs actual on a real-time Recharts dashboard.',
      ],
    },
    learnings: {
      id: [
        'WMA sederhana mengalahkan model kompleks saat data histori pendek.',
        'ROP hanya sebagus data lead time-nya: validasi input itu wajib.',
        'Dashboard yang dipakai harian > akurasi 1% lebih baik.',
      ],
      en: [
        'Simple WMA beats complex models when history is short.',
        'ROP is only as good as its lead-time data: input validation is mandatory.',
        'A dashboard used daily beats 1% extra accuracy.',
      ],
    },
  },
  'campus-facility-booking': {
    diagram: 'rbac',
    architecture: {
      id: 'User → RBAC (mhs/dosen/admin) → time-overlap query (approved only) → approval berjenjang → reservasi final.',
      en: 'User → RBAC (student/lecturer/admin) → time-overlap query (approved only) → tiered approval → final reservation.',
    },
    steps: {
      id: [
        'Skema relasional dengan foreign key + status reservasi eksplisit.',
        'Query overlap: (start < existing.end) AND (end > existing.start) pada slot approved.',
        'RBAC + approval workflow berjenjang sesuai birokrasi kampus.',
        'Server-side validation ganda agar tidak ada double booking.',
      ],
      en: [
        'Relational schema with foreign keys + explicit reservation status.',
        'Overlap query: (start < existing.end) AND (end > existing.start) on approved slots.',
        'RBAC + tiered approval matching campus bureaucracy.',
        'Double server-side validation so double booking is impossible.',
      ],
    },
    learnings: {
      id: [
        'Cek overlap harus di DB (query), bukan di memori aplikasi.',
        'Status reservasi adalah state machine: jangan boolean.',
        'UX konflik yang jelas (slot alternatif) menurunkan komplain.',
      ],
      en: [
        'Overlap checks belong in the DB (query), not app memory.',
        'Reservation status is a state machine, not a boolean.',
        'Clear conflict UX (alternative slots) reduces complaints.',
      ],
    },
  },
  'e-voting-pemira-ulbi': {
    diagram: 'voting',
    architecture: {
      id: 'Tata tertib dewan → verifikasi anti-double-voter → surat suara digital → rekap transparan.',
      en: 'Council regulations → anti-double-voter verification → digital ballot → transparent tally.',
    },
    steps: {
      id: [
        'Terjemahkan tata tertib menjadi aturan verifikasi digital.',
        'Cegah double voter via token + status sudah-memilih.',
        'Validasi server-side ketat untuk setiap suara masuk.',
        'Rekap transparan untuk 700+ mahasiswa.',
      ],
      en: [
        'Translated council rules into digital verification rules.',
        'Prevented double voting via tokens + voted status.',
        'Strict server-side validation for every ballot.',
        'Transparent tally for 700+ students.',
      ],
    },
    learnings: {
      id: [
        'Kepercayaan pemilih = UX sederhana + aturan transparan.',
        'Idempotency penting: klik ganda tidak boleh jadi suara ganda.',
        'Kolaborasi 3 orang butuh kontrak API sejak hari pertama.',
      ],
      en: [
        'Voter trust = simple UX + transparent rules.',
        'Idempotency matters: double clicks must never become double votes.',
        'A 3-person team needs an API contract from day one.',
      ],
    },
  },
  'iot-hydroponic-dashboard': {
    diagram: 'iot',
    architecture: {
      id: 'ESP32 (pH/suhu/TDS) → REST API → agregasi → dashboard React real-time.',
      en: 'ESP32 (pH/temp/TDS) → REST API → aggregation → real-time React dashboard.',
    },
    steps: {
      id: [
        'ESP32 kirim 3 sensor via REST secara periodik.',
        'Backend agregasi + validasi rentang sensor.',
        'Dashboard visualisasikan tren real-time.',
      ],
      en: [
        'ESP32 pushed 3 sensors over REST periodically.',
        'Backend aggregated + validated sensor ranges.',
        'Dashboard visualized real-time trends.',
      ],
    },
    learnings: {
      id: [
        'Data sensor kotor: smoothing & validasi rentang itu wajib.',
        'Polling sederhana cukup sebelum butuh WebSocket/MQTT.',
        'Tampilkan satuan + ambang batas, bukan angka mentah.',
      ],
      en: [
        'Sensor data is noisy: smoothing & range checks are mandatory.',
        'Simple polling is enough before needing WebSocket/MQTT.',
        'Show units + thresholds, not raw numbers.',
      ],
    },
  },
  'cukimai-ai-konsultasi': {
    diagram: 'ai',
    architecture: {
      id: 'Curhat bebas → TF-IDF + 3 classifier (utama/pendukung/tingkat) → prompt Groq LLM → solusi + to-do list.',
      en: 'Free-text vent → TF-IDF + 3 classifiers (main/supporting/severity) → Groq LLM prompt → solution + to-do list.',
    },
    steps: {
      id: [
        'Latih 3 head klasifikasi dari dataset.csv (auto_train.py).',
        'Petakan keluhan ke kategori utama, pendukung, dan tingkat.',
        'Suntikkan hasil klasifikasi sebagai konteks prompt LLM.',
        'LLM susun solusi personal + daftar tindakan.',
      ],
      en: [
        'Trained 3 classification heads from dataset.csv (auto_train.py).',
        'Mapped complaints to main, supporting, and severity categories.',
        'Injected classification results as LLM prompt context.',
        'LLM composed a personal solution + action list.',
      ],
    },
    learnings: {
      id: [
        'Klasifikasi kecil + LLM besar = kombinasi hemat & relevan.',
        'Kualitas dataset mengalahkan tuning model.',
        'Selalu tampilkan kategori agar output bisa diverifikasi.',
      ],
      en: [
        'Small classifiers + big LLM = cheap & relevant combo.',
        'Dataset quality beats model tuning.',
        'Always show categories so output stays verifiable.',
      ],
    },
  },
};

export function getCaseDetail(slug) {
  return caseStudyDetails[slug] ?? null;
}
