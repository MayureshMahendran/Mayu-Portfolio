# Mayuresh Mahendran — Personal Developer Portfolio

A pixel-accurate, high-performance static developer portfolio website for **Mayuresh Mahendran**, inspired by the **Davis** portfolio design system. Built with React, Vite, Tailwind CSS, and Lucide React icons.

---

## 🚀 Live Demo & Reference Alignment

- **Visual Reference Design Authority:** [Davis Personal Portfolio](https://devis-react.vercel.app/?storefront=envato-elements)
- **Palette:** Dark Navy (`#070d1b`), Card Navy (`#101624`), Golden Amber Accent (`#fec544`), Title White (`#fdfeff`), Text Muted (`#a9adb8`)
- **Typography:** Inter, Roboto, Open Sans

---

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 + Custom Davis Design System
- **Icons:** Lucide React + Custom crisp SVG Brand Icons
- **Language:** JavaScript ES6+
- **Architecture:** 100% Static Frontend (No backend, no Express, no database required)

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx         # Sticky header with active highlight, phone widget & mobile drawer
│   ├── Footer.jsx         # Copyright, social links & floating scroll-to-top button
│   ├── SectionTitle.jsx   # Davis signature dual-layer watermark + accent title
│   ├── Button.jsx         # Reusable primary (#fec544) & outline buttons
│   ├── SocialLinks.jsx    # Hover-animated social circular icons
│   ├── SkillItem.jsx      # Animated proficiency progress bars
│   ├── ExperienceItem.jsx # Chronological resume timeline card with node dot
│   ├── ProjectCard.jsx    # Zoomable project card with overlay & quick links
│   └── Icons.jsx          # SVG brand icons (LinkedIn, GitHub)
├── sections/
│   ├── Hero.jsx           # Split hero layout with parallax portrait & CTAs
│   ├── About.jsx          # Bio, 2-column details grid & resume download
│   ├── Skills.jsx         # Categorized tech badges & animated progress bars
│   ├── Experience.jsx     # Dual-column Education & Experience timeline
│   ├── Projects.jsx       # Category filter tabs & interactive detail modal
│   └── Contact.jsx        # Functional mailto contact form & contact cards
├── data/
│   ├── profile.js         # Core personal branding, bio & contact details
│   ├── skills.js          # Technical skills & category breakdowns
│   ├── experience.js      # Verified career experience & education history
│   ├── projects.js        # Commercial & freelance projects portfolio
│   └── socialLinks.js     # External profiles (LinkedIn, GitHub, Email, Phone)
├── App.jsx                # Main single-page application layout
├── main.jsx               # React entry point
└── index.css              # Davis theme variables & global styles

public/
├── images/
│   ├── background/        # Hero background textures
│   ├── section/           # Hero & About portrait images
│   ├── portfolio/         # High-resolution project showcase screenshots
│   ├── icon/              # Category & resume icons
│   ├── logo.png           # Portfolio brand logo
│   └── favicon.png        # Browser favicon
└── resume.pdf             # Downloadable resume PDF
```

---

## ⚙️ Centralized Data Management

All resume content is decoupled from presentation and stored strictly in `src/data/`:
- Edit `src/data/profile.js` to change your name, title, bio, contact details, or resume URL.
- Edit `src/data/skills.js` to adjust progress bars or tech categories.
- Edit `src/data/experience.js` to add new roles or education milestones.
- Edit `src/data/projects.js` to add, update, or remove portfolio projects.
- Edit `src/data/socialLinks.js` to change social media URLs.

---

## 💻 Getting Started Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```
Generates an optimized static bundle in the `dist/` directory.

### 4. Preview Production Build
```bash
npm run preview
```

### 5. Linting Check
```bash
npm run lint
```

---

## 🌐 Deployment Instructions

Because this is a 100% static frontend application, you can deploy the `dist/` folder to any static hosting provider:

### Vercel
```bash
npm run build
npx vercel deploy --prod
```

### Netlify
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

### GitHub Pages
1. In `vite.config.js`, set `base: '/<repository-name>/'` (if using project pages).
2. Deploy the `dist/` directory via the `gh-pages` branch or GitHub Actions.

### cPanel / Apache / Nginx
1. Run `npm run build`.
2. Upload all files from inside `dist/` directly to your `public_html/` folder.
