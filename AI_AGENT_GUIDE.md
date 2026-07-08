# LumenDev Developer Portfolio: Codebase & Architecture Guide for AI Agents

Welcome, Agent. This document outlines the design system, codebase structure, interactive animation architectures, and programming conventions used to build the **LumenDev** developer portfolio. Refer to this specification when refactoring, adding new features, or modifying styles.

---

## 1. Tech Stack & Environment

*   **Build Tool**: Vite (configured in [vite.config.js](file:///c:/Users/Yakub/Documents/lumendev-site/vite.config.js) to host on port `3000` with auto-opening enabled).
*   **CSS Processor**: Dart Sass (compiled automatically by Vite via the `sass` compiler package).
*   **Javascript**: Vanilla JS (ES6+) with zero external dependencies.
*   **Fonts**: loaded via Google Fonts link inside `head` of [index.html](file:///c:/Users/Yakub/Documents/lumendev-site/index.html):
    *   Title typography: `Space Grotesk` (weights 500, 700, 800)
    *   Body text typography: `Inter` (weights 400, 500, 600, 700)
*   **Assets Constraints**: All iconography, graphics, and backgrounds must be drawn via CSS gradients, pure SVG paths, or HTML5 Canvas. **Do not use raster formats (.png, .jpg).**

---

## 2. File and Directory Structure

```text
lumendev-site/
├── index.html              # Main semantic HTML5 template & data-i18n keys
├── vite.config.js          # Dev server and build settings
├── package.json            # Script targets (dev, build, preview) and dependencies
├── src/
│   ├── main.js             # Javascript controllers: canvas, marquee loop, i18n, contact validation
│   └── scss/
│       ├── style.scss      # Master stylesheet (imports all other parts in dependency order)
│       ├── _variables.scss # Colors, fonts, transitions, and layout variables
│       ├── _mixins.scss    # Breakpoints, glassmorphism, flexbox, and neon glow helpers
│       ├── _base.scss      # Resets, HTML scroll parameters, customized scrollbars, selections
│       ├── _animations.scss# CSS keyframes (glitches, pulses, bounces, fades)
│       ├── components/
│       │   ├── _logo.scss  # Glitch logo styling (chromatic aberrations, red/cyan offsets)
│       │   ├── _header.scss# Fixed header positioning, scroll pill morph, and mobile menu dropdown
│       │   ├── _button.scss# Primary, secondary, outlined and pulsing buttons
│       │   └── _card.scss  # Price pills, SVG containers, tag badges and links inside card elements
│       └── sections/
│           ├── _hero.scss  # Layout for H1 content, buttons, canvas canvas layout, and scroll mouse
│           ├── _about.scss # Tech marquee container and 2-column info grids
│           ├── _services.scss# 3-column service grid specifications
│           ├── _projects.scss# Filters and projects catalog layouts
│           ├── _contact.scss # Direct contact list, social anchor overlays, and text inputs
│           └── _footer.scss# Copyright alignments and footer branding
```

---

## 3. Design System & SCSS Variable Values

Refer to [_variables.scss](file:///c:/Users/Yakub/Documents/lumendev-site/src/scss/_variables.scss) and [_mixins.scss](file:///c:/Users/Yakub/Documents/lumendev-site/src/scss/_mixins.scss) for styling guidelines:

### Colors
*   `$color-charcoal`: `#0B0B0F` (primary dark background)
*   `$color-charcoal-card`: `#0D0D11` (dark card backdrop background)
*   `$color-neon-blue`: `#00E5FF` (neon blue accent glow)
*   `$glow-shadow`: `0 0 15px rgba(0, 229, 255, 0.5)` (neon glow filters shadow)
*   `$color-text-gray`: `#A0A0B0` (secondary body copy color)

### Highlight Selection Style
Custom selection rule in [_base.scss](file:///c:/Users/Yakub/Documents/lumendev-site/src/scss/_base.scss) colors highlighted text in a translucent neon blue:
```scss
::selection {
  background-color: rgba(0, 229, 255, 0.25);
  color: #ffffff;
}
```

### Layout Breakpoints
Use the `@mixin respond-to($breakpoint)` helper:
- `mobile` (up to `767px`)
- `tablet` (from `768px` to `1023px`)
- `desktop` (from `1024px` upwards)

---

## 4. Key Interactive Components & Logic

### 4.1 Glitch Logo Component
*   **Location**: `.logo-glitch` inside [_logo.scss](file:///c:/Users/Yakub/Documents/lumendev-site/src/scss/components/_logo.scss)
*   **Logic**: Centers a bold letter **L** inside a neon-blue border box. 
*   **Glitch Effect**: Implemented using pure CSS keyframes on `:before` and `:after` pseudo-elements. Slices and shifts the letters horizontally with red (`#FF0055`) and cyan (`#00E5FF`) color offsets to simulate a chromatic aberration lens error.

### 4.2 Fixed Centered Header (Scroll Morph)
*   **Location**: [_header.scss](file:///c:/Users/Yakub/Documents/lumendev-site/src/scss/components/_header.scss)
*   **Centering Trick**: Centered on the viewport using coordinates offset:
    ```scss
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 100%;
    height: 60px;
    ```
*   **Scroll Morph**: When page scrolls `window.scrollY > 20`, Javascript appends the class `.header--scrolled`. This transitions the layout to a compact pill shape (`max-width: 1200px`, `width: calc(100% - 40px)`) with rounded corners (`border-radius: 9999px`), thin neon-blue border, and glassmorphic backing (`backdrop-filter: blur(12px)`).
*   **Smoothness**: The height is kept constant at `60px` to prevent layout reflow stutter. All transitioning attributes are pre-initialized with empty values on the base `.header` class.

### 4.3 Canvas Grid Distortion (Black Hole Effect)
*   **Location**: `#hero-canvas` inside [main.js](file:///c:/Users/Yakub/Documents/lumendev-site/src/main.js)
*   **Logic**: Draws a uniform grid of particles spaced by `32px`.
*   **Distortion Force**: Compares particle positions against mouse coordinates. Inside an interaction radius of `150px`, the loop warps dots away from the cursor:
    $$\text{force} = \frac{\text{maxDistance} - \text{distance}}{\text{maxDistance}}$$
    $$\text{x} = \text{baseX} + \frac{\text{dx}}{\text{distance}} \times \text{force} \times 20$$
*   **Spotlight**: Renders a radial glow gradient at the mouse pointer, fading from `rgba(0, 229, 255, 0.15)` to transparent, making grid nodes glow in neon-blue as the cursor approaches them.

### 4.4 Infinite Tech Marquee Slider
*   **Location**: `#marquee-track` inside [main.js](file:///c:/Users/Yakub/Documents/lumendev-site/src/main.js)
*   **Dynamic Duplication**: The script reads the first `8` unique tags in the track and duplicates them **6 times** in the DOM on load. This guarantees the slider is wider than any viewport (even on dual-screen or 4K monitors) and will not show white space during scroll.
*   **Animation**: Translated left by a `currentX` coordinate inside a `requestAnimationFrame` loop. Resets seamlessly by adding one set's width (`trackWidth / 6`) when offset shifts past it:
    ```javascript
    if (currentX <= -singleSetWidth) { currentX += singleSetWidth; }
    ```
*   **Inertial Slowdown**: Eased deceleration (slows down speed by 70% on hover) and acceleration (returns to base speed on mouse leave) using linear interpolation:
    ```javascript
    currentSpeed += (targetSpeed - currentSpeed) * 0.08;
    ```

---

## 5. Localization System (i18n)

Dual-language toggle (EN/RU) is configured in [main.js](file:///c:/Users/Yakub/Documents/lumendev-site/src/main.js):
*   **Text nodes**: Mapped using the `data-i18n` attribute.
*   **Input Placeholders**: Mapped using attributes `data-placeholder-en` and `data-placeholder-ru`.
*   **Persistence**: Language selection is saved in `localStorage.getItem('lumendev_lang')`.
*   **Implementation Flow**: Whenever language changes:
    1. Update node text via `element.innerHTML = translations[lang][key]`.
    2. Read placeholder text via `element.getAttribute('data-placeholder-' + lang)` and write to `placeholder`.
    3. Toggle active class `.lang-switcher__btn--active`.

---

## 6. Project Filters

*   **Location**: Section 7 in [main.js](file:///c:/Users/Yakub/Documents/lumendev-site/src/main.js)
*   **Trigger**: Buttons matching `.projects__filter-btn` toggle categories (`all`, `web-apps`, `ai-solutions`).
*   **Animation**: Project cards matching the category get the `.fade-in` animation class. Mismatched cards get the `.fade-out` class and, after a `400ms` transition delay, are hidden using the `.filtered-out` class (`display: none`).

---

## 7. Contact Form Validator & glows

*   **Location**: Section 8 in [main.js](file:///c:/Users/Yakub/Documents/lumendev-site/src/main.js)
*   **Validations**: Validates name, email formatting, and message length on form submit.
*   **Error Indication**: Invalid inputs receive red borders and glowing boxes (`border-color: #FF3366; box-shadow: 0 0 10px rgba(255, 51, 102, 0.25)`). Glowing outlines clear automatically as soon as the user starts typing inside the field.
*   **Feedback Alert**: Success and error statements are displayed in green/red text glows and fade out after `5s`.

---

## 8. Development & Build Operations

Run the following command blocks to work with the project:

### Run Development Server
```bash
npm run dev
```
*(Hosts local server on `http://localhost:3000` with hot module replacement HMR).*

### Compile Production Build
```bash
npm run build
```
*(Compiles Sass, minifies CSS/JS assets, and generates optimized artifacts inside `/dist`).*
