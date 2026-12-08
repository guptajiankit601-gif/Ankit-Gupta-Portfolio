# ANIMATION_SPEC.md — Keyframes, Scroll Choreography & Interactive Micro-Interactions

All `@keyframes`, transitions, GSAP ScrollTrigger behaviors, and interactive states below were observed directly on `https://akshhat-portfolio.netlify.app/` and extracted from `/assets/index-B_zGMF1s.css`.

---

## 1. CSS `@keyframes` Catalog (Verbatim)

All 14 `@keyframes` rules in `/assets/index-B_zGMF1s.css`:

```css
/* Ambient Floating Orbs */
@keyframes floatOrb1 {
  0%, to { transform: translate(0) scale(1); }
  50% { transform: translate(30px, 20px) scale(1.1); }
}
@keyframes floatOrb2 {
  0%, to { transform: translate(0) scale(1); }
  50% { transform: translate(-20px, -30px) scale(1.05); }
}

/* Preloader Animations */
@keyframes loaderGame {
  0% { transform: translate(0); }
  to { transform: translate(-300px); }
}
@keyframes ball25 {
  0%   { transform: translateY(70px); }
  15%  { transform: translateY(10px); }
  30%  { transform: translateY(70px); }
  45%  { transform: translateY(10px); }
  67%  { transform: translateY(70px); }
  80%  { transform: translateY(10px); }
  90%  { transform: translateY(70px); }
  to   { transform: translateY(70px); }
}
@keyframes movingTextRight {
  0%  { transform: translate(-50%); }
  to  { transform: translate(0); }
}
@keyframes movingTextLeft {
  0%  { transform: translate(0); }
  to  { transform: translate(-50%); }
}
@keyframes blink {
  0%  { opacity: 0; }
  25% { opacity: 1; }
  75% { opacity: 1; }
  to  { opacity: 0; }
}
@keyframes blinkDone {
  to { opacity: 0; }
}
@keyframes fadeIn {
  to { opacity: 1; }
}
@keyframes loadingCircle {
  0% { transform: translate(-95%, -75%) rotate(0); }
  to { transform: translate(-95%, -75%) rotate(360deg); }
}
@keyframes loadingCircle2 {
  to { transform: translate(calc(100% - 2px), -50%) rotate(360deg); }
}

/* Career Timeline Glowing Dot */
@keyframes timeline {
  10%, 20%, 50%, 70%, 90% {
    box-shadow: 0 0 5px 2px #d29bff;
  }
  10%, 30%, 0%, to, 64%, 80% {
    box-shadow: 0 0 5px 2px #d29bff, 0 0 15px 5px #d097ff, 0 0 110px 20px #f2c0ff;
  }
}

/* AI Chat Panel Entrance & Typing Indicator */
@keyframes chatSlideIn {
  0% { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes typingPulse {
  0%, 80%, to { transform: scale(0.4); opacity: 0.3; }
  40% { transform: scale(1); opacity: 1; }
}
```

---

## 2. Hover & Click Micro-Interactions

| Element | Trigger | Exact CSS Transition / Visual Effect |
| --- | --- | --- |
| **Navbar Links (`.hover-link` / `.hover-in`)** | Hover | Dual-line upward text roll: `.hover-in` translates `translateY(-100%)` over `.3s ease` while changing color to `#c2a4ff`, revealing the duplicate label positioned at `top: 100%`. |
| **Bottom-Left Social Icons (`.social-icons a`)** | Hover | Color shifts from `#eae5ec` to `#c2a4ff` (`.3s ease`); magnetic position offset via CSS vars `--siLeft` / `--siTop` with `transition: transform .3s ease-out, color .3s ease`. |
| **Resume CTA (`.resume-button`)** | Hover | Text shifts `#adacac` → `#ffffff` with `text-shadow: 0 0 15px rgba(194,164,255,.7)`; document icon lifts `translateY(-2px)` and turns `#ffffff` (`.3s ease`). |
| **Custom Cursor (`.cursor-main`)** | Pointer move | Fixed `50×50px` (`>=600px`) `#e6c3ff` orb with `mix-blend-mode: difference` and `0 0 30px #af83ff` glow; `transition: width .3s ease-out, height .3s ease-out, opacity .3s ease-out`. |
| **Preloader Button (`.loading-button:before`)** | Hover / Move | `60×60px` white radial spotlight (`filter: blur(60px)`) tracks `--mouse-x` / `--mouse-y` and fades in (`opacity: 0` → `1`, `.3s`). |
| **What I Do Cards (`.what-content`)** | Hover / Click (`.what-content-active`) | Dashed border shifts `rgba(255,255,255,.28)` → `#c2a4ff99`; shadow deepens to `0 25px 60px #000000bf, inset 0 0 30px #aa42ff26` (`all .4s cubic-bezier(.2,.8,.2,1)`); chevron `.what-arrow` rotates (`135deg`). |
| **Work Project Thumbnail (`.work-image-in`)** | Hover | Scales to `scale(1.03)` (`cubic-bezier(.2,.8,.2,1)` `.4s`), border shifts to `#c2a4ff59`, purple glow shadow `0 16px 45px #a855f740, 0 0 25px #a855f72e`, and circular floating `.work-link` icon appears. |
| **Work Action Pill (`.work-action-btn`)** | Hover | Fills solid `#c2a4ff`, text flips `#0b0712`, nudges `translate(3px)`, adds `0 0 16px #c2a4ff59` glow (`.3s ease`). |
| **CryptoTrace Feature Cards (`.project-feature-col`)** | Hover | Bg shifts `#ffffff08` → `#c2a4ff14`, border shifts to `#c2a4ff4d`, lifts `translateY(-4px)` (`.3s ease`). |
| **CryptoTrace Repo CTA (`.project-action-btn`)** | Hover | Lifts `translateY(-2px)` and expands violet shadow `0 4px 20px #aa42ff66` → `0 8px 30px #aa42ff99` (`.3s ease`). |
| **Tech Stack Tiles (`.techstack-item`)** | Hover | Grayscale icon transitions to full color; tile lifts `translateY(-6px) scale(1.08)`, fills `#c2a4ff1a`, border `#c2a4ff`, glow `0 8px 30px #c2a4ff40` (`.3s ease`). |
| **Back to Top Button (`.back-to-top-btn`)** | Hover | Fills `#c2a4ff`, text turns `#0b080c`, glow `0 0 25px #c2a4ff66` (`.3s ease`). |

---

## 3. Scroll-Driven Choreography (GSAP ScrollTrigger)

### Desktop (`>=1025px` / `>768px`) Pinned Timelines
1. **3D Character + Rim Light Continuity (`.character-container`, `position: fixed; z-index: 5`):**
   - **Stage 1 — Hero (`y = 0`, `.pin-spacer-hero-pinned-master` `1600px`):** Front-facing bust shot centered between left/right text columns. `.character-rim` sits at `opacity: ~0.96`, `translate(-50%, 0%) translate3d(0px, 56.9%, 0px) scale(1.4, 1.4)`.
   - **Stage 2 — About (`y = 1600`, `.pin-spacer-about-master-timeline` `2500px`):** As the user scrolls into `#about`, the Three.js camera shifts downward and orbits slightly so the character's hands typing on the white keyboard appear at the bottom, while a **translucent pink-violet 3D monitor** frames the right-aligned `.about-hud-wrapper` (`x: 695px, y: 182px`). `.about-heading` (`ABOUT ME`) and `.about-line-text` animate in kinetically (`will-change: transform, opacity, filter`).
   - **Stage 3 — What I Do (`y = 4100`):** Camera zooms out and repositions to the seated full-body desk silhouette (character seated on stool behind a glowing pink monitor in the center background between `WHAT I DO` and the two cards), with bright `.character-rim` light beneath the desk.
   - **Exit:** After `.whatIDO`, `.character-container` fades out before `.career-section`.
2. **Career Timeline (`#experience`):** Vertical `.career-timeline` gradient line grows downward with the pulsing `.career-dot` (`animation: timeline .8s linear infinite forwards`), revealing rows sequentially as the user scrolls.
3. **My Work Horizontal Scroll (`.pin-spacer-work-master` `2900px`):** Pins `.work-section` and translates `.work-flex` horizontally across cards `01` → `04` → `.work-box-cta` (`See All Works →`).

### Mobile (`<=768px`) & Tablet (`<=1024px`) Transitions
- At `<=1024px`, `#about` unpins and `.whatIDO` stacks vertically.
- At `<=768px`, `hero-pinned-master` and `work-master` horizontal scroll disengage completely; `.character-model` is hidden (`display: none !important`) and all sections flow natively along the vertical axis.

---

## 4. Interactive Application States (`#play` & `/play`)

1. **Preloader Exit:** Progress increments (`LOADING 26%` → `WELCOME`), `.loading-screen` fades out (`opacity .8s cubic-bezier(.4, 0, .2, 1)`), and `body.loading-active` is removed to reveal the hero typography and chrome.
2. **AI Chat Panel (`.chat-panel`):**
   - Clicking a quick-prompt pill (`"What are your top projects?"`) or submitting input appends the user's lavender bubble on the right and sends `POST /api/chat`.
   - When `/api/chat` returns `404` (on static hosting), the UI seamlessly appends a formatted assistant message summarizing CryptoTrace, Rurual Hart, NWP, and Bingebolt.
3. **Interactive Chess Engine (`/redoxchess.js`):**
   - **Piece Selection:** Clicking a white piece (e.g., `e2` pawn) applies `.selected` (`#fb8dff80`) and renders `.move-indicator` dots on all legal target squares (`e3`, `e4`).
   - **Move Execution & AI Turn:** Clicking a legal destination executes the move (`1.e4` logged in `.move-history-list`), updates status to `"Black's turn (AI thinking...)"`, shows `"Thinking..."` under `Akshat (AI)`, and triggers the AI reply.
   - **Controls:** `New Game` resets the board/history; `Flip Board` reverses board orientation (moving rank `1` to the top-left).
