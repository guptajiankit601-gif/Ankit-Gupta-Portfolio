# SECTION_BREAKDOWN.md — Section-by-Section Structural & Responsive Specification

Every section below documents the exact DOM structure, content, layout geometry, and differences between **Desktop (`1440×900`)** and **Mobile (`390×844`)** observed on `https://akshhat-portfolio.netlify.app/`.

---

## 0. Preloader (`.loading-screen`)
- **Geometry:** `position: fixed; inset: 0; width: 100vw; height: var(--vh); z-index: 999999999; background: #0b080c`.
- **Top Header (`.loading-header`):** Left brand text `AkshatBalothiya` (`18px` `>=1200px`); right `.loaderGame-container` featuring oscillating vertical bars with a bouncing glowing purple dot (`ball25`).
- **Background Marquee:** Two full-width opposing horizontal marquee rows in large outlined uppercase `Geist` text (`100px` at `>=1400px`): `"FULL-STACK DEVELOPER"` and `"PYTHON DEVELOPER • MACHINE LEARNING"`.
- **Center Pill (`.loading-wrap` / `.loading-button`):** `border-radius: 100px`, `#000` surface, `padding: 30px 70px` (`>=1400px`), displaying `"LOADING 26%"` + white block cursor, then morphing to `"WELCOME"` before fading out (`opacity .8s cubic-bezier(.4, 0, .2, 1)`).
- **Preloader Masking (`>=769px`):** While `body.loading-active` is set, `.header`, `.icons-section`, `.resume-button`, and hero text elements remain hidden (`opacity: 0; visibility: hidden`).

---

## Persistent Global Chrome (Across `/`)

### Navbar (`.header`) & Top Fade (`.nav-fade`)
- **Top Fade (`.nav-fade`):** Fixed `130px` high top scrim (`linear-gradient(0deg, transparent, #0b080c 70%)`, `opacity: 0.8`).
- **Desktop (`1440×900`):**
  - Box: `1339.3×97px` (`94%` width, centered via `left: 50%; transform: translate(-50%)`), `padding: 35px 0`, `position: fixed; top: 0; z-index: 9999`. Height remains `97px` while scrolling.
  - **Left:** `<a class="navbar-title" href="/#">AB</a>` (`18px`, `700`).
  - **Center:** `<a class="navbar-connect" href="mailto:akahatbalothiya@gmail.com">akahatbalothiya@gmail.com</a>` (`16px`, `500`, `position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%)`).
  - **Right (`ul`):** Horizontal row (`column-gap: 80px`) with `ABOUT` (`#about`), `WORK` (`#work`), `CONTACT` (`#contact`) (`16px`, `600`, `#eae5ec`), each wrapped in `.hover-link` / `.hover-in`.
- **Mobile (`390×844`):**
  - **No hamburger icon or drawer.** `.header` (`345.2×91.5px`, `padding: 15px 0`) keeps `AB` (`13px`) on the left and stacks `ABOUT`, `WORK`, `CONTACT` **vertically** (`flex-direction: column; row-gap: 6px; align-items: flex-end; font-size: 11px; color: #ccc`) on the right.
  - `.navbar-connect` (email) is `display: none` (`<900px`).

### Fixed Bottom-Left Social Bar (`.icons-section` > `.social-icons`)
- **Desktop (`1440×900`):** `70×280px` vertical column (`left: -20px; bottom: 20px; gap: 20px`) of 4 `28px` SVG icon links:
  1. GitHub (`https://github.com/akshat-aetroiddestroyer`)
  2. LinkedIn (`https://www.linkedin.com/in/akshat-balothiya-a552aa360`)
  3. X (`https://x.com/venom1842924975`)
  4. Instagram (`https://www.instagram.com/holisticaaakshatt`)
- **Mobile (`390×844`):** `display: none` (`<900px`).

### Fixed Bottom-Right Resume CTA (`#resumeBtn.resume-button`)
- **Desktop (`1440×900`):** `130.8×22px` fixed at `right: 0; bottom: 40px`; text `RESUME` (`18px`, `letter-spacing: 4px`, `#adacac`) + `22px` document SVG icon (`#c2a4ff`), linking to `/resume.pdf`.
- **Mobile (`390×844`):** Remains fixed at `bottom: 35px; right: 15px` (`14px`, `letter-spacing: 3px`).

### Ambient Glows & Custom Cursor
- `.landing-circle1` (top-left `300×300px` blurred pink-violet orb) & `.landing-circle2` (mid-right `300×300px` blurred orb, visible `>=500px`).
- `.cursor-main`: `50×50px` circle (`>=600px`) with `mix-blend-mode: difference` (`#e6c3ff`).

---

## 1. Hero Section (`.landing-section` inside `.pin-spacer-hero-pinned-master`)
- **Desktop (`1440×900`):**
  - Pin spacer height: `1600px`. Viewport stage: `1424.8×900px`.
  - **Centerpiece (`.character-container` / `.character-model`):** Fixed WebGL canvas (`z-index: 5`) showing the 3D character front-facing bust framed by `.character-rim` glow.
  - **Left Column (`.landing-intro`):** Positioned `top: 40%; right: 70%; transform: translateY(-50%)` (`x=211.4, y=306.5, 233.2×107.5px`):
    - `h2`: `"Hello! I'm"` (`25px`, `300`, `#c2a4ff`)
    - `h1`: `"AKSHAT BALOTHIYA"` (`40px`, `lh: 35px`, `600`, `#eae5ec`, wraps onto 2 lines)
  - **Right Column (`.landing-info`):** Positioned `top: 51%; left: 70%; transform: translateY(-50%)` (`x=980.4, y=418.5`):
    - `h3`: `"An"` (`25px`, `300`, `#c2a4ff`)
    - `h2.landing-info-h2`: `"AI ENGINEER"` (`55px`, `#c481ff`) masked at bottom by `.landing-info-h2:after` fade
    - Overlapping `h2.landing-h2-info`: `"PYTHON DEVELOPER"` (`45px`, `#fff`, `margin: -20px 0 0 20px`; clips slightly at right viewport edge at `1440px`)
- **Mobile (`390×844`):**
  - `.character-model` hidden (`display: none !important`).
  - Vertical flex column (`padding: 0 15px 40px`):
    - `order: 1`: `.landing-intro` centered (`padding-top: 40px`), `h1` `"AKSHAT BALOTHIYA"` (`32px`).
    - `order: 2`: `.mobile-photo` (`max-width: 380px`, Unsplash portrait `photo-1534528741775-53994a69daeb` with bottom alpha fade mask and purple drop-shadow).
    - `order: 3`: `.landing-info` centered (`h3` `"An"` hidden; `"AI ENGINEER"` `24px` `#c2a4ff` stacked cleanly above `"PYTHON DEVELOPER"` `18px` `#ffffffe6`).

---

## 2. About Section (`#about.about-section` inside `.pin-spacer-about-master-timeline`)
- **Desktop (`1440×900`):**
  - Starts at `y=1600`, pin spacer height `2500px`.
  - **3D + HUD Composition:** The 3D character shifts down to show hands typing on a white keyboard, while a translucent pink-violet **3D monitor screen** aligns directly behind `.about-hud-wrapper` (`width: 50%` container aligned right via `justify-content: flex-end`, `max-width: 660px`, `padding: 24px 30px`).
  - **HUD Frame:** Four `14×14px` `2px solid #c2a4ff` corner brackets (`.about-hud-corner-*`) and top/bottom `1px` purple gradient hairlines (`.about-hud-border-h`).
  - **Header Row:** Pill badge `01 // PROFILE` (`.about-tag-badge`, glowing `6px` dot) + right status `AI & ML SYSTEM BUILDER`.
  - **Heading:** `ABOUT ME` (`26px`, `#c481ff`, `letter-spacing: 8px`).
  - **Body Copy:** 6 paragraphs (`.about-line-text`, `1.15vw` ≈ `16.6px`, `600`, `#fff`, `text-shadow: 0 2px 10px rgba(0,0,0,.7)`) covering B.Tech CSE (AI/ML), shipping intelligent systems, hackathon/ideathon wins, ML/DL/LLMs passion, analytical mindset, and bold AI engineering.
  - **Footer Metadata:** `10px` monospace row `SYS.INIT // LIVING AVATAR` (left) and `INDIA // B.TECH CSE (AI/ML)` (right) below a `1px solid rgba(194,164,255,.15)` divider.
- **Mobile (`390×844`):**
  - Unpins (`height: auto; padding: 60px 0`), full-width centered HUD (`345.2×978.4px`, `padding: 25px 20px 20px`), `19px` body lines.

---

## 3. What I Do Section (`#what-i-do.whatIDO`)
- **Desktop (`1440×900`):**
  - `y=4100`, `1339.3×900px` three-zone composition:
    - **Left Zone (`.what-box-title`):** Stacked `WHAT` / `I` / `DO` (`calc(4.2vw + 24px)` ≈ `84.5px`, `700`; `DO` in `#c2a4ff`).
    - **Center Background:** 3D character seated on stool behind glowing pink monitor & desk, illuminated by `.character-rim`.
    - **Right Zone (`.what-box-cards` > `.what-box-in`):** `480px` column (`gap: 24px`) with 2 glassmorphic dashed cards (`.what-content`, white `12×12px` `3px` corner brackets, bottom-right `26×26px` `.what-arrow` chevron):
      1. **`AI / ML ENGINEER`** — *"Building intelligent systems & applied machine learning"*, paragraph on LLM pipelines, Groq LLaMA-3.3, Whisper STT, XAI, Graph ML + `SKILLSET & TOOLS` + 9 pills (`Python`, `Groq LLaMA-3.3`, `Whisper STT`, `PyTorch`, `TensorFlow`, `Scikit-learn`, `Graph ML`, `Explainable AI`, `Data Analytics`).
      2. **`SOFTWARE DEVELOPER`** — *"Full-stack web & cross-platform mobile development"*, paragraph on React Native, TypeScript, Java, REST APIs, OOP & DSA + `SKILLSET & TOOLS` + 10 pills (`React Native`, `TypeScript`, `JavaScript`, `Java`, `C`, `HTML5 / CSS3`, `SQL`, `Git & GitHub`, `TMDB API`, `OOP & DSA`).
- **Mobile (`390×844`):**
  - `<=1024px` switches to vertical flex (`height: 1184.7px`, `gap: 40px`): `WHAT I DO` centered above both cards (`padding: 22px 24px`, `h3` `22px`).

---

## 4. Career & Experience (`#experience.career-section.section-container`)
- **Desktop (`1440×900`):**
  - `y=5000`, `1200×998.4px` centered container.
  - **Heading:** `"My career & experience"` (`50px` at `<=1400px` / `70px` above `1400px`, `400`, vertical gradient `#7f40ff` → `#fff`).
  - **Timeline:** Center vertical `3px` gradient line (`.career-timeline` at `left: 50%`) with animated glowing purple `.career-dot`.
  - **4 Rows (`.career-info-box`, `justify-content: space-between`, `margin-bottom: 50px`):** Left `44%` (`.career-info-in`) holds title (`h4`), optional subtitle (`h5` `#c2a4ff`), and year (`h3`); right `44%` holds description (`p`, `14px`, `#adacac`):
    1. `Completed Class 12` / `Sagar Public School, Bhopal — 76%` | `2024`
    2. `Started B.Tech — CSE (AI/ML)` | `2024`
    3. `Python & Hackathons` | `2025`
    4. `Building & Improving` | `2026 — PRESENT`
- **Mobile (`390×844`):**
  - `.career-timeline` moves to `left: 0%`; rows stack vertically (`flex-direction: column; gap: 10px`) with `padding-left: 5%`; heading `45px`, year `33px`.

---

## 5. My Work Horizontal Showcase (`.work-section` inside `.pin-spacer-work-master`)
- **Desktop (`1440×900`):**
  - `y=6248.4`, pin spacer height `2900px`.
  - **Heading:** `"My Work"` (`Work` in `#c2a4ff`, `60px` when `max-height: 900px`).
  - **Horizontal Track (`.work-flex`):** Bounded by top/bottom `1px solid #363636` borders; each `.work-box` (`580px` wide, `padding: 40px 50px`, `border-right: 1px solid #363636`) contains index (`01`–`04`), title + category, `"Tools and features"` + comma-separated stack, `16/9` thumbnail (`.work-image-in`) with hover `.work-link` circle, 2-line description, and `View Project ↗` pill (`.work-action-btn`):
    1. **`01 CryptoTrace`** (`AI / Web3`) — `https://github.com/akshat-aetroiddestroyer/CryptoTrace-GitHub`
    2. **`02 Rurual Hart`** (`AI / E-Commerce`) — `https://github.com/akshat-aetroiddestroyer`
    3. **`03 NWP`** (`AI / Weather Intelligence`) — `https://github.com/akshat-aetroiddestroyer/adaptive-ai-nwp-weather-blending-platform`
    4. **`04 Bingebolt`** (`React Native / Entertainment`) — `https://github.com/akshat-aetroiddestroyer`
  - **End CTA Slide (`.work-box-cta`):** `"Want to see more?"` + subtitle + solid `#c2a4ff` pill `"See All Works →"` (`padding: 15px 35px`, `border-radius: 30px`) linking to `/myworks`.
- **Mobile (`390×844`):**
  - Unpinned into a 1-column vertical list (`2402.6px` tall); `.work-box` becomes `100%` width (`padding: 30px 15px`, `border-bottom: 1px solid #363636`), `h2` `36px`, `h3` `30px`, image `max-height: 200px`.

---

## 6. Flagship Innovation Detail (`#project-detail.project-detail-section`)
- **Desktop (`1440×900`):**
  - `y=9148.4`, `1424.8×1230.8px`, radial purple spotlight background.
  - **Header:** Emerald-dot pill `FLAGSHIP INNOVATION // ARCHITECTURE` + gradient heading `CryptoTrace — AI & Graph Platform` + Smart India Hackathon 2026 Winner summary.
  - **Main Glass Card (`.project-detail-card`):** `border-radius: 24px`, `380px`-tall hero banner (`/images/projects/cryptotrace.jpg`) with 6 dark frosted tag pills (`Python`, `Groq LLaMA-3.3-70B`, `Whisper STT`, `Graph ML`, `Anomaly Detection`, `FastAPI`).
  - **3-Column Feature Grid (`.project-detail-body`, `repeat(3, 1fr)`, `gap: 24px`):**
    1. `01 / DETECTION` — **Graph-Based Anomaly Scoring**
    2. `02 / REASONING` — **Groq LLaMA-3.3-70B Explainability**
    3. `03 / MULTILINGUAL` — **Real-Time Voice Intake Pipeline**
  - **Card Footer:** `"Open-source repository verified on GitHub • Smart India Hackathon 2026"` + gradient CTA button `"View Repository on GitHub ↗"`.
- **Mobile (`390×844`):**
  - `1895.7px` tall; `.project-detail-body` collapses to `grid-template-columns: 1fr` (`padding: 24px`).

---

## 7. Tech Stack (`#tech.techstack-new`)
- **Desktop (`1440×900`):**
  - `y=10379.2`, `1424.8×900px`.
  - **Background:** Full-bleed looping `/video/video.webm` (purple wireframe 3D vortex/funnel) behind `#00000080` overlay and top/bottom `#0b080c` gradient fades.
  - **Heading:** `TECH STACK` (`70px`, uppercase, white-to-`#c2a4ff` gradient).
  - **24-Tile Pyramid (`.techstack-pyramid`):** 5 rows of `5, 5, 5, 5, 4` glass tiles (`55×68px`, `border-radius: 10px`, grayscale icons turning full-color on hover):
    - Row 1 (5): `Python`, `Java`, `C`, `JavaScript`, `TypeScript`
    - Row 2 (5): `React Native`, `React`, `FastAPI`, `HTML5`, `CSS3`
    - Row 3 (5): `Machine Learning`, `Deep Learning`, `PyTorch`, `Scikit-learn`, `AI Reasoning`
    - Row 4 (5): `DSA`, `OOP` *(broken `c-plain.svg` ORB block)*, `SQL`, `NumPy`, `Pandas`
    - Row 5 (4): `Git`, `GitHub`, `VS Code`, `Linux`
- **Mobile (`390×844`):**
  - Preserves exact **5-5-5-5-4** pyramid layout with `40×50px` tiles (`20×20px` icons, `6px` labels, `gap: 6px`, heading `36px`).

---

## 8. Contact & Integrated Footer (`#contact.contact-section.section-container`)
- **Desktop (`1440×900`):**
  - `y=11279.2`, `1200×540px`. *No separate `<footer>` tag is used on `/`.*
  - **Heading:** `AKSHAT BALOTHIYA` (`55px` at `>=1300px`, `600`).
  - **3-Column Flex (`.contact-flex`, `justify-content: space-between`):**
    - **Col 1:** `Email` → `akahatbalothiya@gmail.com`; `Location` → `India`.
    - **Col 2:** `Social` → 4 underlined `24px` links (`Github ↗`, `Linkedin ↗`, `Twitter (X) ↗`, `Instagram ↗`).
    - **Col 3 (Footer Attribution):** `Designed and Developed by` + `Akshat Balothiya` (in `#c2a4ff`) + `© 2026`.
- **Mobile (`390×844`):**
  - `<=900px` collapses `.contact-flex` to 1 vertical column (`gap: 40px`, `padding-bottom: 50px`, heading `32px`).

---

## 9. Play With Me (`#play.play-section`)
- **Desktop (`1440×900`):**
  - `y=11819.2`, `1424.8×1165.9px`.
  - **Header:** Gradient `"Play With Me"` (`calc(3vw + 20px)`) + `"Challenge Akshat's AI Chess Engine right here in your browser"`.
  - **3-Column Interactive Studio (`.chess-container.embedded`):**
    - **Left (`.chat-panel`, `max-width: 380px`, `height: 580px`):** `💬 Talk with me`, greeting bubble, 2 quick prompts (`"What are your top projects?"`, `"Tell me about your AI / ML background"`), `"Type a message..."` input, `#c2a4ff` send button (`➤`).
    - **Center:** Top `🤖 Akshat (AI) · ELO 3640` bar + `520×520px` 8×8 `.chess-board` (purple/lavender squares, glowing outline pieces, rank/file coordinates `1–8`, `a–h`).
    - **Right (`.chess-side-panel`, `200px`):** Turn status (`White's turn`), scrollable `MOVES` box (`120px`), `New Game`, `Flip Board`, and bottom `👤 You · White` bar.
  - **Bottom CTA:** Pill button `↑ BACK TO TOP` (`.back-to-top-btn`).
- **Mobile (`390×844`):**
  - Stacks vertically (`order: 1` `340×340px` chess board → `order: 2` player/status/moves/buttons → `order: 3` `350px`-tall chat panel → `↑ BACK TO TOP`).

---

## Secondary Routes Verified
- **`/myworks`:** Standalone page with centered `← Back to Home` pill, `All Works` (`70px` desktop / `45px` mobile), subtitle, and `repeat(auto-fill, minmax(350px, 1fr))` (`1fr` mobile) grid containing **5** cards (`01 CryptoTrace`, `02 Rurual Hart`, `03 NWP`, `04 Bingebolt`, `05 Python Basics & Core Algorithms`).
- **`/play`:** Standalone full-screen Chess & AI Chat view with `← Back to Portfolio` pill; hides `.header`, `.icons-section`, ambient circles, and `.nav-fade`.
