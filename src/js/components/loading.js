import { gsap } from 'gsap';
import { initTerminalTyping } from '../animations.js';
import { initAudio, playWaveHum } from '../utils/multisensory.js';

export function runLoadingSequence(onComplete) {
  const loadingScreen = document.getElementById('loading-screen');
  const initText = document.getElementById('init-text');

  // Terminal typing effect "Unlocking Exclusivity..."
  initTerminalTyping('#init-text', ['Unlocking Exclusivity...'], false);

  // Initial interaction listener to unlock Audio API
  const unlockAudio = () => {
    initAudio();
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
  };

  document.addEventListener('click', unlockAudio);
  document.addEventListener('touchstart', unlockAudio);
  document.addEventListener('keydown', unlockAudio);

  setTimeout(() => {
    // Elegant fade out with marble-like ripple
    gsap.to(initText, { opacity: 0, duration: 0.5 });

    gsap.to(loadingScreen, {
      opacity: 0,
      filter: 'blur(10px)',
      duration: 1.5,
      ease: 'power2.inOut',
      onStart: () => {
        playWaveHum(120, 0.8, 'sine'); // dopamine hum on reveal
      },
      onComplete: () => {
        loadingScreen.style.display = 'none';
        document.body.style.overflowY = 'auto'; // allow scroll
        if (onComplete) onComplete();
      }
    });

  }, 2000); // 2 seconds reading time for the terminal text
}
