# Design Direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identity
Personal developer portfolio for Sultan Tammam Musyaffa (Web & Android Developer).
Visual language: Architectural 3D-wireframe spatial minimalism on Matte Obsidian (dark) and Warm Alabaster (light), letting the interactive Three.js wireframe terrain stay visible behind open hairline-structured content rather than buried under opaque nested cards.

## Palette
- Core neutral (Dark): `#09090B` canvas, `#111114` surface, `#FAFAFA` primary ink, `#A1A1AA` secondary ink
- Core neutral (Light): `#FAFAFA` canvas, `#FFFFFF` surface, `#09090B` primary ink, `#52525B` secondary ink
- Single deliberate accent: Electric Indigo (`#818CF8` dark / `#4338CA` light) reserved for active indicators, focus rings, and interactive hover highlights
- Real status indicator: Emerald `#10B981` (static dot, no pulse) exclusively for work availability

## Typography
- Display & body: `Outfit` (geometric precision matching the 3D wireframe aesthetic)
- Technical metadata: `JetBrains Mono` (indices, years, counts, tags, email only)

## Identity Motif & Surface Rules
- Open `1px` architectural hairlines and corner registration crosshairs (`+`) instead of card-inside-card boxes
- Translucent surface fills (`bg-card/75`) without page-wide glassmorphism (`backdrop-blur` capped to Sticky Header and Mobile Drawer only)
- Pointer-reactive specular border/spotlight hover on desktop; clean tactile `:active` states and 44px minimum touch targets on mobile
