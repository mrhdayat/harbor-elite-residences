// Entry point
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Integrate GSAP with Lenis
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

import { runLoadingSequence } from './js/components/loading.js';
import { initNavigation } from './js/components/navigation.js';

import { renderHome } from './js/views/home.js';
import { renderResidences } from './js/views/residences.js';
import { renderLifestyle } from './js/views/lifestyle.js';
import { renderBookings } from './js/views/bookings.js';
import { renderProfile } from './js/views/profile.js';
import { initCustomCursor, updateCursorTargets } from './js/components/cursor.js';
import { initFluidBackground } from './js/components/fluidBackground.js';

// Setup view switching logic
function switchView(viewId) {
  const views = document.querySelectorAll('.view');
  views.forEach(view => {
    if (view.id === `${viewId}-view`) {
      view.style.display = 'block';
      // Lazy render / re-init animations if needed
      if (viewId === 'landing' && view.children.length === 0) renderHome();
      if (viewId === 'residences' && view.children.length === 0) renderResidences();
      if (viewId === 'lifestyle' && view.children.length === 0) renderLifestyle();
      if (viewId === 'bookings' && view.children.length === 0) renderBookings();
      if (viewId === 'profile' && view.children.length === 0) renderProfile();

      // Ensure the custom cursor detects the newly rendered DOM elements
      updateCursorTargets();

      // Bind text scramble to any headers or generic h1/h2 dynamically if needed
      // (The nav items are bound once below)

      // Reset scroll position to top when transitioning views, delayed slightly to prevent pin lockups
      requestAnimationFrame(() => {
        window.scrollTo(0, 0);
        // Refresh ScrollTrigger to ensure correct calculations on layout change
        setTimeout(() => ScrollTrigger.refresh(), 50);
      });
    } else {
      view.style.display = 'none';
    }
  });
}

import { initImageHoverDistortion } from './js/animations.js';

// Start sequence
window.addEventListener('load', () => {
  // Initialize Custom Magnetic Cursor
  initCustomCursor();

  // Initialize heavy WebGL scene asynchronously 
  setTimeout(() => initFluidBackground(), 100);

  // Mount the UI immediately so the browser can calculate LCP and download images
  // while the visual loading screen covers it
  initNavigation(switchView);
  switchView('landing');

  // Run the visual overlay sequence
  runLoadingSequence();
});
