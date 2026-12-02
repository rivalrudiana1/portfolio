# Rival Rudiana Putra — Portfolio

Portfolio Full-Stack Developer & Data Architecture Specialist. React 19 + Vite 8 + Tailwind CSS v4.

## Jalankan lokal

```bash
npm install
npm run dev
```

## Script

- `npm run dev` — development server
- `npm run build` — production build ke `dist/`
- `npm run lint` — ESLint
- `npm run preview` — preview hasil build

## Struktur

- `src/data/portfolioData.js` — single source of truth (profil, metrics, projects + `repoLinks`, experience, organization, education, certifications, languages, skills, contact, siteUrl)
- `src/components/sections/` — Hero, MetricsBanner, Skills, Projects (search + filter tech), Experience, Education, Certifications, Contact
- `src/components/ui/` — ProjectCard, ProjectModal, Badge, Reveal (spring), BackToTop, WelcomeScreen, GlowButton, TechMarquee, icons
- `src/components/layout/` — Navbar, Footer
- `src/context/` — ThemeContext (dark/light, tersimpan di localStorage) & LanguageContext (ID/EN, tersimpan di localStorage)
- `src/i18n/translations.js` — kamus string UI ID/EN
- `src/data/portfolioData.en.js` — mirror data portfolio dalam bahasa Inggris
- `src/hooks/useInView.js` — reveal-on-scroll + trigger count-up
- `src/hooks/useVisibleCount.js` / `useCarousel.js` / `useFocusTrap.js` — jumlah kartu per breakpoint, state slider terpusat, jebakan fokus dialog
- `public/cv-rival-rudiana.pdf` — file CV untuk tombol Unduh CV

## Animasi interaktif (ala Portofolio_V5)

- `WelcomeScreen` — splash intro sekali per sesi (monogram spring + typewriter + progress bar, keluar blur+scale).
- Hero — typewriter peran (ID/EN), badge statis, tombol solid dengan hover halus.
- `TechMarquee` — daftar chip teknologi statis (wrap, tanpa animasi marquee).
- `Reveal` — spring reveal via framer-motion (`MotionConfig reducedMotion="user"`).
- `ProjectCard` — kartu statis, hover angkat + border oranye.
- `ProjectModal` — spring scale + fade via AnimatePresence, focus trap bersama.
- Navbar — sembunyi saat scroll ke bawah, muncul saat scroll ke atas.
- Sertifikasi & Projects — slider dengan panah, dots (target 24px + label aria), swipe di mobile.
- Seluruh animasi patuh `prefers-reduced-motion` (CSS blanket + MotionConfig + jalur JS).

## Tema & bahasa

- Toggle matahari/bulan di navbar untuk dark/light mode (mengikuti preferensi OS saat pertama kali, lalu diingat; tanpa flash saat load).
- Toggle ID/EN di navbar untuk dua bahasa. Seluruh konten (11 project, experience, education, form, validasi) ikut berganti; pilihan diingat dan atribut `lang` HTML diperbarui.

## Ganti foto & screenshot

- Foto profil: sudah terisi dari `public/images/profile.jpg` (512x512, dipotong dari `Pas Foto.jpg`; file asli tidak diubah).
  Ganti file itu untuk memperbarui foto.
- Screenshot project: simpan di `public/images/projects/<nama>.jpg/png`,
  lalu ubah field `image` tiap project di `portfolioData.js`.
  File SVG saat ini (`projects/*.svg`) adalah placeholder siap ganti.

## Contact form

Tanpa konfigurasi, form memakai fallback `mailto:` (membuka aplikasi email).
Untuk pengiriman langsung:

```bash
cp .env.example .env
# isi VITE_FORMSPREE_FORM_ID dengan ID dari https://formspree.io
npm run dev
```
