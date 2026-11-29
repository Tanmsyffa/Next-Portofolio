# Next-Portofolio — Sultan Tammam Musyaffa

Personal developer portfolio website built with **Next.js (Pages Router)**, **Tailwind CSS**, **Framer Motion**, **Three.js**, and **Lenis**.

## Features

- **Matte Obsidian Monochrome Design** with light/dark mode support (`next-themes`)
- **Interactive 3D Wireframe Terrain** (`Three.js`) with theme-aware styling, tab-visibility pause, and `prefers-reduced-motion` support
- **Smooth Scrolling** powered by `Lenis`
- **Filterable & Paginated Project Showcase** with Live Demo, GitHub repository links, and internal project badges
- **Responsive Bento Layouts** across About, Skills, and Contact sections

## Tech Stack

- **Framework**: Next.js 15, React 19
- **Styling**: Tailwind CSS 3, `next/font/google` (`Outfit` & `JetBrains Mono`)
- **Animations & 3D**: Framer Motion, Three.js, Lenis
- **Icons**: Lucide React

## Scripts

```bash
npm run dev     # Start development server
npm run build   # Build for production
npm run start   # Start production server
npm run lint    # Run ESLint
```

## Project Structure

```text
src/
├── components/         # UI sections (Header, Hero, About, Projects, Skills, Contact, Footer)
├── data/               # Centralized portfolio data (portfolioData.js)
├── lib/                # Shared Framer Motion animation variants
├── pages/              # Next.js Pages Router entrypoints (_app.js, _document.js, index.js)
└── styles/             # Global styles and CSS theme tokens (globals.css)
```
