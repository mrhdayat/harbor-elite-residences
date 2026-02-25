import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { store } from '../store.js';

gsap.registerPlugin(ScrollTrigger);

export function renderProfile() {
  const container = document.getElementById('profile-view');
  const memories = store.getAll();

  let html = `
    <header class="profile-header">
      <h2 class="serif-heading">USER_STATISTICS</h2>
      <p>System analysis of stored data.</p>
    </header>
    
    <section class="stats-grid">
      <div class="stat-card">
        <h3 class="stat-number" data-target="${memories.length}">0</h3>
        <p class="stat-label">TOTAL_FRAGMENTS</p>
      </div>
      <div class="stat-card">
        <h3 class="stat-number" data-target="${store.categories.length}">0</h3>
        <p class="stat-label">DATA_CATEGORIES</p>
      </div>
      <div class="stat-card">
        <h3 class="stat-number" data-target="${new Date().getFullYear()}">0</h3>
        <p class="stat-label">CURRENT_CYCLE</p>
      </div>
    </section>
    
    <div class="activity-timeline-wrapper">
      <h3 class="serif-heading" style="margin-bottom:2rem;">ACTIVITY_LOG</h3>
      <div class="horizontal-timeline" id="horizontal-timeline">
  `;

  // Render horizontal timeline items
  memories.slice(0, 10).forEach(mem => {
    html += `
      <div class="h-timeline-item" data-id="${mem.id}">
        <div class="h-node"></div>
        <div class="h-date">${mem.date}</div>
        <div class="h-title">${mem.title}</div>
      </div>
    `;
  });

  html += `
      </div>
    </div>
    
    <!-- Modal -->
    <div id="activity-modal" class="modal-overlay" style="display:none;">
      <div class="modal-content">
        <button id="close-modal" class="close-btn">[X] CLOSE</button>
        <div id="modal-body"></div>
      </div>
    </div>
  `;

  container.innerHTML = html;
  initProfileAnimations();
}

function initProfileAnimations() {
  // Counting numbers animation
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    const proxy = { val: 0 };

    gsap.to(proxy, {
      val: target,
      duration: 1.5,
      ease: 'power1.out',
      onUpdate: () => {
        el.innerText = Math.floor(proxy.val);
      },
      scrollTrigger: {
        trigger: '.stats-grid',
        start: 'top 80%',
      }
    });
  });

  // Horizontal scroll timeline setup
  const wrapper = document.querySelector('.activity-timeline-wrapper');
  const horizontalTimeline = document.getElementById('horizontal-timeline');

  // Depending on implementation, we could pin the wrapper and scroll the timeline horizontally.
  // For MVP:
  gsap.to(horizontalTimeline, {
    x: () => -(horizontalTimeline.scrollWidth - document.documentElement.clientWidth + 100),
    ease: "none",
    scrollTrigger: {
      trigger: wrapper,
      pin: true,
      scrub: 1,
      end: () => "+=" + horizontalTimeline.scrollWidth
    }
  });

  // Modal interactions
  const items = document.querySelectorAll('.h-timeline-item');
  const modal = document.getElementById('activity-modal');
  const modalBody = document.getElementById('modal-body');
  const closeBtn = document.getElementById('close-modal');

  const tlModal = gsap.timeline({ paused: true });
  tlModal.fromTo(modal, { display: 'none', opacity: 0 }, { display: 'flex', opacity: 1, duration: 0.3 })
    .fromTo('.modal-content', { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out' });

  items.forEach((item, idx) => {
    item.addEventListener('click', () => {
      const mem = store.getAll().find(m => m.id === item.dataset.id);
      if (mem) {
        modalBody.innerHTML = `
          <h3>${mem.title}</h3>
          <span class="meta-label">${mem.date} // ${mem.category}</span>
          <p>${mem.content || 'No text content available.'}</p>
        `;
        tlModal.play();
      }
    });

    // Scale node when it reaches center (simulated via scrolltrigger)
    const node = item.querySelector('.h-node');
    gsap.to(node, {
      scale: 1.5,
      boxShadow: '0 0 10px var(--color-primary)',
      scrollTrigger: {
        trigger: item,
        containerAnimation: ScrollTrigger.getAll()[ScrollTrigger.getAll().length - 1], // binds to the horizontal scroll trigger above
        start: "left center",
        end: "right center",
        toggleActions: "play reverse play reverse",
      }
    });
  });

  closeBtn.addEventListener('click', () => tlModal.reverse());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) tlModal.reverse();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') tlModal.reverse();
  });
}
