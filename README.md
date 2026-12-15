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

## 📸 Adding your photos

### 1. Hero portrait (the big card)

Drop your photo into the `public/` folder and name it exactly:

```
public/profile-photo.jpg
```

That's it — the site detects it automatically. Until then it shows a gradient **“SP” monogram** placeholder.

Tips for the best result:

- **Portrait orientation**, roughly **4:5** (e.g. 1200 × 1500 px).
- Head-and-shoulders framing; face in the upper third (the card crops from the top).
- Good lighting, plain/simple background. Keep the file under ~400 KB.

`.png` also works — just update the filename in `src/components/Hero.jsx`
(`<img src="/profile-photo.jpg" …>`).

### 2. More photos (optional gallery)

You can also add project screenshots or extra photos to `public/`, e.g.
`public/gallery-1.jpg`, and I can wire up a gallery section for them.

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
  profile-photo.jpg         ← add your photo here
  resume.pdf                résumé download
  favicon.svg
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
