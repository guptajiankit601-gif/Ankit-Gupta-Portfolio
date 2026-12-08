# Ankit Gupta — Personal Portfolio

Personal portfolio built with **React.js**, **Vite**, **JavaScript**, **CSS**, and **Framer Motion**.

## Local Development

```bash
cd portfolio
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## Project Structure

```text
portfolio/
  public/
    images/         # Drop profile-photo.png and project screenshots here
    icons/          # Favicon and static icon assets
  src/
    assets/
    components/     # Reusable UI primitives (Navbar, HudFrame, ProjectCard, SkillCard, Footer, etc.)
    data/
      portfolioData.js  # Central editable store for bio, education, skills, projects, achievements & links
    hooks/          # Custom pointer and scroll hooks
    sections/       # Page sections (Hero, About, WhatIDo, Education, Work, TechStack, Contact)
    styles/         # Design tokens, typography, buttons, global styles, and keyframes
  netlify.toml      # Netlify build, SPA fallback, and cache headers
```

## Updating Content & Assets

1. **Profile & Contact Info:** Edit `src/data/portfolioData.js` to replace placeholder `email`, LinkedIn URL, and `achievements`.
2. **Profile Photo:** Place `profile-photo.png` in `public/images/` and set `profilePhotoUrl: '/images/profile-photo.png'` in `src/data/portfolioData.js`.
3. **Resume PDF:** Place `resume.pdf` inside `public/resume.pdf` so the fixed `RESUME` button opens your document.
4. **Projects (`Farmer Diary` & `CareerUp`):** Add screenshots in `public/images/` and populate `technologies`, `description`, `image`, `githubUrl`, and `liveUrl` in `src/data/portfolioData.js`.

## Netlify Deployment

### Option 1: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
cd portfolio
npm run build
netlify deploy --prod --dir=dist
```

### Option 2: Git Integration (Recommended)
1. Push this repository to GitHub (`guptajiankit601-gif`).
2. In Netlify, choose **Add new site → Import an existing project**.
3. Set **Base directory** to `portfolio`, **Build command** to `npm run build`, and **Publish directory** to `portfolio/dist`.
4. Click **Deploy site** (`netlify.toml` handles redirects and caching automatically).
