import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store } from '../store.js';
import { splitTextSimple, initKineticTypography, parseEase } from '../animations.js';

gsap.registerPlugin(ScrollTrigger);

export function renderHome() {
  const container = document.getElementById('landing-view');

  let html = `
    <!-- Minimalist Origin -->
    <section class="hero-section">
      <h1 class="hero-title" id="hero-title">Elite Waterfront Living</h1>
      <p class="hero-subtitle">The purest expression of Harbor exclusivity. Scroll to unlock the portfolio.</p>
    </section>
    
    <!-- Maximalist Chaos Shift -->
    <section class="bento-grid" id="chaos-grid">
  `;

  // Render grid based on Harbor Elite store data
  const residences = store.getAll().slice(0, 5); // take latest 5 for hero grid
  residences.forEach((res, index) => {
    html += `
      <div class="elite-card" data-index="${index}">
        <div class="card-image-wrapper">
          <img src="${res.imageUrl}" alt="${res.title}" loading="lazy" />
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span class="mono-text">[${res.location}]</span>
            <span class="mono-text">${res.date}</span>
          </div>
          <h3 class="serif-heading card-title">${res.title}</h3>
          <p class="mono-text" style="opacity: 0.8; margin-top: 10px;">${res.price}</p>
        </div>
      </div>
    `;
  });

  html += `
    </section>
    
    <div style="height: 30vh;"></div> <!-- extra scroll space -->
  `;

  container.innerHTML = html;
  initLandingAnimations();
}

function initLandingAnimations() {
  // Hero Text Staggered Reveal
  const title = document.getElementById('hero-title');
  const chars = splitTextSimple(title, 'words'); // Split by word for cleaner kinetic typography

  gsap.fromTo(chars,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, stagger: 0.1, duration: 1.2, ease: parseEase, delay: 0.2 }
  );

  // Kinetic Typography Morph on scroll
  initKineticTypography(title, '.hero-section');

  // Extreme Asymmetry Grid Reveal (GSAP Scrubbed)
  const cards = document.querySelectorAll('.elite-card');

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#chaos-grid',
      start: 'top 80%',
      end: 'bottom center',
      scrub: 1 // Link animation progress to scroll depth
    }
  });

  // Start small and faded, evolve into overlapping chaotic bento grid
  tl.fromTo(cards,
    {
      scale: 0.8,
      opacity: 0,
      y: 100,
      rotation: () => -3 + Math.random() * 6 // slight random rotation
    },
    {
      scale: 1,
      opacity: 1,
      y: 0,
      rotation: 0,
      stagger: 0.1,
      duration: 1,
      ease: parseEase
    }
  );

  // Parallax overlay depth (simulate 3D shadow depth deeper scroll)
  tl.to(cards, {
    boxShadow: "0 25px 60px rgba(0,31,63,0.15)",
    duration: 0.5
  }, "-=0.5");
}
