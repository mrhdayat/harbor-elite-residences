import { gsap } from 'gsap';

export function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  // Utilize GSAP's quickTo for high-performance mouse tracking bypassing CSS transitions
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

  let isHoveringLink = false;
  let activeLink = null;

  window.addEventListener("mousemove", (e) => {
    if (isHoveringLink && activeLink) {
      // Magnetic effect calculation
      const linkRect = activeLink.getBoundingClientRect();
      const linkCenterX = linkRect.left + linkRect.width / 2;
      const linkCenterY = linkRect.top + linkRect.height / 2;

      // Magnetic pull strength (0 to 1)
      const pull = 0.3;

      const magnetX = linkCenterX + (e.clientX - linkCenterX) * pull;
      const magnetY = linkCenterY + (e.clientY - linkCenterY) * pull;

      xTo(magnetX);
      yTo(magnetY);

      // Pull the actual link DOM slightly too for physics feel
      gsap.to(activeLink, {
        x: (e.clientX - linkCenterX) * 0.15,
        y: (e.clientY - linkCenterY) * 0.15,
        duration: 0.3,
        ease: 'power2.out'
      });

    } else {
      // Normal free movement
      xTo(e.clientX);
      yTo(e.clientY);
    }
  });

  // Initial setup for static elements
  updateCursorTargets();
}

let boundElements = new Set(); // Keep track of elements to prevent double-binding

export function updateCursorTargets() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;

  // Text Selection / Reading Mode detection
  const texts = document.querySelectorAll('h1, h2, h3, p, span');
  texts.forEach(el => {
    if (boundElements.has(el)) return;
    boundElements.add(el);

    el.addEventListener('mouseenter', () => {
      // Only expand if we aren't currently snapping to a link
      if (!cursor.classList.contains('is-snapping')) {
        gsap.to(cursor, { width: 60, height: 60, backgroundColor: '#ffffff', duration: 0.3, ease: 'power2.out' });
      }
    });

    el.addEventListener('mouseleave', () => {
      if (!cursor.classList.contains('is-snapping')) {
        gsap.to(cursor, { width: 20, height: 20, backgroundColor: 'var(--color-bg)', duration: 0.3, ease: 'power2.out' });
      }
    });
  });

  // Interactive Elements (Links/Buttons/Cards) Detection
  const interactives = document.querySelectorAll('a, button, .elite-card');
  interactives.forEach(el => {
    if (boundElements.has(el)) return;
    boundElements.add(el);

    el.addEventListener('mouseenter', () => {
      cursor.classList.add('is-snapping');
      gsap.to(cursor, { width: 10, height: 10, backgroundColor: '#ffffff', duration: 0.2, ease: 'power2.out' });
    });

    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-snapping');
      gsap.to(cursor, { width: 20, height: 20, backgroundColor: 'var(--color-bg)', duration: 0.3, ease: 'power2.out' });
    });
  });
}
