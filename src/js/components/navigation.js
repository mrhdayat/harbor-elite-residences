import { gsap } from 'gsap';
import { triggerPageTransition } from '../animations.js';

export function initNavigation(switchViewCallback) {
  const navItems = document.querySelectorAll('.nav-item');
  const indicator = document.querySelector('.nav-indicator');
  const floatingNav = document.getElementById('floating-nav');

  if (!navItems.length) return;

  function updateIndicator(target) {
    const rect = target.getBoundingClientRect();
    const navRect = floatingNav.getBoundingClientRect();

    gsap.to(indicator, {
      x: rect.left - navRect.left,
      width: rect.width,
      duration: 0.4,
      ease: 'power2.out'
    });
  }

  // Initialize indicator position
  let activeItem = document.querySelector('.nav-item.active') || navItems[0];
  setTimeout(() => updateIndicator(activeItem), 100);

  navItems.forEach(item => {
    // Hover animation
    item.addEventListener('mouseenter', () => {
      gsap.to(item, {
        backgroundColor: 'rgba(0, 255, 157, 0.1)',
        fontSize: '16px',
        duration: 0.2
      });
      // Magnetic text pull simulation
      gsap.to(item, { y: -2, duration: 0.2 });
    });

    item.addEventListener('mouseleave', () => {
      // Revert hover styling
      gsap.to(item, {
        backgroundColor: 'transparent',
        fontSize: '14px',
        duration: 0.2
      });
      gsap.to(item, { y: 0, duration: 0.2 });
    });

    // Click navigation
    item.addEventListener('click', (e) => {
      e.preventDefault();

      if (item.classList.contains('active')) return;

      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      activeItem = item;
      updateIndicator(item);

      // Transition animation
      const targetView = item.getAttribute('href').replace('#', '');

      gsap.to(floatingNav, {
        scaleX: 0,
        duration: 0.3,
        ease: 'power2.in'
      });

      triggerPageTransition(() => {
        // Swap views
        if (switchViewCallback) {
          switchViewCallback(targetView);
        }

        // Restore floating nav
        gsap.to(floatingNav, {
          scaleX: 1,
          duration: 0.4,
          ease: 'power2.out',
          delay: 0.2
        });
      });
    });
  });
}
