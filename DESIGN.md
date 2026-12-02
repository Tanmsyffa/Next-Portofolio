# Design Direction

Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Identity
Personal developer portfolio for Sultan Tammam Musyaffa (Web & Android Developer).
Visual language: Architectural 3D-wireframe spatial minimalism on Matte Obsidian (dark) and Warm Alabaster (light), using pure titanium/obsidian monochrome surfaces so the Three.js wireframe terrain stays cohesive behind airy translucent panels without competing colors.

## Palette
- Core neutral (Dark): `#09090B` canvas, `#131316` translucent surface, `#FAFAFA` primary ink, `#A1A1AA` secondary ink, `#E4E4E7` titanium highlight
- Core neutral (Light): `#FAFAFA` canvas, `#FFFFFF` translucent surface, `#09090B` primary ink, `#52525B` secondary ink, `#18181B` obsidian highlight
- Real status indicator only: Emerald (`#34D399` dark / `#047857` light, static dot without pulse) exclusively for work availability and email-copied confirmation

## Typography
- Single unified typeface: `Outfit` across all headings, labels, navigation, body text, and metadata (with `tabular-nums` for aligned numbers, years, and counts)
- Consistent weight hierarchy: `font-semibold` for display and headings, `font-medium` for interactive controls and metadata, `font-normal` for body prose

## Surface & Stroke System
- Ultra-fine `1px` translucent hairlines (`foreground` at 8% opacity, 16% on hover) with subtle inset top sheen (`foreground` at 5%) instead of thick or high-contrast borders
- Consistent corner radii: `rounded-2xl` for primary cards, `rounded-xl` for interactive tiles and buttons, `rounded-lg` for compact tags
- Translucent surfaces (`bg-card/56`) with pointer-reactive neutral specular light on desktop; `backdrop-blur` capped to Sticky Header and Mobile Drawer only
