---
version: alpha
name: Minimalist Emotional Wellness Landing Page Template
description: A dark, meditative landing page designed for anonymous emotional release, featuring a high-contrast monochromatic base with subtle golden accents and organic textures.
colors:
  background: "#0a0b0e"
  text-primary: "#d1d5db"
  text-secondary: "#9ca3af"
  accent: "#c79a5e"
  accent-low-alpha: "rgba(199, 154, 94, 0.04)"
  border-subtle: "rgba(255, 255, 255, 0.03)"
typography:
  headings: "Playfair Display, serif"
  body: "Inter, sans-serif"
  base-size: "16px"
  font-weights:
    light: 300
    normal: 400
    medium: 500
  letter-spacing:
    tight: "-0.025em"
    wide: "0.025em"
spacing:
  section-py: "6rem"
  card-p: "2rem"
rounded:
  sm: "2px"
components:
  button: "{colors.accent-low-alpha} with {colors.accent} text, rounded-sm"
  card: "bg-white/[0.015] border-white/[0.03] p-8 rounded-sm"
---

## Overview
The visual personality is somber, meditative, and ethereal. It utilizes a deep charcoal/black palette to create a sense of "the void," punctuated by a single warm metallic accent (#c79a5e). Density is low, with significant white space (vertical breathing room) to reflect the emotional theme of decompression and solitude. The layout is centered and symmetrical, favoring a linear narrative flow. The interface feels organic rather than mechanical, achieved through subtle background noise and slow, pulsing ambient light effects.

## Colors
- **Primary Surface**: `#0a0b0e` (Deep charcoal/black).
- **Content Accents**: `#c79a5e` (Muted gold/sand) used sparingly for primary buttons, icons, and text selection.
- **Typography**: `#f3f4f6` (Gray-100) for primary headings, `#d1d5db` (Gray-300) for general text, and `#9ca3af` (Gray-400) for metadata or descriptions.
- **Borders & Separation**: High-transparency whites (0.03 opacity) create phantom borders that only reveal themselves on specific displays or hover.

## Typography
- **Serif (Headings)**: Playfair Display. Used for high-impact emotional statements and section titles. Weights range from 400 to 500 with tight tracking.
- **Sans-Serif (Body)**: Inter. Used for instructional text, UI labels, and descriptions. Weights range from 300 (light) to 500 (medium).
- **Size Hierarchy**:
  - Hero Title: 4xl to 6xl responsive.
  - Quotes: xl to 3xl responsive, italicized.
  - Cards: text-lg (headings) and text-xs/sm (descriptions).

## Layout
- **Main Wrapper**: Full-width, single-column flex container with `min-h-screen` and `items-center` for vertical centering of the hero.
- **Grid System**: A responsive grid for feature cards that shifts from 1 column (mobile) to 2 columns (tablet) and up to 3 columns (desktop). Certain cards use `col-span-2` for asymmetrical visual interest.
- **Sectioning**: Heavy use of `py-24` and `py-32` (96px to 128px) for vertical separation.

## Elevation & Depth
- **Ambient Overlay**: A fixed SVG noise filter at 0.025 opacity provides a tactile, analog texture across the entire viewport.
- **Light Blobs**: Large, blurred (100px-120px) radial gradients in the background (`#c79a5e` at 1-1.5% opacity) create a sense of three-dimensional atmospheric depth.
- **Flat UI**: Most components lack traditional shadows, relying instead on high-transparency border changes (0.03 to 0.06 opacity) to indicate interactivity.

## Shapes
- **Corner Radius**: Sharp and minimalist. Components use `rounded-sm` (approx 2px), reinforcing a brittle, delicate aesthetic.
- **Full Circles**: Background light blobs use `rounded-full` but are blurred beyond structural recognition.

## Components
- **Action Button**: Low-transparency gold background with a border. Transitions involve a shift in background and border opacity (500ms duration).
- **Feature Card**: Translucent containers with 1.5px stroke icons (Iconify). Hover states brighten the background slightly and emphasize the border.
- **Iconography**: Solar Linear style icons, rendered in gold-90% for high legibility against dark backgrounds.

## Page Sections
### Hero Section
- **Composition**: Centered vertical stack. H1 followed by a max-width (xl) paragraph and a single call-to-action.
- **Style**: Dramatic typography with `leading-tight`.
- **Motion**: Initial entrance uses a 1200ms ease-in-out translation from Y+6 to 0 with opacity fade.

### How It Works Grid
- **Composition**: Multi-column layout containing five feature cards.
- **Hierarchy**: Uses cards to explain "Void Post," "Timed Burn," etc.
- **Interaction**: Each card responds to hover with a 700ms transition into a brighter surface color.

### Trust Statement
- **Composition**: A centered blockquote in italicized Playfair Display.
- **Atmosphere**: Designed as a visual "pause," utilizing 2xl to 3xl text sizing to command attention without complex UI elements.

### About Teaser
- **Composition**: A horizontal border-top (`white/0.03`) separating a brief paragraph from a text-link with an arrow icon.
- **Link Style**: Thin bottom border that intensifies on hover.

### Footer
- **Composition**: Three-part flex layout (Brand | Links | Copyright).
- **Material**: Uses a `backdrop-blur-sm` and a slightly higher opacity background (`#0a0b0e/80`) to differentiate from the main scroll area.

## Motion & Interaction
- **Scroll Reveal**: Custom Intersection Observer implementation that triggers an entrance animation (1200ms, Y-translation + opacity) when elements enter the 15% threshold of the viewport.
- **Ambient Pulse**: Two background light blobs utilize infinite CSS keyframe animations with 8s and 12s durations respectively to simulate slow breathing.
- **Hover States**: Extended transition durations (500ms to 700ms) to maintain a "slow" and intentional user experience.

## Do's and Don'ts
- **Do**: Use extremely low opacities for borders and backgrounds (1% to 4%).
- **Do**: Maintain generous vertical padding between all sections.
- **Don't**: Use vibrant colors or harsh shadows.
- **Don't**: Use fast or bouncy easing functions for animations; stick to long, smooth `ease-in-out` transitions.

## Accessibility
- **Screen Readers**: `sr-only` class used for section headings (e.g., "How it works") that are visually omitted for aesthetic reasons.
- **Contrast**: High contrast maintained between text (Gray-100/300) and the dark background, despite the minimalist styling.
- **Smooth Scroll**: `scroll-smooth` enabled on the HTML element for eased navigation.

## Assets
- **Icon Library**: https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js
- **Tailwind CDN**: https://cdn.tailwindcss.com
- **Font: Inter**: https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500
- **Font: Playfair Display**: https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap
- **Background Texture**: `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`

### Exported Codebase Asset Inventory
1. embed: https://fonts.gstatic.com
   Context: index.html: markup attribute; index.html: absolute url literal
2. embed: https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;family=Playfair+Display:ital,wght@0,400;0,500;1,400&amp;display=swap
   Context: index.html: markup attribute; index.html: absolute url literal
3. other: /about
   Context: index.html: markup attribute
4. other: /privacy
   Context: index.html: markup attribute
5. other: /terms
   Context: index.html: markup attribute
