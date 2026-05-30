# SYED ALI FATHIMA — Entity Archive

A cinematic interactive portfolio site for an interior design student,
themed as a transmission from a forgotten sector — moss-covered megastructures,
volumetric light, atmospheric fog, and an archive interface for the work.

## Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Framer Motion
- GSAP (available; primary motion handled by Framer Motion + canvas)
- Lenis (smooth scroll)
- 2D canvas particles (no Three.js — kept lean)

## Run

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.jsx        # Fonts, metadata, root shell
  page.jsx          # Phase machine: landing → transition → archive
  globals.css       # Atmospheric theme, fog/scan/grain utilities
components/
  Landing.jsx           # Cinematic landing screen
  TransitionSequence.jsx# Glitch transmission loader
  EntityProfile.jsx     # About / Design Dossier
  SkillsUnlocked.jsx    # Software abilities grid
  SkillCard.jsx
  EarthArchives.jsx     # Projects / Spatial Records
  ProjectCard.jsx       # Card + expandable case file
  InitiateContact.jsx   # Transmission contact channels
  EndTransmission.jsx   # Closing screen
  Navigation.jsx        # Side rail + drawer index
  SmoothScroll.jsx      # Lenis wrapper
  ParticleField.jsx     # Canvas-based atmospheric particles
  FogLayer.jsx          # CSS light rays + breathing fog
  GlitchText.jsx        # Reusable glitch hover effect
  SectionHeader.jsx     # Section heading rhythm
lib/
  data.js               # Entity, skills, projects, contact
```

## Customizing

- **Entity content / projects** → edit [lib/data.js](lib/data.js).
- **Project visuals** → the cards use cinematic CSS gradients keyed by the
  `palette` array in each project. To swap in real renders, replace the gradient
  block in [components/ProjectCard.jsx](components/ProjectCard.jsx) with a
  `next/image` element using your image — the rest of the HUD layout will adapt.
- **Color theme** → tweak `void`, `moss`, and `signal` palettes in
  [tailwind.config.js](tailwind.config.js).
- **Typography** → swap the Google Fonts in [app/layout.jsx](app/layout.jsx).

## Notes on performance

- Smooth scrolling is only enabled after the archive phase begins, so the
  landing experience stays light.
- Particle density auto-scales to viewport size.
- All atmospheric effects honor `prefers-reduced-motion`.
