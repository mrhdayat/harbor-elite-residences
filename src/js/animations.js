import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// Assuming user will add SplitText if available. For MVP, we'll simulate SplitText or use standard GSAP if not available.
// In reality, SplitText is a Club GSAP plugin. We will write a basic text splitter fallback for development.

gsap.registerPlugin(ScrollTrigger);

// Basic text splitter for MVP (Fallback for GSAP SplitText)
export function splitTextSimple(element, type = 'chars') {
  const text = element.innerText;
  element.innerHTML = '';
  const tokens = type === 'words' ? text.split(' ') : text.split('');

  const els = tokens.map(token => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';
    // preserve space if wrapping chars
    span.innerHTML = token === ' ' ? '&nbsp;' : token;
    element.appendChild(span);
    // add space back for words
    if (type === 'words' && token !== tokens[tokens.length - 1]) {
      element.appendChild(document.createTextNode(' '));
    }
    return span;
  });
  return els;
}

// 1. Text Decode Scramble Effect (Metadata & labels)
export function animateDecodeScramble(element) {
  const originalChars = element.innerText.split('');
  const chars = splitTextSimple(element, 'chars');
  const charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';

  gsap.fromTo(chars, {
    opacity: 0,
  }, {
    opacity: 1,
    duration: 0.1,
    stagger: 0.05,
    onUpdate() {
      // Very basic scramble simulation during the tween
      chars.forEach((charEl, i) => {
        if (Math.random() > this.progress()) {
          charEl.innerText = charset[Math.floor(Math.random() * charset.length)];
        } else {
          charEl.innerText = originalChars[i] === ' ' ? '\u00A0' : originalChars[i];
        }
      });
    }
  });
}

// 2. Memory Thread Reveal (GSAP Scroll Scrub Centered)
export function initTimelineLineScrub(lineElement) {
  // Assume lineElement is an SVG path
  const length = lineElement.getTotalLength();
  gsap.set(lineElement, { strokeDasharray: length, strokeDashoffset: length });

  ScrollTrigger.create({
    trigger: '#archive-view',
    start: 'top center',
    end: 'bottom bottom',
    scrub: true,
    animation: gsap.to(lineElement, { strokeDashoffset: 0, ease: 'none' })
  });
}

// 3. Magnetic Hover Effect (GSAP quickTo)
export function createMagneticEffect(element, strength = 15) {
  const xTo = gsap.quickTo(element, "x", { duration: 0.4, ease: "elastic.out(1, 0.3)" });
  const yTo = gsap.quickTo(element, "y", { duration: 0.4, ease: "elastic.out(1, 0.3)" });

  element.addEventListener("mousemove", (e) => {
    const rect = element.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    const xPos = ((relX / rect.width) - 0.5) * strength;
    const yPos = ((relY / rect.height) - 0.5) * strength;

    xTo(xPos);
    yTo(yPos);
  });

  element.addEventListener("mouseleave", () => {
    xTo(0);
    yTo(0);
  });
}

// 4. Staggered Blur Reveal (Headings)
export function animateHeroTitle(element) {
  const chars = splitTextSimple(element, 'chars');
  gsap.fromTo(chars,
    { y: 100, opacity: 0, rotationX: -30 },
    { y: 0, opacity: 1, rotationX: 0, stagger: 0.05, duration: 1, ease: 'power3.out' }
  );
}

// Page Transition Overlay
export function triggerPageTransition(callback) {
  const overlay = document.getElementById('page-overlay');

  const tl = gsap.timeline({
    onComplete: callback
  });

  tl.fromTo(overlay,
    { top: '100%' },
    { top: 0, duration: 0.6, ease: 'power2.inOut' }
  )
    .to(overlay, { top: '-100%', duration: 0.4, ease: 'power2.inOut', delay: 0.2 });
}
