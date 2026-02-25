import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store } from '../store.js';
import { splitTextSimple, initKineticTypography, initImageParallax, parseEase } from '../animations.js';

gsap.registerPlugin(ScrollTrigger);

export function renderHome() {
  const container = document.getElementById('landing-view');

  let html = `
    <!-- Minimalist Origin -->
    <section class="hero-section">
      <h1 class="hero-title" id="hero-title" style="transition: font-weight 1s ease-in-out;">Elite Waterfront Living</h1>
      <div class="hero-copy" style="max-width: 600px; margin-top: 2rem;">
        <p class="hero-subtitle" style="margin-bottom: 1rem; font-size: 1.25rem;">The purest expression of Harbor exclusivity. Scroll to unlock the portfolio.</p>
        <p class="mono-text" style="opacity: 0.6; line-height: 1.6; font-size: 0.85rem; letter-spacing: 1px;">
          Transcending conventional luxury, we curate spaces where architecture meets the horizon. 
          Discover a collection of masterfully engineered estates designed for those who demand the extraordinary.
        </p>
      </div>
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
          <h2 class="serif-heading card-title">${res.title}</h2>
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

  // Idle Animation: Kinetic Font Morph Every 5 Seconds
  setInterval(() => {
    // Pulse the font weight playfully using the variable font features
    gsap.to(chars, {
      fontVariationSettings: '"wght" 800',
      duration: 1.5,
      stagger: 0.1,
      ease: "power2.inOut",
      yoyo: true,
      repeat: 1
    });
  }, 5000);

  // Idle Highlighter (Stabilo) Effect for Subtitles
  const copyParagraphs = document.querySelectorAll('.hero-copy p');
  copyParagraphs.forEach((p, index) => {
    const words = splitTextSimple(p, 'words');

    // Create an endless looping timeline for each paragraph with an offset
    const hlTl = gsap.timeline({ repeat: -1, repeatDelay: 6 + (index * 2) });

    hlTl.to(words, {
      backgroundColor: 'rgba(245, 242, 238, 0.9)', // Soft beige highlight
      color: '#001F3F', // Navy text
      duration: 0.1,
      stagger: 0.05,
      ease: 'none'
    })
      .to(words, {
        backgroundColor: 'transparent',
        color: '', // Revert to original color
        duration: 0.3,
        stagger: 0.05,
        ease: 'power2.out'
      }, "+=1"); // Wait 1 second before sweeping the highlight off
  });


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

  // Apply internal image parallax mask to all cards
  initImageParallax('.elite-card img');
}
