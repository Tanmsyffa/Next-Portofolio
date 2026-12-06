# Design Direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identity
Personal developer portfolio for Sultan Tammam Musyaffa (Web & Android Developer).
Default visual language: Architectural 3D-wireframe spatial minimalism on Matte Obsidian (dark) and Warm Alabaster (light), paired with three owner-directed switchable style presets (`Nailong 3D`, `Editorial`, and `Blueprint`) that adapt colors, typography, surface radii, and the live Three.js 3D scene while preserving WCAG AA contrast in both Light and Dark modes.

## Curated Style Presets (`data-style`)
1. **Obsidian (Default)**:
   - Dark `#09090B` canvas / `#131316` surface / `#FAFAFA` primary ink / `#A1A1AA` secondary ink
   - Light `#FAFAFA` canvas / `#FFFFFF` surface / `#09090B` primary ink / `#52525B` secondary ink
   - Font: `Outfit` (`tabular-nums` for aligned numbers), `1rem` radius, translucent `.spatial-panel` with pointer specular hover light
2. **Nailong 3D (Cute & Aesthetic 3D)**:
   - Light buttercream `#FFFAF0` canvas / `#FFFFFF` surface / `#2B1D12` cocoa ink / `#694F3A` warm muted ink / `#F6C431` honey accent
   - Dark cozy cocoa `#17120D` canvas / `#221B14` surface / `#FFF7E6` cream ink / `#D4C0A1` sand muted ink / `#F7C948` honey accent
   - Font: `Fredoka` (headings) + `Plus Jakarta Sans` (body), `1.5rem` plush rounded corners, warm honey wireframe + floating 3D pastel clay spheres + interactive 3D Nailong baby yellow dragon welcome pet (`NailongPet3D.jsx`)
3. **Editorial (Warm Print)**:
   - Light warm paper `#F7F3EC` / `#FFFDF9` / `#1C1917` ink / `#575049` muted
   - Dark espresso `#141210` / `#1C1917` / `#F5EFE6` ink / `#C8BCAE` muted
   - Font: `Newsreader` (headings) + `Plus Jakarta Sans` (body), `0.625rem` radius, calm matte borders without specular glow
4. **Blueprint (Technical Drafting)**:
   - Light drafting paper `#F3F7FC` / `#FFFFFF` / `#0F1E36` ink / `#3E5575` muted
   - Dark deep navy `#0A111D` / `#101A2C` / `#EBF3FF` ink / `#9FB4D1` muted
   - Font: `IBM Plex Sans`, `0.375rem` crisp radius, steel-blue 3D wireframe

## Status & Surface Rules
- Real status indicator only: Emerald (`#34D399` dark / `#047857` light, static dot without pulse) for availability and copied confirmation; Red (`#F87171` dark / `#B91C1C` light) for form validation errors.
- `backdrop-blur` capped strictly to Sticky Header and Mobile Drawer (`2` elements max).
- Form input borders maintain >= 3:1 non-text contrast across all styles and themes.
