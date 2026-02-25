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
    <header style="margin-bottom: 5vh; text-align:right;">
      <h2 class="serif-heading" style="font-size: 4rem;">Amenities<br>& Routine</h2>
      <p class="mono-text">Scroll down to explore sideways.</p>
    </header>
    
    <div class="horizontal-scroll-wrapper" id="hz-wrapper">
      <div class="horizontal-scroll-container" id="hz-container">
  `;

  amenities.forEach((am, i) => {
    html += `
        <div class="horizontal-item">
          <div style="font-size:12rem; color:var(--color-primary); opacity:0.05; position:absolute; top:-80px; left:-40px; font-family:var(--font-mono); font-weight:bold; z-index:0; pointer-events:none;">0${i + 1}</div>
          <div class="elite-card" style="z-index: 1;">
            <div class="card-image-wrapper" style="opacity:0.9; filter:grayscale(10%);">
              <img src="${am.img}" alt="${am.title}" loading="lazy"/>
            </div>
            <div class="card-content" style="background: linear-gradient(to top, rgba(0,31,63,0.95), transparent);">
              <h3 class="serif-heading card-title" style="font-size: 2.5rem;">${am.title}</h3>
              <p class="mono-text" style="font-size: 1rem;">${am.desc}</p>
            </div>
          </div>
        </div>
    `;
  });

  html += `
      </div>
    </div>
    
    <div style="height:30vh; display:flex; align-items:center; justify-content:center;">
       <p class="mono-text">/ END_AMENITIES_TOUR /</p>
    </div>
  `;

  container.innerHTML = html;

  initHorizontalScroll();
}

let hzScrollTrigger = null;
let resizeObserver = null;

function initHorizontalScroll() {
  const hzWrapper = document.getElementById('hz-wrapper');
  const hzContainer = document.getElementById('hz-container');

  if (!hzWrapper || !hzContainer) return;

  // Cleanup potential previous instance
  if (hzScrollTrigger) {
    hzScrollTrigger.kill();
  }
  if (resizeObserver) {
    resizeObserver.disconnect();
  }

  // Define the creation logic
  const createScrollTrigger = () => {
    if (hzScrollTrigger) hzScrollTrigger.kill();

    // Calculate the total width to move
    const totalMovement = hzContainer.scrollWidth - hzWrapper.offsetWidth;

    // Only apply horizontal scroll if contents actually exceed the viewport
    if (totalMovement > 0) {
      gsap.to(hzContainer, {
        x: -totalMovement,
        ease: "none",
        scrollTrigger: {
          trigger: hzWrapper,
          pin: true,           // Lock the screen in place vertically
          start: "center center",
          end: () => "+=" + totalMovement, // Scroll distance equals horizontal distance
          scrub: 1,            // Smooth momentum linking scroll to movement
          onRefresh: self => {
            hzScrollTrigger = self;
          }
        }
      });
      ScrollTrigger.refresh();
    }
  };

  // Observe the container so that when images load or the view transitions
  // and the CSS width is fully applied, we calculate the correct width.
  resizeObserver = new ResizeObserver((entries) => {
    // Debounce wrapper
    requestAnimationFrame(() => {
      createScrollTrigger();
    });
  });

  resizeObserver.observe(hzContainer);
}
