import { gsap } from 'gsap';
import { store } from '../store.js';
import { createMagneticEffect } from '../animations.js';

export function renderCreate() {
  const container = document.getElementById('create-view');

  let html = `
    <header class="create-header">
      <h2 class="serif-heading">NEW FRAGMENT</h2>
      <p>Encode a new memory into the archive.</p>
    </header>
    
    <form id="create-memory-form" class="memory-form">
      <div class="input-group">
        <input type="text" id="mem-title" required />
        <label for="mem-title">TITLE_INDEX</label>
        <div class="input-border"></div>
      </div>
      
      <div class="input-group">
        <select id="mem-category" required>
          <option value="" disabled selected></option>
          <option value="genesis">GENESIS</option>
          <option value="people">PEOPLE</option>
          <option value="environment">ENVIRONMENT</option>
          <option value="introspection">INTROSPECTION</option>
          <option value="event">EVENT</option>
        </select>
        <label for="mem-category">CATEGORY_CLASS</label>
        <div class="input-border"></div>
      </div>

      <div class="input-group">
        <textarea id="mem-content" rows="6" required></textarea>
        <label for="mem-content">DATA_PAYLOAD</label>
        <div class="input-border"></div>
        <div class="char-counter">0 / 500</div>
      </div>

      <button type="submit" class="submit-btn" id="submit-memory">
        <span class="btn-text">COMPILE_MEMORY</span>
        <span class="btn-arrow">→</span>
      </button>
      <div id="validation-msg" class="validation-message"></div>
    </form>
  `;

  container.innerHTML = html;
  initCreateInteractions();
}

function initCreateInteractions() {
  const form = document.getElementById('create-memory-form');
  const inputs = form.querySelectorAll('input, textarea, select');
  const textarea = document.getElementById('mem-content');
  const counter = document.querySelector('.char-counter');
  const submitBtn = document.getElementById('submit-memory');
  const validationMsg = document.getElementById('validation-msg');

  // Floating label and border animations
  inputs.forEach(input => {
    const group = input.closest('.input-group');
    const label = group.querySelector('label');
    const border = group.querySelector('.input-border');

    input.addEventListener('focus', () => {
      gsap.to(label, { y: -20, fontSize: '10px', color: 'var(--color-primary)', duration: 0.3 });
      gsap.to(border, { width: '100%', duration: 0.4, ease: 'power2.out' });
    });

    input.addEventListener('blur', () => {
      if (!input.value) {
        gsap.to(label, { y: 0, fontSize: '14px', color: 'var(--color-text-body)', duration: 0.3 });
      }
      gsap.to(border, { width: '0%', duration: 0.4, ease: 'power2.in' });
    });

    // Check initial state if field has default value
    if (input.value) {
      gsap.set(label, { y: -20, fontSize: '10px', color: 'var(--color-primary)' });
    }
  });

  // Character counter animation
  textarea.addEventListener('input', () => {
    const len = textarea.value.length;
    counter.innerText = `${len} / 500`;

    if (len > 500) {
      counter.style.color = 'red';
    } else {
      counter.style.color = 'var(--color-text-body)';
    }
  });

  // Magnetic CTA
  createMagneticEffect(submitBtn, 15);

  const btnText = submitBtn.querySelector('.btn-text');
  const btnArrow = submitBtn.querySelector('.btn-arrow');

  submitBtn.addEventListener('mouseenter', () => {
    gsap.to(btnText, { x: -10, duration: 0.3 });
    gsap.to(btnArrow, { opacity: 1, x: 10, duration: 0.3 });
  });

  submitBtn.addEventListener('mouseleave', () => {
    gsap.to(btnText, { x: 0, duration: 0.3 });
    gsap.to(btnArrow, { opacity: 0, x: -10, duration: 0.3 });
  });

  // Form Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('mem-title').value;
    const category = document.getElementById('mem-category').value;
    const content = textarea.value;

    if (content.length > 500) {
      showValidation('PAYLOAD_EXCEEDS_MAX_LENGTH', 'error');
      return;
    }

    // Save to store
    store.addMemory({
      title,
      category,
      content,
      type: 'text',
      tags: ['new']
    });

    showValidation('MEMORY_ENCODED_SUCCESSFULLY', 'success');
    form.reset();
    inputs.forEach(input => {
      const label = input.closest('.input-group').querySelector('label');
      gsap.to(label, { y: 0, fontSize: '14px', color: 'var(--color-text-body)', duration: 0.3 });
    });

    triggerConfetti(submitBtn);
  });
}

function showValidation(msg, type) {
  const el = document.getElementById('validation-msg');
  el.innerText = `[${type.toUpperCase()}] ${msg}`;
  el.style.color = type === 'success' ? 'var(--color-primary)' : 'red';

  const tl = gsap.timeline();
  tl.fromTo(el, { y: -10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 })
    .to(el, { opacity: 0, duration: 0.3, delay: 3 });
}

function triggerConfetti(originElement) {
  const rect = originElement.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'confetti-particle';
    Object.assign(particle.style, {
      position: 'fixed',
      left: `${centerX}px`,
      top: `${centerY}px`,
      width: '4px',
      height: '4px',
      backgroundColor: 'var(--color-primary)',
      borderRadius: '50%',
      pointerEvents: 'none',
      zIndex: 1000
    });
    document.body.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const velocity = 50 + Math.random() * 100;

    gsap.to(particle, {
      x: Math.cos(angle) * velocity,
      y: Math.sin(angle) * velocity - 100, // drift upwards
      opacity: 0,
      duration: 1 + Math.random(),
      ease: 'power2.out',
      onComplete: () => particle.remove()
    });
  }
}
