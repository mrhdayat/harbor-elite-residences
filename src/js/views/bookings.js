import { gsap } from 'gsap';
import { applySkeuomorphicRipple } from '../animations.js';

export function renderBookings() {
  const container = document.getElementById('bookings-view');

  let html = `
    <header style="margin-bottom: 5vh;">
      <h2 class="serif-heading" style="font-size: 3rem;">Terminal_Booking</h2>
    </header>
    
    <div class="terminal-booking-card" style="max-width: 600px; margin: 0 auto; background: var(--color-text-body); color: var(--color-bg); padding: 3rem; border-radius: 4px; box-shadow: 0 20px 50px rgba(0,31,63,0.2);">
      
      <div class="input-group" style="margin-bottom: 2rem;">
        <label class="mono-text" style="color:var(--color-primary); display:block; margin-bottom: 0.5rem;">> LOCATION_QUERY</label>
        <input type="text" class="terminal-input" id="terminal-loc" placeholder="e.g. BISCAYNE" style="color:var(--color-bg); border-bottom-color: rgba(255,255,255,0.2); width:100%;" />
      </div>

      <div class="input-group" style="margin-bottom: 3rem;">
        <label class="mono-text" style="color:var(--color-primary); display:block; margin-bottom: 0.5rem;">> DATE_RANGE</label>
        <input type="text" class="terminal-input" id="terminal-date" placeholder="YYYY.MM.DD - YYYY.MM.DD" style="color:var(--color-bg); border-bottom-color: rgba(255,255,255,0.2); width:100%;" />
      </div>
      
      <button id="auth-book-btn" style="background: var(--color-primary); color: var(--color-text-body); border: none; padding: 15px 30px; font-family: var(--font-mono); font-weight: bold; cursor: pointer; width: 100%; display: flex; justify-content: space-between;">
        <span>EXECUTE_SECURE_HOLD</span>
        <span>[↵]</span>
      </button>

      <div id="booking-status" class="mono-text" style="margin-top: 2rem; color: var(--color-accent); opacity: 0; height: 20px;"></div>
    </div>
  `;

  container.innerHTML = html;
  initBookingInteractions();
}

function initBookingInteractions() {
  const inputs = document.querySelectorAll('.terminal-input');
  const btn = document.getElementById('auth-book-btn');
  const status = document.getElementById('booking-status');

  applySkeuomorphicRipple(btn);

  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input, { borderBottomColor: 'var(--color-primary)', duration: 0.3 });
    });
    input.addEventListener('blur', () => {
      gsap.to(input, { borderBottomColor: 'rgba(255,255,255,0.2)', duration: 0.3 });
    });

    // Simulate valid input pulse
    input.addEventListener('input', () => {
      if (input.value.length > 3) {
        gsap.to(input, { textShadow: "0 0 8px rgba(0,255,157,0.5)", duration: 0.2, yoyo: true, repeat: 1 });
      }
    });
  });

  btn.addEventListener('click', () => {
    // Pulse animation logic
    const tl = gsap.timeline();
    tl.to(btn, { backgroundColor: 'var(--color-accent)', duration: 0.2 })
      .to(btn, { backgroundColor: 'var(--color-primary)', duration: 0.4 });

    // Typewriter status
    status.innerText = '';
    gsap.to(status, { opacity: 1, duration: 0.1 });

    let dots = 0;
    const interval = setInterval(() => {
      dots++;
      status.innerText = 'AUTHENTICATING_LEDGER' + '.'.repeat(dots % 4);
    }, 300);

    setTimeout(() => {
      clearInterval(interval);
      status.innerText = 'ALLOCATION_CONFIRMED. AWAIT_INSTRUCTIONS.';
      gsap.to(status, { color: 'var(--color-primary)', duration: 0.3 });
    }, 2000);
  });
}
