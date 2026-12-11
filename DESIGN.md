# Design Direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 3

## Identity
Personal developer portfolio for Sultan Tammam Musyaffa (Web & Android Developer).
Six switchable UI design-movement styles (`Minimalism`, `Neobrutalism`, `Cinematic 3D`, `Kinetic Studio`, `Editorial`, and `Nailong 3D`) that transform layout geometry, card/button/input surface physics, borders, shadows, typography, background atmosphere, interactive sections, and the live Three.js 3D WebGL scene while maintaining WCAG AA contrast in both Light and Dark modes.

## Curated UI Design Styles (`data-style`)
1. **Minimalism (Default)**:
   - Dark `#09090B` canvas / `#131316` surface / `#FAFAFA` primary ink / `#A1A1AA` secondary ink
   - Light `#FAFAFA` canvas / `#FFFFFF` surface / `#09090B` primary ink / `#52525B` secondary ink
   - Font: `Outfit`, `1rem` radius, translucent `.spatial-panel` with hairline border and pointer specular highlight, GPU wireframe wave terrain
2. **Neobrutalism**:
   - Light `#FFFDF2` canvas / `#FFFFFF` surface / `#111111` ink / `#FFE600` primary CTA block
   - Dark `#141414` canvas / `#1F1F1F` surface / `#FAFAFA` ink / `#FFE600` primary CTA block (`#111111` ink)
   - Font: `IBM Plex Sans` bold, `2.5px` ink borders, `2px` sharp corners, zero-blur hard offset block shadows (`6px 6px 0 0`), halftone dot canvas, tumbling low-poly 3D wireframe cubes and octahedrons
3. **Cinematic 3D (Ori Koji inspired)**:
   - Dark `#050506` pitch-black canvas / `#FFFFFF` primary ink / `#A1A1AA` muted / `#38C7F4` ice-cyan highlight
   - Light `#F8FAFC` surgical canvas / `#09090B` primary ink / `#475569` muted / `#0369A1` deep cyan highlight
   - Font: `Outfit`, sleek hairline panels with cyan hover edge, crisp pill CTAs, interactive `+` workflow accordion (`Services.jsx`), monumental 2-column cyan-hover footer (`Footer.jsx`), and scroll-driven 3D sculptural prism with glowing cyan LEDs (`ThreeBackground.jsx`)
4. **Kinetic Studio (CalumCC inspired)**:
   - Light `#F5EFE6` warm cream canvas / `#141414` ink / `#CC2417` vermilion red pill CTAs / contrasting `#161618` deep charcoal bands for Projects & Skills with `#FFFFFF` cards inside
   - Dark `#141416` charcoal canvas / `#F5EFE6` cream ink / `#CC2417` vermilion pill CTAs / `#1E1E22` cards
   - Font: `Plus Jakarta Sans`, oversized ALL-CAPS display headings, right-edge vertical vermilion scroll progress rail (`Header.jsx`), sticky stacking 2-column split project showcase cards on desktop `lg+` (smooth normal vertical flow on tablet/mobile), closing pill contact grid (`Footer.jsx`), and lightweight editorial wireframe motion planes (`ThreeBackground.jsx`)
5. **Editorial**:
   - Light warm paper `#F7F3EC` / `#FFFDF9` / `#1C1917` ink / `#575049` muted
   - Dark espresso `#141210` / `#1C1917` / `#F5EFE6` ink / `#C8BCAE` muted
   - Font: `Newsreader` serif headings + `Plus Jakarta Sans` body, unboxed transparent print columns with top/bottom ink rules, `0px` sharp controls, rotating sculptural 3D wireframe gallery rings
6. **Nailong 3D (Claymorphism)**:
   - Light buttercream `#FFFAF0` canvas / `#FFFFFF` surface / `#2B1D12` cocoa ink / `#694F3A` muted / `#F6C428` honey pill CTAs
   - Dark cozy cocoa `#17120D` canvas / `#221B14` surface / `#FFF7E6` cream ink / `#D4C0A1` muted / `#F6C428` honey pill CTAs (`#2B1D12` ink)
   - Font: `Fredoka` headings + `Plus Jakarta Sans` body, puffy `1.75rem` 3D claymorphism pillows with glossy top inner highlight + warm honey lip, 3D marshmallow clouds + pastel clay donuts/capsules/spheres world + 4-pose interactive 3D Nailong welcome pet (`NailongPet3D.jsx`)

## Motion Grammar
- Zajno's motion guide is a reference for craft: motion gives the scroll a readable rhythm and directs attention through easing, delay, masked reveals, transform, depth, parallax, and zoom. The portfolio keeps its own type, palette, layout, and content.
- **Cinematic 3D** uses eased camera travel, layered parallax, masked image transitions, and a three-beat scroll story to guide attention through the work.
- **Kinetic Studio** uses staggered movement, decisive changes in direction, and controlled overshoot to give project and type transitions a tactile editorial rhythm.
- **Nailong 3D** uses anticipation, squash and stretch, follow-through, scroll-reactive media, and tap reactions so the mascot feels responsive and playful.
- Mobile and tablet keep each style's composition and motion sequence. They reduce render resolution, geometry detail, and frame rate instead of removing scene elements or interactions.
- All three styles keep their full motion sequence; ambient motion can be paused with the visible pause control where provided.

## Status & Surface Rules
- Real status indicator only: Emerald (`#34D399` dark / `#047857` light, static dot without pulse) for availability and copied confirmation; Red (`#F87171` dark / `#B91C1C` light) for form validation errors.
- `backdrop-blur` capped strictly to Sticky Header and Mobile Drawer (`2` elements max).
- Form input borders maintain >= 3:1 non-text contrast across all styles and themes.
