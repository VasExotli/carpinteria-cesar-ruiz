# DESIGN.md — Carpintería de Aluminio César Ruiz (Flagship Glazing Template)

## 1. Aesthetic Thesis
**Architectural Glazing Studio (Cortizo / Schüco Inspired).**  
Grounded in the precision of anodized aluminum extrusion, polyamide thermal-break geometry, and clean thermal/acoustic engineering designed for Valladolid's continental climate (freezing winters, intense summer sun). Every surface uses crisp `1px` architectural hairlines, generous whitespace (`VISUAL_DENSITY: 4/10`), high typographic scale contrast (`DESIGN_VARIANCE: 8/10`), and purposeful Framer Motion physics (`MOTION_INTENSITY: 7/10`)—anchored to real custom fabrication at **Nave 4, Calle Azalea, 24, 47012 Valladolid**.

No generic smiling construction workers, no hardhats, no purple gradients, no circular icon bubbles, and no fake star ratings.

---

## 2. Color & Surface Tokens (3 Modular Presets in `src/data/themePresets.ts`)

### Preset 1 (Default): `anodized-architect`
- **Primary Surface (`--surface`):** `#F5F5F4` (warm architectural stone)
- **Elevated Surface (`--surface-elevated`):** `#FFFFFF` (crisp studio card surface)
- **Contrast Slab (`--surface-contrast`):** `#18181B` (deep anodized charcoal for configurator & footer)
- **Primary Ink / Muted Ink:** `#18181B` / `#52525B`
- **Contrast Ink / Muted:** `#FAFAFA` / `#A1A1AA`
- **Warm Bronze Accent (`--accent`):** `#B45309` (hover `#92400E`, accent ink `#FFFFFF`, on-contrast `#F59E0B`)
- **Hairline Border (`--border-hairline`):** `rgba(24, 24, 27, 0.12)`
- **Surface Texture:** `28px × 28px` `1px` architectural grid (`rgba(24, 24, 27, 0.04)`).

### Preset 2: `midnight-glazing`
- **Primary / Elevated / Contrast:** `#09090B` / `#121216` / `#111115` (matte obsidian)
- **Primary Ink / Muted Ink:** `#E4E4E7` / `#94A3B8` (brushed silver-slate)
- **Architectural Sky-Steel Accent (`--accent`):** `#0284C7` (hover `#0369A1`, accent ink `#FFFFFF`, on-surface `#38BDF8`)
- **Hairline Border (`--border-hairline`):** `rgba(228, 228, 231, 0.12)`
- **Surface Texture:** `28px × 28px` `1px` architectural blueprint grid (`rgba(255, 255, 255, 0.04)`).

### Preset 3: `warm-reforma`
- **Primary / Elevated / Contrast:** `#FAF8F5` (cream plaster) / `#FFFFFF` / `#1C2621` (deep forest-charcoal)
- **Primary Ink / Muted Ink:** `#1C2621` / `#57534E`
- **Terracotta Accent (`--accent`):** `#C2410C` (hover `#9A3412`, accent ink `#FFFFFF`, on-contrast `#FB923C`)
- **Hairline Border (`--border-hairline`):** `rgba(28, 38, 33, 0.12)`
- **Surface Texture:** `22px × 22px` subtle warm plaster radial dot matrix (`rgba(28, 38, 33, 0.06)`).

---

## 3. Expressive Font Pairing (Zero Inter / Roboto / Arial)
- **Display Font:** `Space Grotesk` (geometric extruded precision, sentence-case Spanish headings)
- **Body Font:** `Plus Jakarta Sans` (clean, legible `16px+` body copy with crisp Spanish diacritics)
- **Technical / Data Mono:** `JetBrains Mono` (section indices `01`–`05`, workshop specs, opening hours, phone numbers, coordinates)

---

## 4. Hero Composition Choice
**Asymmetric Split with Oversized Typography (`lg:grid-cols-12`):**
- **Left 7 columns:** Masked line-by-line `<h1>` reveal (`"Carpintería de aluminio a medida en Valladolid: aislamiento real y fabricación propia"`), Valladolid & Nave 4 subheadline, 3 crisp hairline trust pills (`Fabricación propia en Nave 4`, `Ventanas Bicolor`, `Medición y presupuesto sin compromiso`), dual conversion CTAs (WhatsApp + clickable mobile `+34 679 46 23 90`), and workshop telemetry rail (`C. Azalea, 24 · Nave 4` and landline `983 21 25 57`).
- **Right 5 columns:** Clean architectural window showcase inside a `1px` framed container with `useScroll` + `useTransform` vertical parallax (`scale-[1.08]`) and bottom anodized technical spec bar.

---

## 5. Motion Choreography & Anti-AI-Slop Rules
- Root wrapped in `<MotionConfig reducedMotion="user">` and `overflow-x-clip` so `position: sticky` works across `Navbar` and `StickyProcess`.
- **GPU-composited only:** `transform` (`x`, `y`, `scale`) and `opacity`.
- **Choreography:**
  1. Masked line-by-line hero reveal (`[0.22, 1, 0.36, 1]`).
  2. Seamless horizontal spec marquee (`linear`, infinite `translateX` inside `overflow-hidden`).
  3. Interactive 3-step WhatsApp Measurement Configurator with Framer Motion `layoutId` spring tabs (`{ type: "spring", stiffness: 380, damping: 30 }`).
  4. Scroll-linked hero parallax (`useScroll` + `useTransform`) and pinned sticky left column (`lg:sticky lg:top-24`) in `01 · 02 · 03` workshop-to-home process.
  5. Tactile `whileTap={{ scale: 0.97 }}` buttons and `viewport={{ once: true, amount: 0.2 }}` section reveals.
- **Anti-AI-Slop:** Unified single-ink headings, monospace indices, zero fake star ratings (rating badge hidden via `reviewsSummary.showRatingBadge: false`), zero circular icon bubbles, zero glowing background blobs.
