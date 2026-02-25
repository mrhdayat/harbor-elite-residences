import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';
import { store } from '../store.js';
import { initTimelineLineScrub } from '../animations.js';

gsap.registerPlugin(Flip);

export function renderArchive() {
  const container = document.getElementById('archive-view');
  const memories = store.getAll();
  const categories = store.categories;

  // Build Archive DOM
  let html = `
    <header class="archive-header">
      <h2 class="serif-heading">THE ARCHIVE</h2>
      <div class="filters">
        <button class="filter-btn active" data-filter="all">ALL</button>
        ${categories.map(cat => `<button class="filter-btn" data-filter="${cat}">${cat.toUpperCase()}</button>`).join('')}
      </div>
      <div class="search-container">
        <input type="text" id="memory-search" placeholder="SEARCH MEMORIES..." />
        <div class="search-border"></div>
      </div>
    </header>
    
    <div class="timeline-container">
      <svg class="timeline-line" viewBox="0 0 2 1000" preserveAspectRatio="none">
        <path d="M1 0 L1 1000" stroke="var(--color-primary)" stroke-width="2" fill="none" class="timeline-path" />
      </svg>
      <div class="memory-grid" id="memory-grid">
        <!-- Rendered dynamically -->
      </div>
    </div>
  `;

  container.innerHTML = html;

  renderGrid(memories);
  initArchiveInteractions();
}

function renderGrid(memories) {
  const grid = document.getElementById('memory-grid');
  let html = '';

  memories.forEach(mem => {
    html += `
      <div class="timeline-item" data-category="${mem.category}" data-id="${mem.id}">
        <div class="timeline-node"></div>
        <article class="memory-card archive-card">
          <div class="card-border"></div>
          <div class="card-content">
            <span class="meta-label">${mem.date} // ${mem.category}</span>
            <h3>${mem.title}</h3>
            ${mem.type === 'text' ? `<p>${mem.content}</p>` : ''}
            ${mem.type === 'image' ? `<img src="${mem.imageUrl}" alt="Memory" loading="lazy">` : ''}
          </div>
        </article>
      </div>
    `;
  });

  grid.innerHTML = html;
  initArchiveAnimations(); // Re-init scroll triggers for nodes when grid updates
}

function initArchiveAnimations() {
  const nodes = document.querySelectorAll('.timeline-node');
  const cards = document.querySelectorAll('.archive-card');

  // Clean up old ScrollTriggers if re-rendering
  ScrollTrigger.getAll().forEach(st => {
    if (st.vars.trigger && st.vars.trigger.classList && st.vars.trigger.classList.contains('timeline-item')) {
      st.kill();
    }
  });

  nodes.forEach((node, idx) => {
    const card = cards[idx];
    const triggerItem = node.closest('.timeline-item');

    // Node elastic pop
    gsap.fromTo(node, { scale: 0.5 }, {
      scale: 1,
      ease: 'elastic.out(1, 0.3)',
      scrollTrigger: {
        trigger: triggerItem,
        start: 'top 60%',
        toggleActions: 'play reverse play reverse'
      }
    });

    // Card clip-path slide
    gsap.fromTo(card, {
      clipPath: 'inset(0 100% 0 0)',
      x: -20
    }, {
      clipPath: 'inset(0 0% 0 0)',
      x: 0,
      scrollTrigger: {
        trigger: triggerItem,
        start: 'top 80%',
        end: 'top 40%',
        scrub: true
      }
    });
  });

  // Timeline scrub
  const path = document.querySelector('.timeline-path');
  if (path) initTimelineLineScrub(path);
}

function initArchiveInteractions() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('memory-search');
  const searchBorder = document.querySelector('.search-border');

  // Search focus animation
  searchInput.addEventListener('focus', () => {
    gsap.to(searchBorder, { width: '100%', duration: 0.4, ease: 'power2.out' });
  });
  searchInput.addEventListener('blur', () => {
    gsap.to(searchBorder, { width: '0%', duration: 0.4, ease: 'power2.in' });
  });

  // Filtering with Flip
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      const items = document.querySelectorAll('.timeline-item');

      // Get state
      const state = Flip.getState(items);

      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'flex';
          gsap.to(item, { opacity: 1, scale: 1, duration: 0.3 });
        } else {
          item.style.display = 'none';
          gsap.set(item, { opacity: 0.3, scale: 0.95 });
        }
      });

      // Animate layout changes
      Flip.from(state, {
        duration: 0.5,
        ease: 'power2.out',
        absolute: true,
        onComplete: () => ScrollTrigger.refresh()
      });
    });
  });

  // Search logic (debounced)
  let timeout;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      const results = store.search(e.target.value);
      // For MVP, just re-render grid. A cooler effect would be typewriter reveal.
      renderGrid(results);
    }, 300);
  });
}
