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
    element.innerText = '';
    let charIndex = 0;

    const interval = setInterval(() => {
      element.innerText += text[charIndex];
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
 * Page Transition Controller
 */
export function triggerPageTransition(callback) {
  const overlay = document.getElementById('page-overlay');

  // Wipe in
  gsap.to(overlay, {
    scaleY: 1,
    transformOrigin: "bottom",
    duration: 0.6,
    ease: "power3.inOut",
    onComplete: () => {
      if (callback) callback();

      // Wipe out
      gsap.to(overlay, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.6,
        ease: "power3.inOut",
        delay: 0.1
      });
    }
  });
}
