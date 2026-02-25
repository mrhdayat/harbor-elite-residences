import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function renderLifestyle() {
  const container = document.getElementById('lifestyle-view');

  const amenities = [
    { title: 'SUBMERGED_SPA', desc: 'Acoustic isolation chambers bathed in bioluminescence.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2670&auto=format&fit=crop' },
    { title: 'HELI_LOUNGE', desc: 'Arrival without friction. Kinetic wind dampeners installed.', img: 'https://images.unsplash.com/photo-1600607687327-0cf02d26f74a?q=80&w=2670&auto=format&fit=crop' },
    { title: 'PRIVATE_MARINA', desc: 'Deep-water slips directly beneath the foundations.', img: 'https://images.unsplash.com/photo-1600607688066-cdabcc0b2d69?q=80&w=2670&auto=format&fit=crop' },
    { title: 'VAULT_GALLERY', desc: 'Climate-controlled exhibition space for your art portfolio.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop' }
  ];

  let html = `
    <header style="margin-bottom: 10vh; text-align:right;">
      <h2 class="serif-heading" style="font-size: 4rem;">Amenities<br>& Routine</h2>
    </header>
    
    <div class="lifestyle-layout" style="display:flex; flex-direction:column; gap:5vh;">
  `;

  amenities.forEach((am, i) => {
    // Parity for z-index layering overlaps
    const alignment = i % 2 === 0 ? 'flex-start' : 'flex-end';
    html += `
      <div class="amenity-block" style="align-self: ${alignment}; width: 60%; position:relative;">
        <div style="font-size:8rem; color:var(--color-primary); opacity:0.1; position:absolute; top:-40px; left:-20px; font-family:var(--font-mono); font-weight:bold; z-index:0;">0${i + 1}</div>
        <div class="elite-card" style="z-index: 1;">
          <div class="card-image-wrapper" style="opacity:0.8; filter:grayscale(30%);">
            <img src="${am.img}" alt="${am.title}" loading="lazy"/>
          </div>
          <div class="card-content">
            <h3 class="serif-heading card-title">${am.title}</h3>
            <p class="mono-text">${am.desc}</p>
          </div>
        </div>
      </div>
    `;
  });

  html += `</div> <div style="height:20vh;"></div>`;

  container.innerHTML = html;

  // Parallax the blocks
  const blocks = document.querySelectorAll('.amenity-block');
  blocks.forEach((block, i) => {
    gsap.fromTo(block,
      { y: 150 },
      {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: block,
          start: 'top bottom',
          end: 'bottom top',
          scrub: Math.random() + 0.5 // varied scrub speeds for messy parallax 
        }
      }
    );
  });
}
