---
name: Gourmet Ethereal
colors:
  surface: '#fbf9f4'
  surface-dim: '#dbdad5'
  surface-bright: '#fbf9f4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ee'
  surface-container: '#f0eee9'
  surface-container-high: '#eae8e3'
  surface-container-highest: '#e4e2dd'
  on-surface: '#1b1c19'
  on-surface-variant: '#444845'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f1ec'
  outline: '#747875'
  outline-variant: '#c4c7c4'
  surface-tint: '#5c5f5d'
  primary: '#181b19'
  on-primary: '#ffffff'
  primary-container: '#2d302e'
  on-primary-container: '#959895'
  inverse-primary: '#c5c7c4'
  secondary: '#96482e'
  on-secondary: '#ffffff'
  secondary-container: '#fd9979'
  on-secondary-container: '#763017'
  tertiary: '#101e16'
  on-tertiary: '#ffffff'
  tertiary-container: '#25332a'
  on-tertiary-container: '#8b9b8f'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e3e0'
  primary-fixed-dim: '#c5c7c4'
  on-primary-fixed: '#191c1a'
  on-primary-fixed-variant: '#444745'
  secondary-fixed: '#ffdbd0'
  secondary-fixed-dim: '#ffb59e'
  on-secondary-fixed: '#390b00'
  on-secondary-fixed-variant: '#783119'
  tertiary-fixed: '#d6e7d9'
  tertiary-fixed-dim: '#bacbbe'
  on-tertiary-fixed: '#111e16'
  on-tertiary-fixed-variant: '#3b4a40'
  background: '#fbf9f4'
  on-background: '#1b1c19'
  surface-variant: '#e4e2dd'
typography:
  display-lg:
    fontFamily: ebGaramond
    fontSize: 64px
    fontWeight: '500'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: ebGaramond
    fontSize: 40px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: ebGaramond
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
  headline-md:
    fontFamily: ebGaramond
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: hankenGrotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: hankenGrotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: hankenGrotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: hankenGrotesk
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  unit: 8px
  container-padding: 64px
  gutter: 32px
  section-gap: 128px
  glass-padding: 40px
---

## Brand & Style
The design system embodies a "refined and gourmet" persona, shifting away from playful vibrancy toward an elegant, airy, and editorial aesthetic. It is tailored for a sophisticated audience that values culinary artistry and high-end lifestyle experiences.

The visual style is a blend of **Minimalism** and **Glassmorphism**. It utilizes generous whitespace and an asymmetric layout to create a breathable, high-fashion magazine feel. Backgrounds are not static; they are dynamic, featuring soft, blurry gradients that suggest heat, steam, or fresh ingredients without being literal. Translucent surfaces and subtle backdrop blurs provide a sense of depth and lightweight sophistication.

## Colors
The palette is grounded in a muted, organic spectrum that evokes a high-end kitchen environment.

- **Primary (Charcoal):** Used for primary typography and high-contrast UI actions. It provides the "ink" for the editorial feel.
- **Secondary (Terracotta):** A warm, earthy accent used sparingly for price tags, notifications, or call-to-action highlights.
- **Tertiary (Sage):** A muted green used for secondary accents, background gradients, and success states, connecting the UI to fresh herbs and nature.
- **Neutral (Cream):** The base surface color. It is softer than pure white, providing a warm, parchment-like canvas for the glassmorphic layers.

Backgrounds should frequently use a mix of these colors in large, low-opacity radial blurs to create a "glow" effect behind glass panels.

## Typography
The typography strategy relies on the high-contrast pairing of a classical serif and a technical sans-serif.

**EB Garamond** is used for all headings and display text. It should be set with tight tracking for large sizes to maintain an editorial, "prestige" look. It conveys authority and craftsmanship.

**Hanken Grotesk** handles all functional UI elements, body text, and labels. It provides a clean, modern counterpoint to the serif, ensuring high legibility and a contemporary edge. Labels should often use uppercase styling with increased letter spacing to emphasize the systematic nature of the UI.

## Layout & Spacing
This design system uses a fluid, asymmetrical grid that prioritizes breathing room over density.

- **Asymmetry:** Content should not always be centered. Use 12-column grids but allow imagery (like food photography) to break out of containers or overlap borders to create a 3D, layered effect.
- **Margins:** Desktop layouts require wide "safe zones" (64px+) to maintain the airy feeling.
- **Reflow:** On mobile, the overlapping elements should stack vertically, but maintain high-top margins (128px+) between major sections to prevent visual clutter.
- **Depth Layering:** Spacing is used to define "stacks." Glass panels should have generous internal padding (40px) to feel premium.

## Elevation & Depth
Depth is created through **Glassmorphism** and soft, ambient shadows rather than traditional z-index layers.

- **Glass Panels:** Containers use a semi-transparent background (e.g., `rgba(255, 255, 255, 0.4)`) with a high `backdrop-filter: blur(20px)`.
- **Borders:** Panels are defined by ultra-thin (1px), low-opacity white borders that act as a "highlight" on the edge of the glass.
- **Shadows:** Shadows are highly diffused and tinted with the background color (e.g., a soft terracotta shadow for elements near warm gradients). Use a blur radius of 40px-60px with 5% opacity for a subtle lift.
- **Overlays:** Imagery should be the highest layer, often casting a soft shadow onto the glass panels beneath them.

## Shapes
The shape language is dominated by extreme roundedness to evoke softness and organic fluidity.

- **Main Containers:** Use `rounded-4xl` (approx 2rem to 3rem) for large glass panels and section containers.
- **UI Elements:** Buttons and small cards use pill-shaped (`rounded-full`) or `rounded-2xl` corners.
- **Images:** Food photography should either be perfectly circular or have the same `rounded-4xl` treatment as the containers to ensure a cohesive, "soft-edged" universe.

## Components

- **Buttons:**
    - *Primary:* Solid Charcoal with white Hanken Grotesk text. Pill-shaped.
    - *Secondary:* Ghost style with a 1px charcoal border or a low-contrast cream fill.
    - *Action:* Small circular buttons for navigation (e.g., arrows) with backdrop-blur.

- **Cards:**
    - Cards should never be solid. Use the glassmorphic recipe (blur + translucent fill + thin border).
    - Content within cards should have high internal margins.
    - Product cards (e.g., menu items) should feature an image that physically overflows the top or side of the card boundary.

- **Inputs & Fields:**
    - Minimalist approach: A single underline or a very soft, rounded-xl glass container. 
    - Focus states use a subtle color shift in the terracotta accent.

- **Chips & Tags:**
    - Small, pill-shaped tags used for categories or prices. Use the secondary terracotta color for price "bubbles" to make them pop against the neutral palette.

- **Navigation:**
    - Use a floating glass bar or a very minimal top-aligned layout with wide spacing between links.
