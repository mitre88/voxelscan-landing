# Design System — AI Scan 3D Product Site

## Aesthetic Direction
**Expressive Material Design 3 (M3) Industrial-Tactile Product Showcase** — Google Hardware / Material You 3 tonal elevation combined with Swiss CAD precision. Quiet neutral porcelain surfaces in Light mode and deep precision obsidian-slate in Dark mode, anchored by the real app icon's burnt terracotta-orange (`#C85000` interactive primary in Light, `#FF9447` in Dark, `#F77D23` brand mark), CAD blueprint slate-teal secondary, and on-device privacy emerald tertiary.

## Color Architecture (OKLCH)
All colors are defined as semantic CSS variables in `app/globals.css` under `:root` (Light default) and `.dark` (Dark mode):
- `--md-bg`, `--md-surface-lowest`, `--md-surface-low`, `--md-surface`, `--md-surface-high`, `--md-surface-highest`
- `--md-on-surface` (primary ink, >= 14:1 Light / >= 13:1 Dark), `--md-on-surface-variant` (secondary ink, >= 6.5:1)
- `--md-outline`, `--md-outline-variant`
- `--md-primary`, `--md-on-primary`, `--md-primary-brand`, `--md-primary-container`, `--md-on-primary-container`
- `--md-secondary`, `--md-secondary-container`, `--md-on-secondary-container`
- `--md-tertiary`, `--md-tertiary-container`, `--md-on-tertiary-container`
- `--md-error`, `--md-error-container`, `--md-on-error-container`

## Typography (`next/font/google`)
- **Display**: `Bricolage_Grotesque` (600, 700, 800) — `--font-display`, letter-spacing `-0.025em`, `text-wrap: balance`, Hero `clamp(2.5rem, 4.8vw, 4.5rem)`.
- **Body / UI**: `Figtree` (400, 500, 600, 700) — `--font-sans`, `text-wrap: pretty`, max prose measure `68ch`.
- **Technical Specs / CAD JSON**: `JetBrains_Mono` (400, 500, 600) — `--font-mono`, restricted strictly to JSON payloads, dimensions, file extensions, and mesh specs.

## Shape & Elevation Scale
- **M3 Full Pill** (`rounded-full`): Filled/Tonal/Outlined buttons, Assist/Filter chips, Segmented buttons, Navigation indicator pills.
- **M3 Cards & Containers** (`rounded-2xl` / 16px max): Bento tiles, stepper panels, format hub, QR containers (no 32px+ over-rounding, no nested ghost cards combining border + blur >= 16px shadow).
- **Tonal Elevation**: Depth comes from stepped `--md-surface-*` luminance levels rather than heavy drop shadows or decorative blur/glass. Subtle `0 1px 3px` + `0 2px 6px` elevation shadows only on raised interactive M3 buttons/active controls when needed.

## Signature Elements
- **Live Scannable App Store QR Card**: Crisp inline vector SVG QR (`qrcode` ECC M) over an invariant pure-white quiet zone (`#FFFFFF`) with `#111318` modules in both Light and Dark modes.
- **Interactive Real-Device Showcase**: M3 Segmented control switching genuine app captures (`iPhone Pro`, `iPhone Duo`, `Galería 3D`, and 15s `Demo Video` with play/pause & reduced-motion fallback).
- **Interactive Export & CAD JSON Hub**: M3 tabs exposing STL (mm), USDZ, OBJ, PLY, and the real `CADAnalysis` JSON schema from `CADAnalysisService.swift`.

## Accessibility & Motion
- WCAG AA contrast verified in both Light and Dark themes.
- Semantic HTML landmarks, skip link, explicit `aria-label` on icon buttons, `aria-expanded` on disclosures, `aria-selected` + arrow-key support on tabs, `aria-live="polite"` for copy confirmation.
- Visible `:focus-visible` outline (`2px solid var(--md-primary)` with `2px` offset) on every interactive control.
- Staggered entrance animations enhance an already-visible default (never permanently stuck at `opacity: 0`) and stop cleanly under `prefers-reduced-motion: reduce`.
