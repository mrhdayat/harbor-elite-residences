import { gsap } from 'gsap';
import { triggerPageTransition, applySkeuomorphicRipple, initTerminalTyping } from '../animations.js';

export function initNavigation(switchViewCallback) {
  const floatingNav = document.getElementById('floating-nav');
  const navItems = floatingNav.querySelectorAll('.nav-item');

  // Terminal reveal for nav items on load
  gsap.to(floatingNav, { opacity: 1, pointerEvents: 'auto', duration: 1, delay: 0.5 });

  // Typewriter effect on the nav labels
  const navTexts = Array.from(navItems).map(item => item.innerText);
  navItems.forEach((item, i) => {
    item.innerText = '';
    setTimeout(() => {
      initTerminalTyping(item, [navTexts[i]], false);
    }, 500 + (100 * i)); // Staggered typing
  });

  // Scroll event for dynamic glassmorphic resize
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      floatingNav.classList.add('scrolled');
    } else {
      floatingNav.classList.remove('scrolled');
    }
  });

  // Skeuomorphic tactile interactions on nav links
  navItems.forEach(item => {
    applySkeuomorphicRipple(item);

    item.addEventListener('click', (e) => {
      e.preventDefault();

      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      const targetView = item.getAttribute('href').substring(1);

      // Collapse nav slightly during transition
      gsap.to(floatingNav, { scaleX: 0.8, filter: 'blur(2px)', duration: 0.3, ease: 'power2.in' });

      triggerPageTransition(() => {
        if (switchViewCallback) {
          switchViewCallback(targetView);
        }

        // Restore nav
        gsap.to(floatingNav, { scaleX: 1, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out', delay: 0.2 });
      });
    });
  });
}
