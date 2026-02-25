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
import { renderArchive } from './js/views/archive.js';
import { renderCreate } from './js/views/create.js';
import { renderProfile } from './js/views/profile.js';

// Setup view switching logic
function switchView(viewId) {
  const views = document.querySelectorAll('.view');
  views.forEach(view => {
    if (view.id === `${viewId}-view`) {
      view.style.display = 'block';
      // Lazy render / re-init animations if needed
      if (viewId === 'home' && !view.innerHTML.trim()) renderHome();
      if (viewId === 'archive' && !view.innerHTML.trim()) renderArchive();
      if (viewId === 'create' && !view.innerHTML.trim()) renderCreate();
      if (viewId === 'profile' && !view.innerHTML.trim()) renderProfile();

      // Refresh ScrollTrigger to ensure correct calculations on layout change
      setTimeout(() => ScrollTrigger.refresh(), 100);
    } else {
      view.style.display = 'none';
    }
  });
}

// Start sequence
window.addEventListener('load', () => {
  runLoadingSequence(() => {
    initNavigation(switchView);
    switchView('home');
  });
});
