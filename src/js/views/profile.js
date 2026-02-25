import { gsap } from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { store } from '../store.js';

gsap.registerPlugin(Draggable);

export function renderProfile() {
  const container = document.getElementById('profile-view');

  let html = `
    <header style="margin-bottom: 5vh; text-align: center;">
      <h2 id="curate-title" class="serif-heading" style="font-size: 5rem; transition: font-weight 0.4s;">GUEST_PORTFOLIO</h2>
      <p class="mono-text" style="opacity: 0.7;">Rearrange your saved fragments. Build your waterfront.</p>
    </header>
    
    <div id="drag-container" style="position: relative; width: 100%; height: 60vh; border: 1px dashed rgba(0,31,63,0.2);">
  `;

  const favorites = store.getAll().slice(0, 3); // mock some favorites

  favorites.forEach((res, i) => {
    // Initial chaotic scatter
    const left = 10 + Math.random() * 60;
    const top = 10 + Math.random() * 40;
    const rot = -10 + Math.random() * 20;

    html += `
      <div class="drag-card elite-card" style="position: absolute; left: ${left}%; top: ${top}%; width: 250px; padding: 1rem; transform: rotate(${rot}deg); cursor: grab;">
        <img src="${res.imageUrl}" style="position:relative; height:120px; border-radius:4px; margin-bottom:10px; filter: grayscale(50%);" />
        <p class="mono-text" style="font-size: 0.7rem;">${res.title}</p>
      </div>
    `;
  });

  html += `</div>`;
  container.innerHTML = html;

  initProfileInteractions();
}

function initProfileInteractions() {
  // Kinetic Morph on Title
  const title = document.getElementById('curate-title');
  document.addEventListener('mousemove', (e) => {
    // Morph based on mouse horizontal position
    const xRatio = e.clientX / window.innerWidth;
    const weight = 300 + (xRatio * 600); // 300 to 900
    if (title) title.style.fontVariationSettings = `"wght" ${weight}`;
  });

  // GSAP Draggable for Chaos Rearrange
  Draggable.create(".drag-card", {
    bounds: "#drag-container",
    edgeResistance: 0.65,
    type: "x,y",
    inertia: true,
    onPress: function () {
      gsap.to(this.target, { scale: 1.1, boxShadow: "0 20px 40px rgba(0,31,63,0.2)", duration: 0.3 });
    },
    onRelease: function () {
      gsap.to(this.target, { scale: 1, boxShadow: "0 5px 15px rgba(0,31,63,0.1)", duration: 0.3, ease: 'bounce.out' });
    }
  });
}
