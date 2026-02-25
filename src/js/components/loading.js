import { gsap } from 'gsap';
import { initTerminalTyping, splitTextSimple } from '../animations.js';
import { initAudio, playWaveHum } from '../utils/multisensory.js';

export function runLoadingSequence(onComplete) {
  const loadingScreen = document.getElementById('loading-screen');
  const initText = document.getElementById('init-text');
  const percentText = document.getElementById('loading-percentage');

  // Terminal typing effect "Unlocking Exclusivity..."
  initTerminalTyping('#init-text', ['INITIALIZING ASSETS...'], false);

  // Initial interaction listener to unlock Audio API
  let audioUnlocked = false;
  const unlockAudio = () => {
    if (!audioUnlocked) {
      initAudio();
      audioUnlocked = true;
    }
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
  };

  document.addEventListener('click', unlockAudio);
  document.addEventListener('touchstart', unlockAudio);
  document.addEventListener('keydown', unlockAudio);

  // Asset Loading Tracker
  const images = Array.from(document.querySelectorAll('img'));
  const totalImages = images.length;
  let imagesLoaded = 0;

  // Create a synthetic progress tracker to ensure we don't jump too fast even if cached
  let displayProgress = { val: 0 };

  function updateProgressDisplay() {
    // pad with leading zero
    const val = Math.round(displayProgress.val);
    percentText.innerText = (val < 10 ? '0' : '') + val + '%';
  }

  function finishLoading() {
    // Animate the counter to 100 in case it missed the exact mark, then fade out
    gsap.to(displayProgress, {
      val: 100,
      duration: 0.5,
      ease: "power2.out",
      onUpdate: updateProgressDisplay,
      onComplete: () => {
        // Elegant fade out with marble-like ripple
        gsap.to(initText, { opacity: 0, duration: 0.3 });

        // Wait just a moment at 100% to let the user see it
        setTimeout(() => {
          gsap.to(loadingScreen, {
            opacity: 0,
            filter: 'blur(10px)',
            duration: 1.2,
            ease: 'power2.inOut',
            onStart: () => {
              if (audioUnlocked) playWaveHum(120, 0.8, 'sine'); // dopamine hum on reveal
            },
            onComplete: () => {
              loadingScreen.style.display = 'none';
              document.body.style.overflowY = 'auto'; // allow scroll

              if (onComplete) onComplete();
            }
          });
        }, 400);
      }
    });
  }

  if (totalImages === 0) {
    finishLoading();
  } else {
    images.forEach(img => {
      if (img.complete) {
        incrementLoad();
      } else {
        img.addEventListener('load', incrementLoad, { once: true });
        img.addEventListener('error', incrementLoad, { once: true }); // count errors as loaded to prevent hanging
      }
    });
  }

  function incrementLoad() {
    imagesLoaded++;
    const targetPercent = (imagesLoaded / totalImages) * 100;

    // Animate the text counter up to the new target
    gsap.to(displayProgress, {
      val: targetPercent,
      duration: 0.3,
      ease: "none",
      onUpdate: updateProgressDisplay
    });

    if (imagesLoaded === totalImages) {
      // Add a minimum 1.5s delay so the terminal text has time to type even on fast connections
      setTimeout(() => finishLoading(), 1500);
    }
  }
}
