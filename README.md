# Next-Portofolio - Sultan Tammam Musyaffa

Portofolio pengembang web & Android yang dibangun dengan **Next.js (Pages Router)**, **React 19**, **Tailwind CSS**, **Framer Motion**, **Three.js**, dan **Lenis**.

## Fitur Utama

- **Monokrom Obsidian / Titanium** dengan dukungan mode terang & gelap (`next-themes`) dan tipografi terpadu `Outfit`
- **Latar 3D GLSL Shader (`Three.js`)** dengan geometri `Terrain`, `Sphere`, dan `Torus`, kendali `Shader Studio` real-time, jeda otomatis saat tab tidak aktif, dan dukungan `prefers-reduced-motion`
- **Etalase 18 Proyek & Halaman Detail (`/proyek/[id]`)** dengan filter kategori, pencarian, diagram arsitektur, metadata GitHub API, pratinjau langsung terproteksi, dan 7 sertifikat resmi (`public/sertif/`)
- **Catatan Teknis (`/tulisan` & `/tulisan/[slug]`)** serta RSS feed (`/rss.xml`)
- **Curriculum Vitae ATS Siap Cetak PDF (`/cv`)**
- **Lab Eksplorasi Interaktif (`/eksplorasi`)**: Peta relasi 18 proyek & teknologi, Stack Match untuk rekruter, dan tanya jawab berbasis data nyata portofolio
- **Command Palette (`Ctrl+K`) & Interactive CLI (`` ` ``)**

## Tech Stack

- **Framework**: Next.js 15, React 19
- **Styling**: Tailwind CSS 3, `next/font/google` (`Outfit`)
- **Animasi & 3D**: Framer Motion (`LazyMotion` strict), Three.js, Lenis
- **Ikon**: Lucide React

## Konfigurasi Opsional

Salin `.env.example` menjadi `.env.local` jika ingin mengaktifkan pengiriman form kontak langsung via endpoint eksternal atau menaikkan batas rate GitHub API.

## Scripts

```bash
npm run dev     # Menjalankan server development
npm run build   # Build produksi
npm run start   # Menjalankan server produksi
npm run lint    # Menjalankan ESLint
```
