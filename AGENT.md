# AGENT.md — Project 3005 Technical Reference

## Overview
- **Project:** Dr. Frances Gaik (Futuristic Dark Edition)
- **Directory:** `C:\Users\Administrator\.gemini\antigravity\scratch\project`
- **Framework:** Next.js 16.2.0 (Turbopack, App Router)
- **Styling:** Tailwind CSS v4, Framer Motion, Dynamic Theme Filter Custom Properties
- **Port:** `3005`
- **Target Deployment:** `lifecoachdoc2.vercel.app`

## Key Architecture
- `lib/nexus-themes.ts`: 22 complete Nexus theme palette specifications (names, primary/secondary colors, video filters, accent colors, firefly glows, categories).
- `lib/theme-context.tsx`: Context provider managing all 22 themes with `pink` as default.
- `components/ui/book-3d.tsx`: Interactive 3D hardcover book volume with spine depth, grooved paper stack, dynamic shadow, and tilt physics.
- `components/ui/card-3d.tsx`: 3D card tilt wrapper with spring-based mouse tracking and dynamic specular glare.
- `components/landing/navigation.tsx`: Transparent sticky navbar with Nexus Themes 22-palette selector popover and mobile theme drawer.
- `components/landing/features-section.tsx`: Dual 3D book shelf with look-inside modal and verified retailer plate buttons.
- `components/landing/how-it-works-section.tsx`: 4 clinical pillars with 3D card depth.
- `components/landing/developers-section.tsx`: Clinical credentials and author bio with 3D card depth.
- `components/Fireflies.tsx`: Firefly particle animation glowing with dynamic theme accent.
- `components/AntiCopy.tsx`: Anti-copy text selection and context menu protection.
