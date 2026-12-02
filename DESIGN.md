# DESIGN.md — Rival Portfolio

Arah desain untuk `rival-portfolio`. Dokumen ini adalah rujukan saat membangun atau mengubah UI.
Ditulis dari jawaban pemilik (bukan selera AI). Kalau ada konflik dengan kode, dokumen ini menang — ubah kodenya, bukan arahnya.

## Siapa & untuk siapa

- **Identitas**: Rival Rudiana Putra — portofolio Full-Stack Developer & Data Architecture Specialist.
- **Audiens**: dua sekaligus — **rekruter/perusahaan** (cari bukti kerja & keterampilan teknis) dan **klien freelance** (cari hasil, layanan, cara menghubungi).
- **Konsekuensi nada**: profesional dan mudah dipindai. Bukti konkret dulu, klaim belakangan. Kedua audiens harus menemukan jalannya masing-masing tanpa merasa berada di halaman yang salah.

## Kepribadian visual

**Tenang & profesional.** Portofolio ini sedang bergeser dari "berani & beranimasi" ke arah yang lebih matang.

Boleh tetap ada, tapi jangan bertambah:

- WelcomeScreen (splash) — sekali per sesi, jangan diulang di tiap navigasi.
- Animasi reveal/hover — halus, pendek, sekali jalan.
- Gradient, glow, marquee — dipakai sebagai aksen, bukan sebagai identitas utama.

Yang harus diredam:

- Glow button & shine sweep → cukup hover state biasa.
- Tilt 3D pada ProjectCard → buang atau turunkan jadi pergeseran halus.
- Marquee tanpa henti → berhenti atau tampilkan statis di bawah viewport.
- AnimatedBackground blob → opsional, matikan kalau terasa ramai.

`prefers-reduced-motion` tetap wajib dihormati (sudah benar saat ini — jangan dihapus).

## Palet

Token yang sudah ada di `tailwind.config.js`, dipertahankan:

| Token | Hex | Peran |
|---|---|---|
| `ulbi-orange` | `#EA5329` | Aksen tunggal — CTA, sorotan, status. Jangan jadi warna besar. |
| `ulbi-blue` | `#00277F` | Warna utama (teks/brand di tema terang). |
| `ulbi-grey` | `#EFEFEF` | Latar terang. |
| `ulbi-silver` | `#D3D3D3` | Garis, pemisah, latar sekunder. |
| `zinc-950` | `#09090b` | Latar gelap. |

Aturan:

- **Tidak ada gradient warna-warni.** Kalau butuh gradasi, hanya antara dua token di atas.
- Maksimal **satu aksen orange** terlihat per layar.
- Mode gelap dan terang wajib sama-sama terbaca — cek kontras teks di keduanya.

## Tipografi

- **Body**: Inter (sudah terpasang).
- **Heading**: **Plus Jakarta Sans** — dipasang sekali via Google Fonts, hanya untuk `h1–h4`.
- Heading dibedakan lewat **ukuran dan berat**, bukan warna atau huruf kapital semua.
- Skala: satu langkah jelas antar level heading; jangan ada dua heading beda level yang ukurannya sama.
- Panjang baris isi maksimal ~65–75 karakter.

## Gaya tulisan

- Bahasa jujur dan spesifik: sebut angka, nama teknologi, dan hasil nyata.
- **Tanpa superlatif berlebihan** ("sangat inovatif", "solusi revolusioner", "passionate"). Buktikan lewat proyek, jukan klaim.
- Istilah teknis boleh, penjelasannya satu kalimat.
- Teks Indonesia dan Inggris setara isinya — bukan terjemahan kaku.

## Yang harus dihindari

1. **Gradient warna-warni** / neon tanpa alasan fungsi.
2. **Gaya generik ala template AI** — kalau tampilannya bisa jadi milik siapa saja, ulang desainnya.
3. **Terlalu banyak animasi** — gerak hanya jika ada tujuan (arah, status, hierarki).
4. **Teks berlebihan / lebay** — kalimat pendek yang bisa dibuktikan.

## Checklist sebelum ship

- [ ] Tidak ada aksen orange lebih dari satu per layar.
- [ ] Heading memakai Plus Jakarta Sans, body Inter.
- [ ] Tidak ada gradient multi-warna.
- [ ] Teks terbaca di mode gelap DAN terang (kontras lolos).
- [ ] `prefers-reduced-motion` mematikan semua gerak.
- [ ] Tidak ada kalimat klaim tanpa bukti.
- [ ] Layout tidak rusak di lebar 360px.
