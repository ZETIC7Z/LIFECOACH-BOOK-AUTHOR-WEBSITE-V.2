# Dr. Frances Gaik — Alternative Futuristic Dark Edition

A high-performance, dark-luxury web experience for **Dr. Frances Gaik, Psy.D, LCPC** — clinical psychologist, author of *Managing Depression with Qigong* and *Dialogues from Beyond*. Built with Next.js 16 (App Router), React 19, Tailwind CSS, Framer Motion, and Turbopack.

## Live Deployment
- **Production URL:** [https://www.lifecoachdoc2.vercel.app/](https://www.lifecoachdoc2.vercel.app/)

---

## Features & Design Highlights

1. **Nexus 3.0 Theme Engine (22 Dual-Color Palettes):**
   - Imported all 22 official theme combinations from Nexus 3.0 (`pink` [default], `teal`, `blue`, `green`, `red`, `autumn`, `frost`, `forest`, `mocha`, `grape`, `noir`, `ember`, `acid`, `spark`, `cobalt`, `classic`, `popsicle`, `spiderman`, `hulk`, `wolverine`, `christmas`, `gray`).
   - Categorized into *Vibrant*, *Nature*, *Warm*, *Duo Tone*, and *Monochrome*.
   - Dynamic CSS variable modulation (`--theme-filter`, `--theme-accent`, `--theme-primary`, `--theme-secondary`, `--firefly-glow`).
   - Interactive Nexus Themes Palette popover on desktop navbar with dual-color swatches, category filters, and active checkmarks.
   - Comprehensive mobile theme drawer supporting all 22 palettes.

2. **Interactive 3D Hardcover Books (`Book3D`):**
   - Physical 3D hardcover book rendering with isometric CSS 3D transforms (`preserve-3d`, `perspective: 1400px`).
   - Hardcover book spine with embossed gold foil rules, author name, and vertical title.
   - Multi-hundred-page paper edges rendered with grooved linear gradients for authentic paper thickness.
   - Smooth mouse-following 3D rotation, elevation (`translateZ`), and dynamic floor contact shadow.
   - Click-to-look-inside modal featuring high-res 3D volume inspection and chapter takeaways.

3. **3D Interactive Perspective Cards (`Card3D`):**
   - High-performance physics-based tilt using Framer Motion springs (`useSpring`, `useMotionValue`).
   - Cursor-following specular glare reflection sheen simulating polished glass laminate.
   - Multi-plane depth layering (`Card3DLayer`) for floating titles, buttons, and badges.
   - Applied to Home Page Books, Clinical Pillars (*How It Works*), and Credentials (*Developers*).

4. **Compute Platform Inspired Navigation:**
   - Completely transparent navbar at top of page, shrinking and floating with frosted backdrop blur on scroll.
   - Buddha meditation round avatar badge & official amber gold signature logo.
   - Animated bottom-line hover underline.
   - Integrated practice dropdown ("More") with dedicated routes for Services, Depression & Qigong Treatment, Hypnosis, and Privacy.

5. **Firefly Ambient Particle Simulation & Anti-Copy Protection:**
   - Realistic wandering firefly particle system with dynamic theme glow.
   - Global anti-copy text protection across all clinical content.

---

## Local Development
```bash
npm install
npm run dev -p 3005
```

## Production Build
```bash
npm run build
```

---

## ⭐ Star History

<a href="https://star-history.com/#ZETIC7Z/LIFECOACH-BOOK-AUTHOR-WEBSITE-V.2&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=ZETIC7Z/LIFECOACH-BOOK-AUTHOR-WEBSITE-V.2&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=ZETIC7Z/LIFECOACH-BOOK-AUTHOR-WEBSITE-V.2&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=ZETIC7Z/LIFECOACH-BOOK-AUTHOR-WEBSITE-V.2&type=Date" />
 </picture>
</a>
