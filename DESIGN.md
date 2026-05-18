---
name: Steamy Mugs
colors:
  surface: '#fff8f5'
  surface-dim: '#e8d7cb'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1e8'
  surface-container: '#fcebde'
  surface-container-high: '#f7e5d9'
  surface-container-highest: '#f1dfd3'
  on-surface: '#221a13'
  on-surface-variant: '#4f4540'
  inverse-surface: '#382f26'
  inverse-on-surface: '#ffeee1'
  outline: '#81756f'
  outline-variant: '#d3c3bd'
  surface-tint: '#705a4f'
  primary: '#25160e'
  on-primary: '#ffffff'
  primary-container: '#3c2a21'
  on-primary-container: '#aa9084'
  inverse-primary: '#dec1b3'
  secondary: '#735c00'
  on-secondary: '#ffffff'
  secondary-container: '#fed65b'
  on-secondary-container: '#745c00'
  tertiary: '#1d1912'
  on-tertiary: '#ffffff'
  tertiary-container: '#322d26'
  on-tertiary-container: '#9c948a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#fbdcce'
  primary-fixed-dim: '#dec1b3'
  on-primary-fixed: '#281810'
  on-primary-fixed-variant: '#574238'
  secondary-fixed: '#ffe088'
  secondary-fixed-dim: '#e9c349'
  on-secondary-fixed: '#241a00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#ebe1d6'
  tertiary-fixed-dim: '#cec5bb'
  on-tertiary-fixed: '#1f1b14'
  on-tertiary-fixed-variant: '#4c463e'
  background: '#fff8f5'
  on-background: '#221a13'
  surface-variant: '#f1dfd3'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
  max-width: 1280px
---

## Brand & Style

The design system is engineered to evoke the sensory experience of a high-end, boutique roastery. The brand personality is "Refined Comfort"—balancing the precision of a luxury tech brand with the warmth of a local gathering spot. The target audience is the discerning coffee enthusiast who appreciates craft, quality, and a tranquil environment.

The design style is **Luxury Minimalism** infused with **Glassmorphism**. It prioritizes heavy whitespace (or "cream-space"), generous margins, and high-quality photography. Visual interest is generated through depth and material honesty rather than decorative clutter. The UI should feel like a quiet, sunlit corner of a premium café: calm, intentional, and expensive.

## Colors

The palette is rooted in the organic tones of the coffee brewing process.
- **Primary (Dark Coffee):** Used for primary text, deep-tone backgrounds, and brand-heavy components.
- **Secondary (Subtle Gold):** Reserved for interactive highlights, premium status indicators, and subtle accents that signify quality.
- **Tertiary (Cream/Beige):** Used for secondary surfaces, grouping related content, and providing a soft alternative to pure white.
- **Matte Black:** Reserved for absolute contrast, specifically in navigation bars or high-impact footer sections.
- **Warm White:** The primary canvas color, ensuring the interface feels breathable and clean.

## Typography

This design system utilizes a sophisticated typographic pairing to balance heritage and modernity.
- **Headlines:** Playfair Display provides a literary, editorial feel. Use tight letter-spacing for large display titles to maintain a premium "magazine" aesthetic.
- **Body & UI:** Manrope offers a clean, geometric counterpoint. Its high legibility and modern structure keep the interface feeling contemporary and efficient.
- **Labels:** Use uppercase Manrope with increased letter-spacing for category headers and small UI descriptors to create a sense of organized luxury.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain "Apple-level" control over line lengths and image focal points, transitioning to a fluid model on smaller screens.

- **Desktop:** 12-column grid with a 1280px max-width. Use generous 80px (xl) vertical spacing between major sections to emphasize exclusivity.
- **Tablet:** 8-column grid with 32px margins. 
- **Mobile:** 4-column grid with 20px margins.

Spacing should favor the larger end of the scale. Elements should never feel cramped; when in doubt, increase the `lg` or `xl` padding to allow the high-quality imagery of the coffee and café environment to "breathe."

## Elevation & Depth

Depth is conveyed through a mixture of **Glassmorphism** and **Ambient Shadows**.

1.  **Surfaces:** Use semi-transparent layers for navigation bars and floating overlays. Apply a `20px` backdrop blur with a 10% opacity Warm White fill to create a "frosted glass" effect over coffee photography.
2.  **Shadows:** Avoid harsh, black shadows. Use soft, ultra-diffused shadows tinted with the Primary Coffee color (e.g., `#3C2A21` at 5-8% opacity). This creates a "warm glow" rather than a clinical lift.
3.  **Tonal Tiers:** Use the Tertiary Cream color for secondary containers to create a natural hierarchy without relying on shadows for every element.

## Shapes

The shape language is **Rounded**, reflecting the soft curves of ceramic mugs and organic coffee beans.

- **Standard Elements:** Use `0.5rem` (8px) for buttons and input fields to maintain a professional, structured look.
- **Cards & Featured Sections:** Use `1rem` (16px) or `1.5rem` (24px) for larger containers to emphasize comfort and approachability.
- **Interactive Accents:** Small chips and tags may use a full pill-shape to distinguish them from functional buttons.

## Components

- **Buttons:** Primary buttons use the Dark Coffee background with Warm White text. Secondary buttons use a Subtle Gold outline with a slight shimmer effect on hover.
- **Cards:** Product cards should feature a Cream background or a Glassmorphic overlay. Images should use a subtle 1px inner stroke in a lighter coffee shade to define edges.
- **Input Fields:** Use a minimalist approach—bottom border only or a very light Cream fill with no border. Focus states are indicated by a Subtle Gold bottom border.
- **Chips/Filters:** Use rounded pill shapes with Tertiary Cream backgrounds. Active states should transition to Dark Coffee with White text.
- **Lists:** Menu items should use high typographic contrast—Playfair Display for the item name and Manrope for the description and price. Use a dotted leader line to connect the name to the price for a classic café feel.
- **Navigation:** A floating, glassmorphic header that shrinks slightly on scroll. Use the Matte Black for the mobile menu overlay to create a high-contrast, premium "night mode" feel.