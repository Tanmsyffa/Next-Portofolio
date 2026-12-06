# Design Direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identity
Personal developer portfolio for Sultan Tammam Musyaffa (Web & Android Developer).
Six switchable UI design-movement styles (`Minimalism`, `Neobrutalism`, `Neumorphism`, `Bento Grid`, `Editorial`, and `Nailong 3D`) that transform layout geometry, card/button/input surface physics, borders, shadows, typography, background atmosphere, and the live Three.js 3D WebGL scene while maintaining WCAG AA contrast in both Light and Dark modes.

## Curated UI Design Styles (`data-style`)
1. **Minimalism (Default)**:
   - Dark `#09090B` canvas / `#131316` surface / `#FAFAFA` primary ink / `#A1A1AA` secondary ink
   - Light `#FAFAFA` canvas / `#FFFFFF` surface / `#09090B` primary ink / `#52525B` secondary ink
   - Font: `Outfit`, `1rem` radius, translucent `.spatial-panel` with hairline border and pointer specular highlight, GPU wireframe wave terrain
2. **Neobrutalism**:
   - Light `#FFFDF2` canvas / `#FFFFFF` surface / `#111111` ink / `#FFE600` primary CTA block
   - Dark `#141414` canvas / `#1F1F1F` surface / `#FAFAFA` ink / `#FFE600` primary CTA block (`#111111` ink)
   - Font: `IBM Plex Sans` bold, `2.5px` ink borders, `2px` sharp corners, zero-blur hard offset block shadows (`6px 6px 0 0`), halftone dot canvas, tumbling low-poly 3D wireframe cubes and octahedrons
3. **Neumorphism**:
   - Light `#E8EDF3` monochrome extruded canvas = card surface / `#1E293B` ink / `#475569` muted
   - Dark `#1D2128` monochrome extruded canvas = card surface / `#F1F5F9` ink / `#AEB8C7` muted
   - Font: `Plus Jakarta Sans`, `1.5rem` soft extruded pillow cards with dual opposing outer shadows, concave carved inset inputs, floating matte monochrome 3D spheres
4. **Bento Grid**:
   - Light `#F2F3F5` recessed canvas / `#FFFFFF` crisp solid tiles / `#111318` ink / `#4B5563` muted
   - Dark `#0B0D10` recessed canvas / `#151921` crisp solid tiles / `#F8FAFC` ink / `#9CA8BA` muted
   - Font: `Outfit`, `1.375rem` modular solid tiles + asymmetric 3-column Bento mosaic in `Projects.jsx` (1st and 4th project tiles span 2 columns on `lg+`), isometric 3D wireframe modular bento blocks
5. **Editorial**:
   - Light warm paper `#F7F3EC` / `#FFFDF9` / `#1C1917` ink / `#575049` muted
   - Dark espresso `#141210` / `#1C1917` / `#F5EFE6` ink / `#C8BCAE` muted
   - Font: `Newsreader` serif headings + `Plus Jakarta Sans` body, unboxed transparent print columns with top/bottom ink rules, `0px` sharp controls, rotating sculptural 3D wireframe gallery rings
6. **Nailong 3D (Claymorphism)**:
   - Light buttercream `#FFFAF0` canvas / `#FFFFFF` surface / `#2B1D12` cocoa ink / `#694F3A` muted / `#F6C428` honey pill CTAs
   - Dark cozy cocoa `#17120D` canvas / `#221B14` surface / `#FFF7E6` cream ink / `#D4C0A1` muted / `#F6C428` honey pill CTAs (`#2B1D12` ink)
   - Font: `Fredoka` headings + `Plus Jakarta Sans` body, puffy `1.75rem` 3D claymorphism pillows with glossy top inner highlight + warm honey lip, 3D marshmallow clouds + pastel clay donuts/capsules/spheres world + 4-pose interactive 3D Nailong welcome pet (`NailongPet3D.jsx`)

## Status & Surface Rules
- Real status indicator only: Emerald (`#34D399` dark / `#047857` light, static dot without pulse) for availability and copied confirmation; Red (`#F87171` dark / `#B91C1C` light) for form validation errors.
- `backdrop-blur` capped strictly to Sticky Header and Mobile Drawer (`2` elements max).
- Form input borders maintain >= 3:1 non-text contrast across all styles and themes.
