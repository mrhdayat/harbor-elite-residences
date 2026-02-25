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

// Setup view switching logic
function switchView(viewId) {
  const views = document.querySelectorAll('.view');
  views.forEach(view => {
    if (view.id === `${viewId}-view`) {
      view.style.display = 'block';
      // Trigger entrance animations for the specific view if needed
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
