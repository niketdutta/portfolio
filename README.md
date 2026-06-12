# ✦ Niket Dutta — Portfolio 2026 ⚡

A high-impact, retro-brutalist developer portfolio website built with **React 19**, **Tailwind CSS**, and **Framer Motion**, featuring smooth momentum physics and hand-drawn doodle aesthetics.

## 📸 Previews

<p align="center">
  <img src="public/1.png" alt="Hero Section Preview" width="49%" />
  <img src="public/2.png" alt="About Section Preview" width="49%" />
</p>

---

## 🎨 The Aesthetic

Inspired by **90's retro-brutalism** and **street/doodle art**:
*   **Typography**: Immersive custom display fonts (`CHETKIYTYPEFACE`, `PaintRough`) mixed with modern grotesque sans-serifs (`Bricolage Grotesque`, `Space Grotesk`).
*   **Vibe**: High contrast dark layout, gold-yellow paint accents (`#ffdca1`), Polaroid image layouts, custom dinosaur stickers, and retro Windows 95 UI frames.
*   **Interactions**: Tactile, organic, and bouncy.

---

## 🚀 Key Features

*   **⚡ Real-Time Sketching Loader**: A custom full-screen entry sequence featuring a double-stroke outline star drawing itself using SVG path-length physics, accompanied by a pencil-hatching progress bar and console log updates (*"Sharpening pencil tool..."*, *"Mixing spray paint yellow..."*).
*   **🕹️ Interactive Physics Draggables**: Gold 3D letters and metallic sphere decorations floating in the background can be clicked, grabbed, and **dragged around** with springy bounce-back constraints.
*   **🪐 Butter-Smooth Scrolling**: Integrated **Lenis** smooth momentum scrolling for a fluid, natural feel, paired with a custom scrollbar-free full window canvas.
*   **📈 Scroll Progress Tracker**: A minimal, spring-smoothed progress line tracking viewport depth at the top edge of the screen.
*   **🗂️ Staggered Entrance & Counter-Tilted Hover**: Grid elements (Journey blocks, Skills tagboards) reveal themselves in stagger transitions. Project cards counter-tilt and slide upright with spring lifts when hovered.
*   **📱 fully Responsive Layout**: Hand-tailored navigation with sliding active-state pill indicators that collapse into an animated drawer on mobile viewports.

---

## 🛠️ Built With

*   **Core**: [React 19](https://react.dev/) + [Vite](https://vitejs.dev/) (fast HMR dev server)
*   **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
*   **Motion**: [Framer Motion v12](https://www.framer.com/motion/) (path animations, layout morphs, drag physics)
*   **Physics Scroll**: [Lenis](https://lenis.darkroom.engineering/) (momentum scrolling)
*   **Icons**: [Google Material Symbols](https://fonts.google.com/icons)

---

## 💻 Getting Started

### Prerequisites
Make sure you have Node.js (v18+) installed.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/PhoenixUchiha/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

### Building for Production
To generate a production bundle:
```bash
npm run build
```
Verify build output locally using:
```bash
npm run preview
```

---

## 📂 Project Structure

```
├── public/                 # Static assets
└── src/
    ├── assets/             # Vector icons, profile picture SVGs, & custom fonts
    │   ├── fonts/          # PaintRough.ttf & CHETKIYTYPEFACE.ttf
    │   └── svg/            # Document, Background, & profile illustrations
    ├── components/         # React Components
    │   ├── Loader.jsx      # Sketch-draw entry loader screen
    │   ├── Navbar.jsx      # Fluid sliding nav & mobile drawer
    │   ├── Hero.jsx        # Display header & physics draggable toys
    │   ├── About.jsx       # Biography & retro Polaroid frame
    │   ├── Strengths.jsx   # Interactive tagboards & career roadmap
    │   ├── Projects.jsx    # GitHub repository grid with tilt triggers
    │   ├── MarqueeBanner.jsx # Infinite scrolling doodle strip
    │   ├── Footer.jsx      # Social hubs & signature
    │   └── HireModal.jsx   # Brutalist contact overlay (AnimatePresence)
    ├── App.jsx             # Main container (Lenis wrapper & progress bar)
    ├── index.css           # Global custom classes & scrollbar hide overrides
    └── main.jsx            # React root mount
```

---

<p align="center">
  Made with ✦ and lots of coffee by <a href="https://github.com/PhoenixUchiha">Niket Dutta</a>
</p>
