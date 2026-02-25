# Harbor Elite Residences Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Transform the current Vanilla JS Vite project into a highly interactive, 2026-trend luxury real estate web app integrating minimal bases with messy bento grids, skeuomorphic ripples, and scroll-scrubbed kinetic text.

**Architecture:** Vanilla JS using ES6 modules. Complex UI states are derived natively via GSAP ScrollTrigger timelines. UI effects utilize CSS filters for noise (texture) and variable fonts for kinetic states.

**Tech Stack:** Vanilla JavaScript, Vite, CSS3, GSAP (ScrollTrigger, SplitText, Draggable, CustomEase), Web Audio API.

---

### Task 1: Global Setup & Assets Reconstruction

**Files:**
- Modify: `index.html`
- Modify: `src/styles/variables.css`
- Modify: `src/styles/main.css`

**Step 1: Setup HTML and Fonts**
Update `index.html` to include variable fonts (e.g., Montserrat/Inter for sans, Source Code Pro for mono).

**Step 2: Update CSS Variables**
Update `variables.css` with the new palette (Soft Beige `#F5F2EE`, Navy `#001F3F`, Ocean Blue `#007BFF`, Teal `#20C997`) and noise filter properties. Include custom easing variables.

**Step 3: Add Global Texture and Resets**
Modify `main.css` to add the `noise(0.05)` pseudo-element for the entire body to simulate velvet/marble grain.

### Task 2: Core Interactivity Utilities (Audio, Vibration, GSAP)

**Files:**
- Create: `src/js/utils/multisensory.js`
- Modify: `src/js/animations.js`

**Step 1: Build Multisensory System**
Create `multisensory.js` containing `playHum()` (using `AudioContext` oscillators) and `triggerHaptic(ms)` using `navigator.vibrate(ms)`.

**Step 2: Re-tool GSAP Animations**
Update `animations.js` to include:
- `applySkeuomorphicRipple(element)`: Simulates velvet ripple.
- `initKineticTypography(element)`: Hooks font-variation-settings to scroll/hover.
- Setup custom GSAP easing: `CustomEase.create("luxury", "0.42, 0, 0.58, 1")`.

### Task 3: Data & Copywriting

**Files:**
- Modify: `src/data/mockMemories.js` -> Rename/Refactor to `src/data/mockResidences.js`
- Modify: `src/js/store.js`

**Step 1: Write Luxury Real Estate Copy**
Populate `mockResidences.js` with elite properties, using the `copywriting` skill principles (Clarity over cleverness, outcomes beat features).

### Task 4: Layout Components (Loading & Nav)

**Files:**
- Modify: `src/js/components/loading.js`
- Modify: `src/js/components/navigation.js`

**Step 1: Update Loading Screen**
Change text to "Unlocking Exclusivity..." with Terminal aesthetic, evolving into a minimal fade-out ripple.

**Step 2: Update Navigation Bar**
Make it a fixed slim bar (50px) at the top or floating. Use `cmd: Home`, `cmd: Residences`, etc. Link to 5 views.

### Task 5: The Landing Page (Hero to Chaos)

**Files:**
- Modify: `src/js/views/home.js`

**Step 1: Hero Scrollytelling**
Build "Elite Waterfront Living" with kinetic morphing on scroll.

**Step 2: Reveal Bento Grid**
At 25% scroll, trigger GSAP timeline to reveal asymmetric grids scaling from 0.8 to 1.3 with intricate overlaps and shadows.

### Task 6: Explore & Lifestyle Views

**Files:**
- Modify: `src/js/views/archive.js` -> Refactor to `residences.js`
- Create: `src/js/views/lifestyle.js`

**Step 1: Build Maximalist Beauty**
Implement the deep-scroll chaos grid for property previews.

### Task 7: Booking & Profile (Terminal & Drag)

**Files:**
- Create: `src/js/views/bookings.js`
- Modify: `src/js/views/create.js` -> Refactor to `profile.js`

**Step 1: Profile Grid Drag/Drop**
Implement `GSAP Draggable` for user's portfolio arrangement.
