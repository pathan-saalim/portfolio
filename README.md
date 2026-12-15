# Saalem Pathan — 3D Portfolio

A colourful, animated 3D portfolio for **Pathan Saalem Ibrahim** — BCA graduate & Python Full Stack Developer.
Built with **React + Vite**, **Three.js / React Three Fiber**, and **Framer Motion**.

Live sections: Hero (3D scene + profile card) · About · Skills · Work · Education & Certification · Contact.

---

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

---

## 📸 Photos

Both photos are **imported as build assets** (not served from `public/`), so Vite
fingerprints them — a stale or half-broken cached image can never appear.

| File | Where it shows | Framing |
| --- | --- | --- |
| `src/assets/hero-portrait.jpg` | The glass card in the hero | 4:5, 840 × 1050 |
| `src/assets/portrait-standing.jpg` | “Life, beyond the code.” polaroid strip | 4:4.7, 760 × 893 |

They are wired up in `src/data/profile.js` (`profile.photo` and `photos`).
To swap a photo, replace the file and keep roughly the same crop — no code change needed.
To add a **third** photo, add another object to the `photos` array in `src/data/profile.js`.

The hero card falls back to a gradient “SP” monogram if the image is ever missing.

---

## Editing your content

All text, links and data live in **`src/data/profile.js`** — name, email, phone, LinkedIn,
objective, stats, skills, the LearnHub project, education and the certification.
Change it there once and every section updates.

Your résumé is served from `public/resume.pdf` (already the file you sent).
Replace that file to update the download.

---

## Structure

```
index.html                  fonts, SEO meta, JSON-LD Person schema
public/
  resume.pdf                résumé download
  favicon.svg
src/assets/
  hero-portrait.jpg         hero card portrait
  portrait-standing.jpg     moments strip photo
src/
  App.jsx                   page composition, cursor glow
  styles.css                the whole design system
  data/profile.js           all CV content
  components/
    Nav.jsx                 sticky nav, scroll spy, mobile menu
    Hero.jsx                headline, typewriter, profile card
    HeroCanvas.jsx          the 3D scene (iridescent knot, sparkles, crystals)
    About.jsx  Skills.jsx  Work.jsx  Journey.jsx  Contact.jsx  Footer.jsx
    ui.jsx                  reveal animations, 3D tilt cards, aurora background
```

---

## Deploy

**Vercel / Netlify:** import the repo, build command `npm run build`, output directory `dist`.

**GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.js`, then publish `dist/`.

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (the 3D canvas is skipped entirely for those users).
- The 3D canvas pauses rendering when the hero scrolls out of view.
- Canvas pixel ratio is capped at 1.75, and the bundle is code-split into `three` / `r3f` / `motion` chunks.
- Fully responsive down to 360 px, keyboard-focusable controls, semantic landmarks.
