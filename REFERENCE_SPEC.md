# REFERENCE_SPEC.md — Portfolio Reference Architecture & Visual Audit

**Reference URL:** `https://akshhat-portfolio.netlify.app/`  
**Inspection Date:** 2026-12-08  
**Viewports Audited:** Desktop (`1440×900`) and Mobile (`390×844`), plus secondary routes (`/myworks`, `/play`)  
**Page Title:** `Akshat Balothiya - AI / Machine Learning Engineer & Python Developer`

---

## 1. Overall Design Language

The reference website uses a **Dark Cyber-Minimalist 3D HUD** design language built on an obsidian canvas (`#0b080c`) with luminous lavender-violet accents (`#c2a4ff`, `#c481ff`, `#aa42ff`), soft ambient purple-pink radial glows, and a continuous 3D character centerpiece that transitions across the first three sections.

Key visual pillars observed:
- **Obsidian + Violet Monochromatic Palette:** Deep near-black background (`#0b080c`) paired with crisp white/off-white primary text (`#ffffff`, `#eae5ec`), muted silver secondary copy (`#adacac`), and electric lavender highlights (`#c2a4ff`).
- **HUD & Glassmorphic Framing:** Translucent panels (`backdrop-filter: blur(...)`), `1px` dashed/solid subtle borders, corner-bracket reticles (`.about-hud-corner-*`, `.what-corner-*`), and monospace/uppercase micro-labels (`01 // PROFILE`, `01 / DETECTION`, `SKILLSET & TOOLS`).
- **Continuous 3D Spatial Storytelling (Desktop):** A fixed full-viewport WebGL `<canvas>` (`.character-container`) renders a stylized 3D character (`character.glb` lit by `char_enviorment.hdr`) whose camera framing and surrounding 3D desk/monitor props morph via scroll from a close bust shot (Hero) → typing behind a translucent 3D monitor (About) → seated full-body desk view (What I Do).
- **Geometric Sans Typography:** Exclusively uses `Geist` (`300`–`800` weights) across display headlines, body copy, uppercase tracked labels, and UI controls.
- **Kinetic Tactility:** Custom inverted `50×50px` circular cursor (`.cursor-main` with `mix-blend-mode: difference`), dual-line vertical text-roll nav links, GSAP ScrollTrigger pinning, and an embedded interactive AI Chat + Chess Engine studio (`#play`).

---

## 2. Technical Architecture & Asset Inventory

| Layer | Observed Implementation |
| --- | --- |
| **App Shell** | React SPA (`#root`, `<main class="main-body"><div class="container-main">`), bundle `/assets/index-kd9W15My.js` & `/assets/index-B_zGMF1s.css` (59,426 bytes) |
| **Typography** | `Geist` loaded via Google Fonts (`family=Geist:wght@100..900`) and local `/fonts/Geist-{300..800}.ttf` (`format("truetype")`, `font-display: swap`) |
| **Scroll Choreography** | GSAP ScrollTrigger with three pinned master spacers: `hero-pinned-master` (`1600px`), `about-master-timeline` (`2500px`), `work-master` (`2900px`) |
| **3D Scene** | Three.js WebGL `<canvas>` inside `.character-model` loading `/models/character.glb` and `/models/char_enviorment.hdr` |
| **Media Assets** | Looping background WebM `/video/video.webm` (`#tech`), project thumbnails (`/images/projects/cryptotrace.jpg`, `ruralhart.jpg`, `nwp.jpg`, `bingebolt.jpg`), mobile hero portrait (`https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80`) |
| **Iconography** | Inline SVGs for social/UI icons + 24 `devicons` SVG icons from `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/...` |
| **Interactive Modules** | Client-side chess engine (`/redoxchess.js`) + portfolio AI chat panel (`POST /api/chat` with client-side fallback summary on `404`) |
| **Routes Verified** | `/` (`200 OK`), `/myworks` (`200 OK`), `/play` (`200 OK`) |

---

## 3. Complete Section Order (Top to Bottom on `/`)

Total `.container-main` scroll height at `1440×900` is **~13,316–13,409px** (including GSAP pin spacers).

| Order | Identifier / Selector | Section Name | Desktop `y` / Height (`1440×900`) | Mobile Behavior (`390×844`) |
| --- | --- | --- | --- | --- |
| **0** | `.loading-screen` | **Preloader Overlay** | Fixed `100vw × 100vh`, auto-transitions out | Same overlay scaled down |
| **Chrome** | `.header`, `.nav-fade`, `.icons-section`, `#resumeBtn`, `.landing-circle1/2`, `.cursor-main` | **Fixed Global Chrome** | Top navbar (`97px` tall), bottom-left 4 social icons, bottom-right `RESUME` button, ambient orbs, custom cursor | Top navbar (`91.5px`, stacked links), email & social icons hidden (`<900px`), `RESUME` button stays fixed bottom-right |
| **1** | `.landing-section` (`.pin-spacer-hero-pinned-master`) | **Hero** | `y: 0`, spacer `1600px` (`900px` visible viewport) | Unpinned vertical flex stack (`order: 1` intro → `order: 2` `.mobile-photo` → `order: 3` role stack) |
| **2** | `#about.about-section` (`.pin-spacer-about-master-timeline`) | **About Me (3D Monitor HUD)** | `y: 1600`, spacer `2500px` | Unpinned centered HUD block (`978.4px` tall, `padding: 60px 0`) |
| **3** | `#what-i-do.whatIDO` | **What I Do** | `y: 4100`, `1339.3×900px` | Vertical stack (`1184.7px`), `WHAT I DO` centered above 2 stacked cards |
| **4** | `#experience.career-section` | **My Career & Experience** | `y: 5000`, `1200×998.4px` | Left-aligned vertical timeline (`left: 0%`), rows stack vertically |
| **5** | `.work-section` (`.pin-spacer-work-master`) | **My Work (Horizontal Showcase)** | `y: 6248.4`, spacer `2900px` (4 project cards + CTA slide) | Unpinned 1-column vertical list (`2402.6px` tall) |
| **6** | `#project-detail.project-detail-section` | **Flagship Innovation Detail (CryptoTrace)** | `y: 9148.4`, `1424.8×1230.8px` | 3 feature columns collapse to 1-column stack (`1895.7px` tall) |
| **7** | `#tech.techstack-new` | **Tech Stack** | `y: 10379.2`, `1424.8×900px` | Preserves 5-5-5-5-4 pyramid at compact `40×50px` tile size |
| **8** | `#contact.contact-section` | **Contact & Integrated Footer** | `y: 11279.2`, `1200×540px` (no separate `<footer>` element) | 3-column flex stacks into 1 column (`gap: 40px`) |
| **9** | `#play.play-section` | **Play With Me (Chess + AI Chat)** | `y: 11819.2`, `1424.8×1165.9px` | Chess board (`order: 1`, `340×340px`) → Controls (`order: 2`) → Chat (`order: 3`) |

---

## 4. Responsive Strategy Summary (Desktop 1440px vs. Tablet vs. Mobile 390px)

1. **No Hamburger Menu:** Instead of collapsing navigation into a drawer button, `.header` keeps `AB` on the left and stacks `ABOUT`, `WORK`, `CONTACT` vertically on the right (`flex-direction: column; row-gap: 6px; font-size: 11px`) below `500px`. `.navbar-connect` (email) hides below `900px`.
2. **3D-to-2D Hero Swap (`<=768px`):** The heavy WebGL `.character-model` is hidden (`display: none !important`) on mobile and replaced by `.mobile-photo` (static portrait with a bottom alpha mask fade).
3. **Unpinned Scroll (`<=768px` / `<=1024px`):** GSAP ScrollTrigger pinning and horizontal scrolling disengage on small viewports; `body` switches to standard vertical flow (`height: auto !important; overflow: auto !important`), `.about-section` unpins, and `.work-flex` converts to a single-column vertical feed.
4. **Tablet Midpoints (`900px`–`1100px`):** `.section-container` narrows from `1200px` (`<=1600px`) → `900px` (`<=1400px`) → `500px` (`<=900px`); `.whatIDO` stacks at `<=1024px`; `.chess-container` stacks at `<=1100px`; `.project-detail-body` and `.contact-flex` stack at `<=900px`.

---

## 5. Observed Quirks & Fidelity Notes on the Live Reference

For maximum visual fidelity (while knowing what is intentional vs. an upstream quirk), note the following verified observations on `https://akshhat-portfolio.netlify.app/`:
- **Email & Project Spelling:** The navbar/contact email reads `akahatbalothiya@gmail.com` and project 02 is titled `Rurual Hart` in the live DOM.
- **Hero Right-Edge Clipping (`1440px`):** `.landing-info` starts at `left: 70%` (`x ≈ 980px`) with `h2` (`PYTHON DEVELOPER`) offset by `margin-left: 20px` (`x ≈ 1000px`, `width: 764px`), causing the trailing `"ER"` to clip past the `1440px` right edge.
- **Broken Devicon on `OOP` Tile:** `GET https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-plain.svg` fails with `net::ERR_BLOCKED_BY_ORB`, rendering a broken-image icon inside the `OOP` tech tile.
- **Mobile `#resumeBtn` Overlap:** Because `.resume-button` stays `position: fixed` (`bottom: 35px; right: 15px`) on mobile, it occasionally overlaps bottom-right text/buttons as sections scroll underneath.
- **Integrated Footer:** There is no HTML `<footer>` landmark; copyright (`© 2026`) and credit (`Designed and Developed by Akshat Balothiya`) live inside the third column of `#contact`.
- **Chat Endpoint Fallback:** Clicking a chat prompt dispatches `POST /api/chat` (returns `404` on static Netlify hosting) and falls back cleanly to a client-side formatted portfolio reply.

---

## 6. Screenshot Evidence Index

All reference screenshots captured during browser inspection:

### Desktop (`1440×900`)
- Preloader: [step_203_shot_1_desktop_preloader.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_203_shot_1_desktop_preloader.png)
- Hero (Clean): [step_152_shot_1_desktop_hero_clean.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_152_shot_1_desktop_hero_clean.png)
- About (3D Monitor + HUD): [step_227_shot_1_desktop_about_with_char.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_227_shot_1_desktop_about_with_char.png)
- What I Do: [step_30_shot_2_desktop_whatido.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_30_shot_2_desktop_whatido.png)
- Career Top & Mid: [step_30_shot_3_desktop_career_top.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_30_shot_3_desktop_career_top.png), [step_30_shot_4_desktop_career_mid.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_30_shot_4_desktop_career_mid.png)
- My Work Start & End: [step_30_shot_5_desktop_work_start.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_30_shot_5_desktop_work_start.png), [step_35_shot_2_desktop_work_end.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_35_shot_2_desktop_work_end.png)
- CryptoTrace Detail (Upper & Lower): [step_35_shot_3_desktop_cryptotrace_detail.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_35_shot_3_desktop_cryptotrace_detail.png), [step_203_shot_2_desktop_cryptotrace_lower.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_203_shot_2_desktop_cryptotrace_lower.png)
- Tech Stack: [step_35_shot_4_desktop_techstack.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_35_shot_4_desktop_techstack.png)
- Contact & Footer: [step_37_shot_1_desktop_contact.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_37_shot_1_desktop_contact.png)
- Play With Me (Initial, Chat Reply, Chess Move): [step_35_shot_5_desktop_play_section.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_35_shot_5_desktop_play_section.png), [step_37_shot_3_desktop_play_chat_reply.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_37_shot_3_desktop_play_chat_reply.png), [step_134_shot_1_desktop_chess_move.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_134_shot_1_desktop_chess_move.png)
- Secondary Routes (`/myworks`, `/play`): [step_39_shot_1_desktop_myworks_top.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_39_shot_1_desktop_myworks_top.png), [step_39_shot_2_desktop_myworks_bottom.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_39_shot_2_desktop_myworks_bottom.png), [step_39_shot_3_desktop_play_route.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_39_shot_3_desktop_play_route.png)

### Mobile (`390×844`)
- Hero: [step_41_shot_1_mobile_hero.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_1_mobile_hero.png)
- About: [step_41_shot_2_mobile_about.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_2_mobile_about.png)
- What I Do: [step_41_shot_3_mobile_whatido.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_3_mobile_whatido.png)
- Career: [step_41_shot_4_mobile_career.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_4_mobile_career.png)
- My Work: [step_41_shot_5_mobile_work.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_5_mobile_work.png)
- CryptoTrace Detail: [step_41_shot_6_mobile_cryptotrace_detail.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_6_mobile_cryptotrace_detail.png)
- Tech Stack: [step_41_shot_7_mobile_techstack.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_7_mobile_techstack.png)
- Contact: [step_41_shot_8_mobile_contact.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_8_mobile_contact.png)
- Play & Bottom: [step_41_shot_9_mobile_play.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_9_mobile_play.png), [step_41_shot_10_mobile_bottom.png](file:///C:/Users/ankit/.gemini/antigravity/brain/1aeaeedc-54b6-433a-a69c-e889694a7cb1/browser_sandbox/screenshots/step_41_shot_10_mobile_bottom.png)
