# AGENT.md — Project 3005 Technical Reference

## Overview
- **Project:** Dr. Frances Gaik (Futuristic Dark Edition)
- **Directory:** `C:\Users\Administrator\.gemini\antigravity\scratch\project`
- **Framework:** Next.js 16.2.0 (Turbopack, App Router)
- **Styling:** Tailwind CSS v4, Framer Motion, Dynamic Theme Filter Custom Properties
- **Port:** `3005`
- **Target Deployment:** `lifecoachdoc2.vercel.app`

## Key Architecture
- `lib/theme-context.tsx`: Context provider managing 4 nature-shifting themes: `jade`, `sakura`, `gold`, `dusk`.
- `lib/storeLogos.ts`: Normalization and matching engine for retailer brand logos on white plate buttons.
- `lib/siteData.ts`: Source of truth for Dr. Gaik's books, reviews, credentials, and practice information.
- `components/landing/navigation.tsx`: Compute-platform style transparent navbar with scroll transition, Buddha avatar, signature logo, and More practice dropdown.
- `components/CursorLeaves.tsx`: High-performance imperative DOM node pool spawning floating leaf particles behind pointer movements.
- `components/landing/features-section.tsx`: Dual-book shelf with click-to-open detailed modal containing store logos.
