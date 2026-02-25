import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store } from '../store.js';
import { applySkeuomorphicRipple, parseEase, initImageParallax } from '../animations.js';

gsap.registerPlugin(ScrollTrigger);

export function renderResidences() {
  const container = document.getElementById('residences-view');
  const residences = store.getAll();

  let html = `
    <header class="residences-header" style="margin-bottom: 5vh; position: relative; z-index: 2;">
      <h2 class="serif-heading" style="font-size: 5rem; line-height:1;">Curated<br>Portfolios</h2>
      <p class="mono-text" style="opacity:0.7; max-width: 400px; margin-top: 1rem;">Scroll to shatter the grid. Dive into the exclusivity.</p>
    </header>
    
    <div class="chaos-container" id="residences-chaos-grid" style="position: relative; min-height: 200vh;">
  `;

  // Create extremely overlapping absolute positioned cards
  residences.forEach((res, i) => {
    // Generate chaotic base styling (handled better via JS later, but starting point here for MVP)
    const zIndex = i + 10;
    const width = 40 + Math.random() * 40; // 40vw to 80vw width
    const left = Math.random() * 20; // 0 to 20vw offset
    const top = i * 40; // Spaced down vertically 

    html += `
      <div class="elite-card residence-chaos-card" 
           style="position: absolute; width: ${width}vw; left: ${left}vw; top: ${top}vh; z-index: ${zIndex}; min-height: 50vh;">
        <div class="card-image-wrapper" style="opacity:0.9; filter: grayscale(0%);">
          <img src="${res.imageUrl}" alt="${res.title}" loading="lazy"/>
        </div>
        <div class="card-content" style="background: linear-gradient(to top, rgba(0,31,63,1) 10%, transparent);">
          <div class="card-meta">
            <span class="mono-text">[${res.location}]</span>
            <span class="mono-text">${res.date}</span>
          </div>
          <h3 class="serif-heading card-title" style="font-size:3rem;">${res.title}</h3>
          <p style="max-width:80%; margin-top:10px;">${res.content}</p>
          <button class="booking-btn" style="margin-top:20px; background: transparent; border: 1px solid var(--color-accent); color: var(--color-accent); padding: 10px 20px; cursor: pointer; font-family:var(--font-mono);">
             REQUEST_VIEWING
          </button>
        </div>
      </div>
    `;
  });

  html += `
    </div>
  `;

  container.innerHTML = html;
  initChaosAnimations();
}

function initChaosAnimations() {
  const cards = document.querySelectorAll('.residence-chaos-card');
  const buttons = document.querySelectorAll('.booking-btn');

  // Interactive buttons
  buttons.forEach(btn => applySkeuomorphicRipple(btn));

  // The core GSAP Scrub Interaction: "Shatter/Rearrange"
  cards.forEach((card, i) => {
    // Determine random movement
    const moveX = (Math.random() - 0.5) * 400; // random shift left or right
    const rot = (Math.random() - 0.5) * 15; // aggressive rotation for chaos
    const scaleAmt = 1 + (Math.random() * 0.3); // scale up

    gsap.to(card, {
      x: moveX,
      rotation: rot,
      scale: scaleAmt,
      ease: "none",
      scrollTrigger: {
        trigger: '#residences-chaos-grid',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1, // Fluid follow user scroll
      }
    });

    // Deeper scrub = deeper shadows (Parallax depth sim)
    gsap.to(card, {
      boxShadow: "0 40px 100px rgba(0,31,63,0.4)",
      ease: "none",
      scrollTrigger: {
        trigger: card,
        start: 'top center',
        end: 'bottom top',
        scrub: true
      }
    });

  });

  // Apply the internal image bounding box parallax
  initImageParallax('.residence-chaos-card img');
}
