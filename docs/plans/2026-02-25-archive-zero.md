# Archive Zero MVP Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build "Archive Zero" MVP, a vanilla JS web app for curating digital memories with GSAP animations and a Technical Mono Code Brutalism aesthetic using static mock data.

**Architecture:** A lightweight Vanilla JS setup using Vite. ES6 modules for component logic, CSS variables for the strict design system, and a global GSAP animation layer to handle scroll-driven interactions, SplitText reveals, and layout state transitions without a heavyweight UI framework.

**Tech Stack:** Vanilla JavaScript (ES6), Vite, CSS3, GSAP (ScrollTrigger, SplitText, FlipPlugin, MotionPathPlugin, CustomEase), Lenis (smooth scrolling).

---

### Task 1: Project Initialization & Directory Structure

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/styles/variables.css`
- Create: `src/styles/main.css`

**Step 1: Initialize Vite project and install dependencies**
Run: `npm init -y && npm install vite gsap @studio-freight/lenis --save && npm install typescript --save-dev`
Expected: Packages installed successfully.

**Step 2: Create base styles and variables**
Create `src/styles/variables.css` containing Deep Terminal Black `#0A0A0A`, Terminal Green `#00FF9D`, Terminal Gray `#B0B0B0`, and fonts (Space Mono, EB Garamond).

**Step 3: Create shell HTML structure**
Create `index.html` referencing `src/main.js` and `src/styles/main.css`.

**Step 4: Verify build**
Run: `npx vite build`
Expected: PASS with dist folder created.

**Step 5: Commit**
```bash
git add package.json index.html src/
git commit -m "chore: initialize vite project with base css and html structure"
```

### Task 2: Mock Data & State Management

**Files:**
- Create: `src/data/mockMemories.js`
- Create: `src/js/store.js`

**Step 1: Write static mock data**
Create `src/data/mockMemories.js` exporting `const memories = [{ id: 1, title: 'INIT_SEQ', ... }]`.

**Step 2: Create simple state store**
Create `src/js/store.js` that imports `mockMemories` and exports getter functions.

**Step 3: Verify data accessibility**
Run: `node -e "import('./src/data/mockMemories.js').then(m => console.log(m.memories.length > 0 ? 'PASS' : 'FAIL'))"`
Expected: PASS

**Step 4: Commit**
```bash
git add src/data/ src/js/store.js
git commit -m "feat: add static mock memory data and basic store"
```

### Task 3: Global Animation System (Lenis & GSAP)

**Files:**
- Modify: `src/main.js`
- Create: `src/js/animations.js`

**Step 1: Initialize Lenis smooth scroll**
Setup Lenis in `src/main.js` with `requestAnimationFrame` loop.

**Step 2: Setup GSAP Text Animations Utilities**
Create helper functions in `src/js/animations.js` for `SplitText` reveals and GSAP `ScrollTrigger`.

**Step 3: Verify build**
Run: `npx vite build`
Expected: PASS (build successful)

**Step 4: Commit**
```bash
git add src/main.js src/js/animations.js
git commit -m "feat: setup lenis smooth scroll and global gsap utilities"
```

### Task 4: Loading Screen & Floating Navigation

**Files:**
- Modify: `index.html`
- Create: `src/js/components/loading.js`
- Create: `src/js/components/navigation.js`

**Step 1: Build Loading DOM and CSS**
Add loading overlay `#loading-screen` to `index.html` and styling in `main.css`.

**Step 2: Implement GSAP Timeline for Loading**
Write GSAP sequence in `loading.js` (blinking cursor -> 0-100% progress -> split horizontal).

**Step 3: Implement Floating Nav animations**
Create horizontal bar floating at bottom. Write hover transitions and GSAP `quickTo` logic in `navigation.js`.

**Step 4: Verify build**
Run: `npx vite build`
Expected: PASS

**Step 5: Commit**
```bash
git add index.html src/js/components/ src/styles/
git commit -m "feat: implement loading screen and floating navigation"
```

### Task 5: Home & Archive Views (Bento Grid Extreme Asymmetry)

**Files:**
- Create: `src/js/views/home.js`
- Create: `src/js/views/archive.js`
- Modify: `src/styles/main.css`

**Step 1: Build Bento Grid CSS**
Add CSS Grid rules for extreme asymmetry with varying spans.

**Step 2: Implement Home View**
In `home.js`, map mock data to DOM, apply GSAP `ScrollTrigger` staggered reveals and `SplitText` hero animations.

**Step 3: Implement Archive View & Interactions**
In `archive.js`, render timeline nodes, add GSAP `ScrollTrigger` scrub spacing, and `FlipPlugin` for filter shuffle.

**Step 4: Verify views rendering logic**
Run: `npx vite build`
Expected: PASS

**Step 5: Commit**
```bash
git add src/js/views/ src/styles/main.css
git commit -m "feat: implement home bento grid and archive timeline views"
```
