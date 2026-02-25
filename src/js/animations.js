import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { tactileInteraction } from './utils/multisensory.js';

gsap.registerPlugin(ScrollTrigger);

// Custom Easing Setup for Luxury Flow (matches CSS ease-luxury)
export const parseEase = "0.42, 0, 0.58, 1";

/**
 * Splitting text manually to animate individual characters or words
 * Fallback for GSAP SplitText (since SplitText is a premium plugin)
 */
export function splitTextSimple(element, type = 'chars') {
  const text = element.innerText;
  element.innerHTML = '';

  let splitArr;
  if (type === 'chars') {
    splitArr = text.split('');
  } else {
    splitArr = text.split(' ');
  }

  splitArr.forEach(item => {
    const span = document.createElement('span');
    span.style.display = 'inline-block';

    if (item === ' ') {
      span.innerHTML = '&nbsp;';
    } else {
      span.innerText = item;
    }

    // Allow spacing after words
    if (type === 'words') {
      span.innerHTML += '&nbsp;';
    }

    element.appendChild(span);
  });

  return element.querySelectorAll('span');
}

/**
 * Kinetic Typography morphing on scroll
 * Requires Variable Fonts attached to the element
 */
export function initKineticTypography(element, scrollTriggerContainer) {
  // Example: Morphing font slant or weight
  gsap.to(element, {
    fontVariationSettings: '"wght" 800',
    ease: "none",
    scrollTrigger: {
      trigger: scrollTriggerContainer,
      start: 'top center',
      end: 'bottom center',
      scrub: 1
    }
  });
}

/**
 * Awwwards Style Internal Image Parallax
 * Image moves vertically within its mask while scrolling.
 * Assumes the image wrapper has `overflow: hidden`.
 */
export function initImageParallax(imageSelectors) {
  const images = document.querySelectorAll(imageSelectors);

  images.forEach(img => {
    // Zoom in the image slightly so it has room to move without showing edges
    gsap.set(img, { scale: 1.15 });

    gsap.to(img, {
      yPercent: 15, // Move down 15% of its own height
      ease: "none",
      scrollTrigger: {
        trigger: img.parentElement,
        start: "top bottom", // Starts when top of image hits bottom of viewport
        end: "bottom top",   // Ends when bottom of image hits top of viewport
        scrub: true
      }
    });
  });
}

/**
 * Velvet Skeuomorphic Ripple Effect on Click
 */
export function applySkeuomorphicRipple(element) {
  element.addEventListener('mousedown', () => {
    tactileInteraction();
    gsap.to(element, { scale: 0.95, boxShadow: "0 2px 5px rgba(0,31,63,0.2)", duration: 0.2, ease: "power2.in" });
  });

  element.addEventListener('mouseup', () => {
    gsap.to(element, { scale: 1, boxShadow: "0 10px 30px rgba(0,31,63,0.05)", duration: 0.4, ease: "back.out(2)" });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(element, { scale: 1, boxShadow: "0 10px 30px rgba(0,31,63,0.05)", duration: 0.4, ease: "power2.out" });
  });
}

/**
 * Terminal Effect Typing Sequence (Monospace headers/filters)
 * Vanilla JS fallback for missing GSAP TextPlugin
 */
export function initTerminalTyping(selectorOrElement, texts, loop = false) {
  const element = typeof selectorOrElement === 'string'
    ? document.querySelector(selectorOrElement)
    : selectorOrElement;
  if (!element) return;

  let textIndex = 0;

  function typeText(text, callback) {
    element.innerHTML = '';
    let charIndex = 0;

    const interval = setInterval(() => {
      const char = text[charIndex];
      element.innerHTML += char === ' ' ? '&nbsp;' : char;
      charIndex++;
      if (charIndex >= text.length) {
        clearInterval(interval);
        setTimeout(callback, 1500); // Pause after typing
      }
    }, 50);
  }

  function next() {
    if (textIndex >= texts.length) {
      if (loop) {
        textIndex = 0;
      } else {
        return;
      }
    }

    typeText(texts[textIndex], () => {
      textIndex++;
      next();
    });
  }

  next();
}

/**
 * Page Transition Controller - Full Viewport Liquid Distortion
 */
export function triggerPageTransition(callback) {
  const app = document.getElementById('app');
  const displacement = document.getElementById('liquid-displacement');

  // Distort and fade out
  gsap.to(displacement, {
    attr: { scale: 150 },
    duration: 0.6,
    ease: "power2.in"
  });

  gsap.to(app, {
    opacity: 0,
    filter: 'url(#liquid-filter)',
    duration: 0.6,
    ease: "power2.inOut",
    onComplete: () => {
      if (callback) callback();

      // Undistort and fade in
      gsap.to(app, {
        opacity: 1,
        duration: 0.8,
        ease: "power3.out"
      });

      gsap.to(displacement, {
        attr: { scale: 0 },
        duration: 0.8,
        ease: "power3.out",
        onComplete: () => {
          gsap.set(app, { clearProps: 'filter' });
        }
      });
    }
  });
}

/**
 * WebGL-like Image Hover Distortion (SVG Filter)
 */
export function initImageHoverDistortion(imageSelectors) {
  const images = document.querySelectorAll(imageSelectors);
  const displacement = document.getElementById('image-displacement');

  images.forEach(img => {
    img.addEventListener('mouseenter', () => {
      gsap.set(img, { filter: 'url(#image-liquid)' });
      // Ramp up the distortion
      gsap.to(displacement, { attr: { scale: 30 }, duration: 0.8, ease: "power2.out" });
    });

    img.addEventListener('mouseleave', () => {
      // Ramp down the distortion
      gsap.to(displacement, {
        attr: { scale: 0 },
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => {
          gsap.set(img, { clearProps: 'filter' });
        }
      });
    });
  });
}
