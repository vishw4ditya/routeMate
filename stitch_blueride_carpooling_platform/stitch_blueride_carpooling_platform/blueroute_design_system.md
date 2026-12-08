---
name: "BlueRoute Design System"
description: "A modern, trustworthy ocean-blue and crisp-white design system for BlueRoute carpooling and intercity bus travel, accented with warm amber highlights."
---

## Overview

BlueRoute is a modern, welcoming carpooling and intercity bus travel platform designed to make shared travel feel safe, effortless, and transparent. Inspired by cinematic ocean-blue automotive photography and crisp white utility cards, the system pairs deep navy trust anchors with bright ocean-blue calls to action and subtle warm-amber accents for key highlights.

The design style is **Corporate / Modern** with **Ambient Shadows** and generous whitespace: clean sans-serif typography, pill and softly rounded surfaces, clear verification badges, and calm, structured layouts that scale cleanly from mobile to tablet and desktop.

## Colors

The palette centers on deep navy (`#0A2540`) and bright ocean blue (`#1463D6` / `#004CAC`) over pure white (`#FFFFFF`) and cool ice-blue (`#F3F7FD`) surfaces. Warm orange/amber (`#F59E0B` / `#B45309`) is reserved sparingly for headline emphasis, step icons, and rating stars.

- **Primary (`primary` / `primary-container`):** Bright ocean blue for primary buttons, active navigation indicators, and focus rings.
- **Secondary (`secondary` / `inverse-surface`):** Deep navy for hero backdrops, dark-surface headers, footer, and authoritative headings.
- **Tertiary / Accent (`tertiary` / `accent-orange`):** Warm amber for small highlights, star ratings, and step icons.
- **Surfaces:** Pure white (`surface`) for cards and primary containers, paired with cool ice-blue (`surface-container-low`) for alternating page sections.
- **Semantic:** `success` for verified badges and available seats; `warning` for low-seat alerts; `error` for validation states.

```yaml
colors:
  accent-orange: "#F59E0B"
  accent-orange-dark: "#B45309"
  hero-navy: "#071E36"
  hero-ocean: "#0E4C92"
  success: "#15803D"
  success-container: "#DCFCE7"
  warning: "#B45309"
  warning-container: "#FEF3C7"
  light:
    primary: "#004CAC"
    on-primary: "#FFFFFF"
    primary-container: "#1463D6"
    on-primary-container: "#FFFFFF"
    secondary: "#0A2540"
    on-secondary: "#FFFFFF"
    secondary-container: "#D2E4FF"
    on-secondary-container: "#0A2540"
    tertiary: "#904D00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFEDE3"
    on-tertiary-container: "#6E3900"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#0C1D2D"
    surface: "#FFFFFF"
    surface-dim: "#E4EFFF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F7FD"
    surface-container: "#EBF2FC"
    surface-container-high: "#DAE9FF"
    surface-container-highest: "#D3E4FB"
    on-surface: "#0C1D2D"
    surface-variant: "#DEE2F2"
    on-surface-variant: "#424753"
    outline: "#727785"
    outline-variant: "#C2C6D6"
    inverse-surface: "#0A2540"
    inverse-on-surface: "#FFFFFF"
    inverse-primary: "#AFC6FF"
    shadow: "#0A2540"
    scrim: "#071E36"
  dark:
    primary: "#AFC6FF"
    on-primary: "#002D6D"
    primary-container: "#1463D6"
    on-primary-container: "#E2E8FF"
    secondary: "#B0C8EB"
    on-secondary: "#19324D"
    secondary-container: "#314865"
    on-secondary-container: "#9FB7D9"
    tertiary: "#FFB77D"
    on-tertiary: "#4D2600"
    tertiary-container: "#9F5500"
    on-tertiary-container: "#FFE3D0"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#031425"
    on-background: "#D3E4FB"
    surface: "#031425"
    surface-dim: "#031425"
    surface-bright: "#2B3A4D"
    surface-container-lowest: "#000F1F"
    surface-container-low: "#0C1D2D"
    surface-container: "#102132"
    surface-container-high: "#1B2B3D"
    surface-container-highest: "#263648"
    on-surface: "#D3E4FB"
    surface-variant: "#424753"
    on-surface-variant: "#C2C6D6"
    outline: "#8C909F"
    outline-variant: "#424753"
    inverse-surface: "#D3E4FB"
    inverse-on-surface: "#223243"
    inverse-primary: "#0059C7"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

BlueRoute uses a clean dual sans-serif pairing with a technical monospace for booking codes, timestamps, and fare figures: **Radio Canada Big** for headlines and hero statements, **Afacad Flux** for UI controls and body copy, and **Red Hat Mono** for route codes and tabular data.

```yaml
typography:
  display-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Radio Canada Big"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Radio Canada Big"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Radio Canada Big"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Radio Canada Big"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Afacad Flux"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Afacad Flux"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Afacad Flux"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Afacad Flux"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Afacad Flux"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Afacad Flux"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Afacad Flux"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a **Fluid Grid** on mobile (`390px`), a responsive **8-column grid** on tablet (`768px`), and a **12-column Fixed-Max-Width Container** (`1200px` max width) on desktop (`1280px+`). All spacing follows an **8px base scale** with a `4px` micro-step.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Ambient Shadows** tinted with deep navy (`rgba(10, 37, 64, 0.08)` for cards, `rgba(10, 37, 64, 0.14)` for floating search panels) combined with crisp `1px` `outline-variant` borders on inputs and secondary surfaces. Alternating white (`surface`) and soft ice-blue (`surface-container-low`) section bands separate content cleanly without heavy boxes.

## Shapes

Rounded corners communicate approachability and ease of use. Primary CTA buttons and pill badges use `full` (`9999px`), form inputs and small chips use `md` (`12px`), ride cards and panels use `lg` (`16px`), and the hero floating search bar uses `xl` (`24px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and reassuring. Button hovers, focus rings, and toggle transitions land quickly (`150ms`), while cards and drawers enter smoothly (`240ms`) with deceleration easing. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, reassuring, and straightforward. Speak plainly about routes, prices, and safety without travel-marketing fluff.
- **Capitalisation:** Sentence case for headings, labels, navigation, and buttons (except brand/city names and the hero headline).
- **Terminology:** Use **Carpool** for shared car trips, **Bus** for coach routes, **Driver** / **Passenger**, **Seats**, and **Departure** / **Arrival**.
- **Action labels:** Use clear verb phrases (`Search rides`, `Book 1 seat`, `Publish ride`, `Continue to review`).
- **Numbers & dates:** Use `tabular-nums` for all prices (`$24`), times (`08:30 AM`), durations (`3h 15m`), and ratings (`4.9`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
