# AI Scan 3D — Product Website

Material Design 3 product website for **AI Scan 3D** (formerly VoxelScan), an on-device LiDAR 3D scanner for iPhone, iPad Pro, and iPhone Duo.

- **App Store**: https://apps.apple.com/app/id6762030292
- **Live Site**: https://voxelscan-landing.vercel.app
- **Support**: https://voxelscan-landing.vercel.app/support · `bedr10_capacitacion@hotmail.com`
- **Privacy Policy**: https://voxelscan-landing.vercel.app/privacy

## Features
- Material Design 3 OKLCH tonal surfaces with Light and Dark themes (`lib/ThemeContext.tsx`)
- Real inline SVG QR code (`qrcode`) encoding the live App Store URL
- Interactive real-device showcase (iPhone Pro, iPhone Duo, 3D Gallery, and 15 s demo video)
- Step-by-step usage guide, settings reference table, and field-tested LiDAR scanning tips
- Interactive 5-format export hub (STL in mm, USDZ, OBJ, PLY, and real `CADAnalysisService` JSON schema)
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
