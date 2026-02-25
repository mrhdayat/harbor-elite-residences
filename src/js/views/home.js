import { gsap } from 'gsap';
import { store } from '../store.js';
import { animateHeroTitle, createMagneticEffect } from '../animations.js';

export function renderHome() {
  const container = document.getElementById('home-view');
  const memories = store.getAll().slice(0, 5); // Get latest 5 memories for hero grid

  // Build Home DOM
  let html = `
    <header class="hero-section">
      <h1 id="hero-title">ARCHIVE ZERO</h1>
      <p id="hero-subtitle">Memory is Code. Fragmented. Indexed. Recallable.</p>
    </header>
    
    <section class="bento-grid">
  `;

  memories.forEach((mem, idx) => {
    // Extreme asymmetry classes
    const spanClass = idx === 0 ? 'span-2x2' : (idx === 3 ? 'span-2x1' : 'span-1x1');
    html += `
      <article class="memory-card home-card ${spanClass}" data-id="${mem.id}">
        <div class="card-border"></div>
        <div class="card-content">
          ${mem.type === 'image' ? `<img src="${mem.imageUrl}" alt="Memory" loading="lazy">` : ''}
          <div class="card-text">
            <span class="meta-label">${mem.date} // ${mem.category}</span>
            <h3>${mem.title}</h3>
            ${mem.type === 'text' ? `<p>${mem.content.substring(0, 100)}...</p>` : ''}
          </div>
        </div>
      </article>
    `;
  });

  html += `</section>`;
  container.innerHTML = html;

  initHomeAnimations();
}

function initHomeAnimations() {
  // Hero Animation
  const title = document.getElementById('hero-title');
  animateHeroTitle(title);

  const subtitle = document.getElementById('hero-subtitle');
  gsap.fromTo(subtitle, {
    filter: 'blur(10px)',
    opacity: 0.5
  }, {
    filter: 'blur(0px)',
    opacity: 1,
    scrollTrigger: {
      trigger: subtitle,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true
    }
  });

  // Grid Card Staggered Reveal
  const cards = document.querySelectorAll('.home-card');
  gsap.fromTo(cards,
    { y: 50, opacity: 0, scale: 0.95 },
    {
      y: 0, opacity: 1, scale: 1,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.bento-grid',
        start: 'top 85%'
      }
    }
  );

  // Magnetic Hover & Border reveal
  cards.forEach(card => {
    const textContent = card.querySelector('.card-content');
    const border = card.querySelector('.card-border');

    // Magnetic pull
    createMagneticEffect(textContent, 10);

    // Border reveal animation timeline
    const borderTl = gsap.timeline({ paused: true });
    borderTl.to(border, {
      borderColor: 'var(--color-primary)',
      duration: 0.3
    });

    card.addEventListener('mouseenter', () => borderTl.play());
    card.addEventListener('mouseleave', () => borderTl.reverse());
  });
}
