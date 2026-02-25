# Harbor Elite Residences

![Harbor Elite Residences](public/screenshots/01-home.png)

Welcome to **Harbor Elite Residences**, a luxurious waterfront property portfolio platform. Designed to reflect the pinnacle of modern digital aesthetics predicted for 2026, the application merges elegant minimalism with maximalist interactive grids, fluid WebGL-inspired SVG shaders, and seamless GSAP-driven scrollytelling.

## 🌊 Vision & Aesthetic

The purest expression of Harbor exclusivity. Transcending conventional luxury, we curate spaces where architecture meets the horizon.

- **Asymmetric Bento Grids**: Break away from rigid boundaries. Our property showcase uses overlapping, chaotic, yet perfectly balanced grids that react dynamically to your scroll.
- **Skeuomorphic Empathy**: Glassmorphic floating nav bars, velvet/marble noise layers, and dynamic shadows that give the interface a tangible, deeply premium feel.
- **Micro-Interactions**: Features a custom magnetic blending cursor, idle kinetic font morphing, and a unique "highlighter sweep" text animation for an engaging reading experience.
- **Fluid Page Transitions**: Navigating between properties triggers a liquid displacement SVG filter, simulating the surface of harbor water.

## 📸 Platform Views

### 1. Landing (Home)
The origin point. Features a staggered reveal of the "Elite Waterfront Living" title that breathes every 5 seconds. As you scroll, an extreme asymmetric grid of premium properties emerges from the depths with parallax layering.

### 2. Residences Gallery
![Residences](public/screenshots/02-residences.png)
Explore our curated list of masterfully engineered estates. Each card boasts a saturation/contrast hover effect with kinetic typography morphing.

### 3. Guest Portfolio (Interactive)
![Profile](public/screenshots/03-profile.png)
Your private sanctuary awaits. Re-arrange your saved layout fragments using a custom drag-and-drop GSAP interface. The cards feature a chaotic initial visual scatter and respond with elastic physical bounces upon interaction.

## 🛠 Features & Tech Stack

- **Vanilla JavaScript (ES6 Modules)**: No heavy frameworks (React/Vue). Lean and ridiculously fast.
- **Vite**: Rapid development environment and optimized production builds.
- **GSAP (GreenSock)**: The engine behind the magic. Utilizes `ScrollTrigger`, `CustomEase`, and `Draggable` for performant 60fps animations.
- **Lenis**: Smooth scrolling architecture ensuring a butter-smooth layout traversal.
- **Variable Fonts**: Utilizing `Montserrat` and `Source Code Pro` with dynamic `font-variation-settings` for kinetic weight morphing.
- **SVGFE (Scalable Vector Graphics Filter Effects)**: Custom `<feTurbulence>` and `<feDisplacementMap>` liquid shader pipelines.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/harbor-elite-residences.git
   cd harbor-elite-residences
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## 🧹 Project Cleanup 
All development artifacts, temporary bug-testing scripts (`test-local.js`, `capture_docs.js`), and excess video recordings (`*.webp`) generated during the rapid prototyping phase have been scrubbed from the repository.

---
*Built with absolute precision for those who demand the extraordinary.*
