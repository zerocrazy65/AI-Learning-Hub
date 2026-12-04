# DESIGN.md — AI Learning Hub (Impeccable Design Contract)

## 1. Aesthetic Direction & Anti-Slop Mandate
* **Visual Persona:** **Warm Editorial Engineering Field Guide** — inspired by tactile architectural blueprints, Stripe/Linear technical clarity, and high-craft independent technical books.
* **Explicit Anti-Slop Rules (Enforced by Impeccable):**
  * **NO** generic purple/violet/indigo neon gradients or glowing orbs on white/black backgrounds.
  * **NO** cramped 3-column SaaS feature-card grids with meaningless decorative icons.
  * **NO** low-contrast gray-on-gray Thai prose; all body copy must exceed WCAG AA (≥4.5:1) in both Light and Dark modes.
  * **NO** horizontal scroll overflow on mobile (`390px`); tables and code blocks scroll strictly inside contained wrappers.

## 2. Color Tokens (Light & Dark Modes)
Defined in `src/app/globals.css` as CSS custom properties bound to Tailwind v4 `@theme`:

| Token | Light Mode ("Architectural Paper & Ink") | Dark Mode ("Obsidian Blueprint") | Semantic Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F4F7F6` (Architectural Drafting Paper) | `#0E1113` (Deep Graphite Slate) | Main page background |
| `--bg-surface` | `#FFFFFF` (Crisp Card Surface) | `#161B1E` (Elevated Slate) | Cards, drawers, simulators |
| `--bg-subtle` | `#EBF0EE` (Cool Mineral Tint) | `#1E2529` (Muted Surface) | Callouts, table headers, badges |
| `--border-default` | `#D7E0DD` (Blueprint Hairline) | `#283137` (Subtle Slate Rule) | Dividers, card borders |
| `--ink-primary` | `#151B1E` (Deep Carbon Ink) | `#F2F4F5` (Crisp Off-White) | Headings & body prose |
| `--ink-secondary` | `#435058` (Graphite) | `#A3B0B8` (Cool Ash) | Captions, metadata, TOC guides |
| `--accent-primary` | `#0F766E` (Architectural Teal) | `#2DD4BF` (Luminous Teal) | Primary actions, active TOC, Phase 1 |
| `--accent-amber` | `#9A4306` (Deep Drafting Ochre, WCAG AA) | `#F59E0B` (Warm Amber) | Production traps, Phase 2 highlights |
| `--accent-terracotta` | `#B53A09` (Signal Terracotta) | `#FB923C` (Warm Coral) | Capstone Phase 3, high-priority warnings |

## 3. Typography & Thai Readability
* **Thai + UI Sans:** `IBM Plex Sans Thai` (weights 400, 500, 600, 700) paired with `Plus Jakarta Sans` for crisp Latin numerals and display headings.
* **Code & Technical Identifiers:** `JetBrains Mono` for SDK names, SQL, TypeScript, OWASP codes, and token metrics.
* **Thai Reading Rhythm:** Body text `1rem` (`16px`), generous `line-height: 1.75` (`leading-relaxed` / `1.75`), optimal measure `65–72ch` to prevent Thai vowel/tone-mark crowding.

## 4. Layout, Mobile-First & Motion Principles
* **Mobile-First Breakpoints:** Default single-column layout (`px-4`), sticky top navigation (`h-14`), floating/sticky **Guided TOC Drawer** button on mobile (`lg:hidden`) with ≥44px touch targets, expanding to a 2-column reading layout (`main` + sticky `280px` right Guided TOC rail) at `lg:` (`1024px+`).
* **Purposeful Motion (`motion/react`):** Subtle entrance transitions (`duration: 0.25–0.35s`, `easeOut`) and tactile spring feedback on interactive simulators and progress checkboxes. Respect `prefers-reduced-motion`.
