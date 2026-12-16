# Mohini Creation — Design System & Implementation Tokens

## Visual Identity & Palette (`src/styles.css`)

All semantic surface, ink, and accent tokens are defined on `:root` using OKLCH:

| Token                  | Value                                          | Usage                                          |
| ---------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `--background`         | `oklch(0.975 0.012 80)`                        | Warm cream canvas                              |
| `--foreground`         | `oklch(0.22 0.015 40)`                         | Primary charcoal-sepia ink                     |
| `--card`               | `oklch(0.992 0.006 80)`                        | Elevated card surfaces                         |
| `--primary`            | `oklch(0.44 0.14 10)`                          | Brand maroon CTA and active highlights         |
| `--primary-foreground` | `oklch(0.985 0.008 80)`                        | Cream text on primary surfaces                 |
| `--secondary`          | `oklch(0.945 0.018 72)`                        | Soft blush-cream secondary containers & footer |
| `--muted`              | `oklch(0.93 0.014 72)`                         | Subtle placeholder media & chip backgrounds    |
| `--muted-foreground`   | `oklch(0.45 0.02 40)`                          | Supporting body copy and metadata              |
| `--accent`             | `oklch(0.925 0.032 18)`                        | Selected pill highlight surface                |
| `--accent-foreground`  | `oklch(0.34 0.11 10)`                          | Deep maroon text on accent pills               |
| `--gold`               | `oklch(0.55 0.115 78)`                         | Decorative gold numerals and tailoring accents |
| `--destructive`        | `oklch(0.55 0.2 27)`                           | Inline form validation errors                  |
| `--border` / `--input` | `oklch(0.88 0.018 72)` / `oklch(0.84 0.02 72)` | Hairline borders and form field strokes        |

## Typography

- **Display (`--font-display`)**: `"Cormorant Garamond", Georgia, serif` (`500`, `600`, italic `500`)
- **UI & Body (`--font-sans`)**: `"Jost", system-ui, sans-serif` (`400`, `500`, `600`)

## Layout, Overflow & Touch Targets

- **No horizontal scroll leakage**: `html` and `body` use `overflow-x: clip` and `overscroll-behavior-x: none`; animated grid sections isolate horizontal slide offsets with `overflow-x-clip`.
- **Touch targets**: Primary/outline buttons (`btn-primary`, `btn-outline`), category `tab` pills, media filter toggles, lightbox controls, modal dots (`min-h-11 min-w-6`), radio choice pills, consent checkbox labels, and footer navigation links maintain >= 44px hit height (`min-h-11`).

## Motion Architecture

1. **Inline Tailoring Splash (`#splash` in `src/routes/__root.tsx`)**: Renders immediately before React hydration on `#FBF5EC` using inline SVG + needle-and-thread animation (`2.6s` minimum, waits for `window` load + `app-ready` + hero image decode, `6s` hard cap, replays on full page loads). Respects `prefers-reduced-motion: reduce`.
2. **Scroll Reveal (`<Reveal>` + `.reveal*` in `src/styles.css`)**: Wait-gated on `splash-done`; observes elements once via `IntersectionObserver` (`threshold: 0.15`, `rootMargin: "0px 0px -60px 0px"`), restricts animations to `transform` and `opacity` (max `40px` slide), and only enables `will-change` prior to `.is-visible`.
3. **Carousel (`VideoCarousel3D`)**: Respects Framer Motion `useReducedMotion()`, binds `will-change-transform` only while dragging, and pauses offscreen/pre-splash playback.
