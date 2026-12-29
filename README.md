# AI Scan 3D — Product Website

Material Design 3 product website for **AI Scan 3D** (formerly VoxelScan), an on-device LiDAR 3D scanner for iPhone, iPad Pro, and iPhone Duo.

- **App Store**: https://apps.apple.com/app/id6762030292
- **Live Site**: https://voxelscan-landing.vercel.app
- **Support**: https://voxelscan-landing.vercel.app/support · `bedr10_capacitacion@hotmail.com`
- **Privacy Policy**: https://voxelscan-landing.vercel.app/privacy

## Features
- Material Design 3 OKLCH tonal surfaces with Light and Dark themes (`lib/ThemeContext.tsx`)
- Real inline SVG QR code (`qrcode`) encoding the live App Store URL
- Interactive example, app screenshots from the simulator, and a 15 s product video
- Five illustrated projects with links to the corresponding export format or capture guide
- A local preflight checklist and six troubleshooting topics
- Step-by-step usage guide, settings reference table, and LiDAR scanning tips
- Interactive 5-format export hub (STL in mm from 1.0.6 onward, USDZ, OBJ, PLY, and real `CADAnalysisService` JSON schema)
- Spanish (`es`), English (`en`), and French (`fr`) translations

## Local Development
```bash
npm install
npm run dev
```

## Checks
```bash
npx tsc --noEmit && npm run lint && npm run build
```

Deployments run through GitHub PRs connected to Vercel. Do not deploy directly with `vercel deploy`.


## Typefaces

The build loads local Latin variable WOFF2 files. Source packages are `@fontsource-variable/bricolage-grotesque@6.0.2`, `@fontsource-variable/figtree@6.0.0` and `@fontsource-variable/jetbrains-mono@6.0.1`. Each OFL license is included in `app/fonts`.

## Example model

The vase is a synthetic example used for app QA. The preview uses the same mesh as the 1.0.6 isolated-object export, with vertex colours from the source model. The static poster is rendered from the same data. The viewer only redraws on interaction and resize. It has no camera or upload path.

The little-endian asset at `public/models/vase.bin` starts with vertex and index counts as uint32 values. Each vertex uses three int16 coordinates centred at mid-height (160000 units per metre), three signed normalized bytes for the normal, and three unsigned normalized bytes for linear RGB. The final uint16 indices reference triangle corners.
