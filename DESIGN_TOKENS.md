# DESIGN_TOKENS.md — Exact CSS Tokens, Typography, Colors & Component Primitives

All values below were extracted verbatim from `/assets/index-B_zGMF1s.css` and live `getComputedStyle` inspections at `1440×900` (desktop) and `390×844` (mobile).

---

## 1. `:root` CSS Custom Properties & Base Document Rules

```css
:root {
  --accentColor: #c2a4ff;
  --backgroundColor: #0b080c;
  --vh: 100vh; /* 100svh where supported */
  --cWidth: calc(100% - 30px); /* 94% at >=768px */
  --cMaxWidth: 1920px;

  font-family: Geist, sans-serif;
  line-height: 1.5;
  color: #eae5ec;
  background-color: var(--backgroundColor);
  scroll-behavior: smooth;
  user-select: none;
}

body {
  margin: 0;
  background-color: #000;
  overflow-x: hidden;
}
```

---

## 2. Color Palette & Gradients

### Base & Surface Colors
| Token / Usage | Hex / RGBA Value | Notes |
| --- | --- | --- |
| `--backgroundColor` (Canvas) | `#0b080c` | Primary page background |
| `body` fallback | `#000000` | Root document backdrop |
| `--accentColor` (Primary Lavender) | `#c2a4ff` | Eyebrows, highlights, active borders, CTAs |
| Secondary Violet | `#c481ff` | `.landing-info-h2` (`AI ENGINEER`), `.about-heading` (`ABOUT ME`) |
| Deep Electric Violet | `#aa42ff` | `.career-dot`, gradient starts |
| Indigo Violet | `#7f40ff` | Gradient ends (`#aa42ff` → `#7f40ff`, `#7f40ff` → `#fff`) |
| Primary Text | `#eae5ec` / `#ffffff` | Body text, headings, nav links |
| Muted Text | `#adacac` / `#cccccc` | Career descriptions, `#resumeBtn`, mobile nav links |
| Status Emerald Dot | `#34d399` | Flagship badge dot (`FLAGSHIP INNOVATION // ARCHITECTURE`) |
| Glass Card (`What I Do`) | `#0e0a148c` (`rgba(14, 10, 20, 0.55)`) | With `blur(12px)` |
| Glass Card (`CryptoTrace`) | `#160e21a6` (`rgba(22, 14, 33, 0.65)`) | With `blur(20px)` |
| Feature Sub-Card | `#ffffff08` (`rgba(255, 255, 255, 0.03)`) | Hover: `#c2a4ff14` |
| Work Image Frame Bg | `#140f19` | Container behind `16/9` project thumbnails |
| Chat Panel Bg (Embedded) | `#0b080ce6` (`rgba(11, 8, 12, 0.9)`) | With `blur(10px)` |
| Floating AI Chatbot Bg | `#0b080cf0` (`rgba(11, 8, 12, 0.94)`) | With `blur(16px)` |
| Tag Pill (`What I Do`) | `#ffffff14` | Border: `rgba(255, 255, 255, 0.2)` |
| Badge Pill (`About`) | `#c2a4ff1f` | Border: `rgba(194, 164, 255, 0.22)` |
| Work Action Pill | `#c2a4ff0d` | Border: `rgba(194, 164, 255, 0.25)` |
| Grid Hairline Border (`.work-box`) | `#363636` | `1px solid` top/bottom/right dividers |
| Social Link Underline | `#cccccc` | `border-bottom: 1px solid #ccc` |

### Ambient Orbs, Cursor & Rim Glows
| Element | Color / Shadow / Filter |
| --- | --- |
| `.landing-circle1` | `300×300px`, `background-color: #fb8dff`, `box-shadow: inset -50px 40px 50px #5400ff99`, `filter: blur(60px)`, `border-radius: 50%` |
| `.landing-circle2` | `300×300px`, `background-color: #fb8dff`, `box-shadow: inset -50px 40px 50px #5400ff99`, `filter: blur(50px)`, `border-radius: 50%` |
| `.character-rim` | `400×400px`, `background-color: #f59bf8`, `box-shadow: inset 66px 35px 85px #5500ffa6`, `filter: blur(50px)` |
| `.cursor-main` | `50×50px` (`>=600px`), `background-color: #e6c3ff`, `box-shadow: 0 0 30px #af83ff`, `mix-blend-mode: difference` |
| `.career-dot` | `10×10px`, `background-color: #aa42ff`, `box-shadow: 0 0 5px 2px #d29bff, 0 0 15px 8px #d097ff, 0 0 110px 20px #f2c0ff` |

### Section & Overlay Gradients
| Usage | CSS Value |
| --- | --- |
| `.nav-fade` (Top 130px fade) | `linear-gradient(0deg, transparent, var(--backgroundColor) 70%)` (`opacity: 0.8`) |
| `.landing-info-h2:after` | `linear-gradient(0deg, var(--backgroundColor) 40%, rgba(0, 0, 0, 0) 110%)` |
| `.career-timeline` | `linear-gradient(to top, #aa42ff 20%, var(--accentColor) 50%, transparent 95%)` |
| `.career-section h2` | Vertical gradient `#7f40ff` → `#ffffff` |
| `.project-detail-section` | `radial-gradient(circle at center, #180d26 0%, var(--backgroundColor) 75%)` |
| `.project-action-btn` | `linear-gradient(135deg, #aa42ff, #7f40ff)` |
| `.techstack-content h2` | White to `#c2a4ff` gradient |
| `.play-section` | `radial-gradient(circle at center, #160c24 0%, var(--backgroundColor) 80%)` |
| `.mobile-photo` mask | `linear-gradient(to bottom, black 85%, transparent 100%)` |

### Chess Board Tokens
- **Light square:** `#8c7aa6`
- **Dark square:** `#43305c`
- **Selected square:** `#fb8dff80`

---

## 3. Typography System

**Font Family:** `Geist, sans-serif` (weights `300`, `400`, `500`, `600`, `700`, `800` via `/fonts/Geist-{300..800}.ttf` + Google Fonts `woff2`).

| Element / Role | Mobile (`390px`) | Desktop (`1440px`) | Wide (`>=1600px`) | Weight | Tracking / Line Height |
| --- | --- | --- | --- | --- | --- |
| `.navbar-title` (`AB`) | `13px` | `18px` | `18px` | `700` | `0.2px` |
| `.navbar-connect` (Email) | hidden (`<900px`) | `16px` | `16px` | `500` | `0.8px` |
| `.header ul` (Nav Links) | `11px` | `16px` | `16px` | `600` | `0.8px` |
| `.resume-button` | `14px` | `18px` | `18px` | `600` | `3px` mobile / `4px` desktop |
| `.landing-intro h2` (`Hello! I'm`) | `22px` (base) | `25px` | `35px` | `300` | `2px` |
| `.landing-intro h1` (`AKSHAT BALOTHIYA`) | `32px` | `40px` | `60px` | `600` | `2px` / `lh: 35px` (`1440px`) |
| `.landing-info h3` (`An`) | hidden (`<=768px`) | `25px` | `35px` | `300` | `2px` |
| `h2.landing-info-h2` (`AI ENGINEER`) | `24px` (`#c2a4ff`) | `55px` (`#c481ff`) | `75px` | `600` | `2px` |
| `.landing-h2-info` (`PYTHON DEVELOPER`) | `18px` | `45px` | `65px` | `600` | `2px` / `lh: 42px` (`1440px`) |
| `.about-tag-badge` (`01 // PROFILE`) | `11px` | `11px` | `11px` | `600` | `3px` |
| `.about-heading` (`ABOUT ME`) | `24px` | `26px` | `28px` | `500` | `8px` |
| `.about-line-text` | `19px` | `1.15vw` (`~16.6px`) | `1.18rem` | `600` | `0.2px` / `lh: 1.5` |
| `.what-title-kinetic` (`WHAT I DO`) | centered | `calc(4.2vw + 24px)` (`~84.5px`) | `5.5rem` (`>=1950px`) | `700` | tight |
| `.what-content h3` | `22px` (`<=550px`) | `24px` (`<=1400px`) | — | `600`–`700` | uppercase |
| `.what-tags` | `11px` | `11px` | `11px` | `400` | `padding: 3px 10px` |
| `.career-section h2` | `45px` | `50px` (`<=1400px`) / `70px` | `70px` | `400` | `lh: 50px` (`1440px`) |
| `.career-info h4` | — | `22px` | — | — | `lh: 24px` |
| `.career-info h5` | — | `17px` | — | — | `#c2a4ff` |
| `.career-info h3` (Year) | `33px` | `40px` | — | — | — |
| `.career-info-box p` | `14px` | `14px` | `14px` | `400` | `#adacac` |
| `.work-section h2` (`My Work`) | `36px` | `50px` (`<=1400px`) / `60px` (`h<=900px`) | — | — | — |
| `.work-title h3` | `30px` | `35px` (`<=1400px`) | — | — | `lh: 30px` mobile |
| `.work-info h4` | `18px` | `15px` (`<=1400px`) | — | — | — |
| `.work-info p` | — | `13px` (`<=1400px`) | — | — | — |
| `.techstack-content h2` | `36px` | `70px` | `70px` | — | uppercase |
| `.techstack-item span` | `6px` | ~`10px` | — | — | `max-width: 38px` mobile |
| `.contact-section h3` (`AKSHAT BALOTHIYA`) | `32px` | `55px` (`>=1300px`) | `60px` | `600` | uppercase |
| `.contact-box h2` / `a.contact-social` | — | `22px` / `24px` | `23px` / `25px` | — | — |
| `.play-section` title (`Play With Me`) | scaled | `calc(3vw + 20px)` (`~63.2px`) | — | — | gradient text |
| `/myworks` `h1` (`All Works`) | `45px` | `70px` | `70px` | — | `Works` in `#c2a4ff` |

---

## 4. Layout, Spacing & Layering (`z-index`)

### Container Widths
- `--cWidth`: `calc(100% - 30px)` (`<768px`), `94%` (`>=768px`), `max-width: var(--cMaxWidth)` (`1920px`).
- `.section-container`: `1200px` (`<=1600px`, `max-width: calc(100% - 160px)`), `900px` (`<=1400px`), `500px` (`<=900px`, `max-width: var(--cWidth)`).

### `z-index` Layering Stack
1. `.character-model` / `.character-container`: `z-index: 5` (fixed full-viewport WebGL canvas)
2. `.landing-intro`: `z-index: 9`
3. `.landing-info`, `.project-detail-section`, `.play-section`: `z-index: 10`–`20`
4. `.icons-section` & `.resume-button`: `z-index: 99` (`.social-icons` `z-index: 999`)
5. `.header`: `z-index: 9999`
6. `.ai-chatbot-panel`: `z-index: 99999`
7. `.cursor-main`: `z-index: 999999`
8. `.loading-screen`: `z-index: 999999999`

---

## 5. Cards, Buttons, Borders & Shadows

| Component | Background | Border | Radius | Padding | Shadow / Blur |
| --- | --- | --- | --- | --- | --- |
| **About HUD (`.about-hud-wrapper`)** | `transparent` | None (`14×14px` `2px solid #c2a4ff` corner brackets + `1px` purple gradient horizontal hairlines) | `0` | `24px 30px` (`1440px`) / `25px 20px 20px` (`<=1024px`) | None |
| **What I Do Card (`.what-content`)** | `#0e0a148c` | `1px dashed rgba(255,255,255,.28)` (active/hover: `#c2a4ff99`) + white `12×12px` `3px` corner brackets | `4px` | `32px 36px` (`26px 30px` `<=1400px`, `22px 24px` `<=550px`) | `0 20px 50px #0000008c, inset 0 0 20px #aa42ff0f`; `blur(12px)` |
| **Work Card (`.work-box`)** | Transparent | `border-right: 1px solid #363636` (+ top/bottom track hairlines; mobile `border-bottom: 1px solid #363636`) | `0` | `40px 50px` (`580px` wide; `450px` at `<=1400px`) | None |
| **Work Image (`.work-image-in`)** | `#140f19` | `1px solid rgba(255,255,255,.12)` (hover: `#c2a4ff59`) | `14px` | `0` (`aspect-ratio: 16 / 9`) | `0 10px 30px #00000073` (hover: `0 16px 45px #a855f740, 0 0 25px #a855f72e`) |
| **Work Pill (`.work-action-btn`)** | `#c2a4ff0d` (hover: `#c2a4ff`) | `1px solid rgba(194,164,255,.25)` | `20px` | `6px 14px` | Hover: `0 0 16px #c2a4ff59` |
| **Flagship Card (`.project-detail-card`)** | `#160e21a6` | `1px solid rgba(194,164,255,.2)` | `24px` | `0` (inner grid `24px`) | `0 25px 80px #000000b3, 0 0 40px #aa42ff1f`; `blur(20px)` |
| **Feature Sub-Card (`.project-feature-col`)** | `#ffffff08` (hover: `#c2a4ff14`) | `1px solid rgba(255,255,255,.08)` (hover: `#c2a4ff4d`) | `16px` | `24px` | Hover: `translateY(-4px)` |
| **Flagship CTA (`.project-action-btn`)** | `linear-gradient(135deg, #aa42ff, #7f40ff)` | None | `30px` | `12px 28px` | `0 4px 20px #aa42ff66` (hover: `0 8px 30px #aa42ff99`) |
| **See All Works CTA** | `#c2a4ff` | None | `30px` | `15px 35px` | Solid lavender fill, `#000` text |
| **Tech Tile (`.techstack-item`)** | `#ffffff08` (hover: `#c2a4ff1a`) | `1px solid rgba(255,255,255,.1)` (hover: `#c2a4ff`) | `10px` (`8px` `<=600px`) | `8px` (`5px` `<=600px`) | `blur(8px)`; hover: `0 8px 30px #c2a4ff40` |
| **Chat Panel (`.chat-panel`)** | `#0b080ce6` | `1px solid rgba(194,164,255,.15)` | `12px` | — | `blur(10px)` |
| **Back to Top (`.back-to-top-btn`)** | `transparent` (hover: `#c2a4ff`) | `1px solid rgba(194,164,255,.3)` | `30px` | `10px 24px` | Hover: `0 0 25px #c2a4ff66` |
| **Preloader Pill (`.loading-button`)** | `#000000` | Subtle top/bottom rim glow | `100px` | `20px 50px` (`30px 70px` `>=1400px`) | White radial cursor glow `:before` (`blur(60px)`) |

---

## 6. Breakpoint Matrix

| Query | Key Layout / Token Overrides |
| --- | --- |
| `<500px` | Vertical nav stack (`11px`, `row-gap: 6px`), `AB` `13px`, `.landing-circle2` hidden |
| `>=500px` | `.header` horizontal row (`14px`), `padding: 20px 0`, `.landing-circle2` visible |
| `<=550px` | `.what-content` `padding: 22px 24px`, `h3` `22px` |
| `<=600px` | `.career-section h2` `45px`, `h3` `33px`; `.techstack-item` `40×50px`; `.chess-board` `calc(100vw - 50px)` |
| `>=600px` | `.cursor-main` `--size: 50px`; `.about-line-text` `19px`; `.contact-section h3` `40px` |
| `<=768px` | Unpins page (`height: auto`), swaps 3D avatar to `.mobile-photo`, `.work-flex` stacks 1-col (`h2` `36px`), `.myworks-grid` 1-col |
| `>=768px` | `--cWidth: 94%`; `.resume-button` `18px`, `letter-spacing: 4px`, `right: 0; bottom: 40px` |
| `<=900px` | `.section-container` `500px`; `.career-timeline` moves to `left: 0%` + stacked rows; `.project-detail-body` 1-col; `.contact-flex` 1-col; `.techstack-item` `45×56px` |
| `>=900px` | `.navbar-connect` visible; `.social-icons` visible (`gap: 20px`) |
| `<=1024px` | `.about-section` unpins (`height: auto; padding: 60px 0`); `.whatIDO` stacks vertically (`gap: 40px`) |
| `>=1025px` | `.about-section` pinned (`height: var(--vh)`); `.landing-intro` `right: 66%`; `.landing-info` `left: 66%` |
| `<=1100px` | `.chess-container` stacks vertically (`board` `order: 1`, `side-panel` `order: 2`, `chat-panel` `order: 3`) |
| `>=1200px` | `.header` `padding: 35px 0`, `column-gap: 80px`, `16px` links; `.landing-intro` `right: 70%`; `.landing-info` `left: 70%` |
| `>=1300px` | `.contact-section h3` `55px`; `a.contact-social` `24px` |
| `<=1400px` | `.section-container` `900px`; `.what-box-in` `420px`; `.career-section h2` `50px`; `.work-box` `450px` |
| `>=1600px` | Hero `h1` `60px`, `h2` `65px`/`75px`; `.about-line-text` `1.18rem`; `.contact-section h3` `60px` |
| `max-height: 900px` | `.work-image img` `max-height: 250px`; `.work-section h2` `60px` |
