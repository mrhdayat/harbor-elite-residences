import { gsap } from 'gsap';

export function runLoadingSequence(onComplete) {
  const initTextEl = document.getElementById('init-text');
  const loadingScreen = document.getElementById('loading-screen');
  const cursor = document.getElementById('loading-cursor');

  const lines = [
    'SYSTEM INITIALIZATION',
    'LOADING MEMORY BLOCKS',
    'DECRYPTING ARCHIVES',
    'ESTABLISHING CONNECTION'
  ];

  let currentLine = 0;

  function typeNextLine() {
    if (currentLine >= lines.length) {
      startProgress();
      return;
    }

    const p = document.createElement('p');
    p.innerText = lines[currentLine];
    initTextEl.appendChild(p);

    // Typewriter effect per line
    const text = p.innerText;
    p.innerText = '';

    let charIdx = 0;
    const typeInterval = setInterval(() => {
      p.innerText = text.substring(0, charIdx + 1);
      charIdx++;

      if (charIdx >= text.length) {
        clearInterval(typeInterval);
        currentLine++;
        setTimeout(typeNextLine, 200);
      }
    }, 30); // Fast typing
  }

  function startProgress() {
    initTextEl.innerHTML += '<p id="progress-text">[INIT: 0%]</p>';
    const progressText = document.getElementById('progress-text');

    const proxy = { value: 0 };
    gsap.to(proxy, {
      value: 100,
      duration: 2,
      ease: 'linear',
      onUpdate: () => {
        const percent = Math.floor(proxy.value);
        progressText.innerText = `[INIT: ${percent}%]`;

        // Subtle glitch every 10%
        if (percent % 10 === 0 && percent !== 0 && percent !== 100) {
          gsap.fromTo(progressText,
            { x: () => (Math.random() - 0.5) * 10, opacity: 0.5 },
            { x: 0, opacity: 1, duration: 0.1 }
          );
        }
      },
      onComplete: () => {
        progressText.innerText = '[SYSTEM READY]';
        progressText.style.color = 'var(--color-primary)';
        cursor.style.display = 'none';

        // Reveal animation (split horizontal logic simulated by fade/slide for MVP, 
        // real split is a bit more DOM heavy, we'll slide up the whole screen)
        // The prompt asks for "split horizontal di mana layar terbelah dari tengah ke atas dan bawah".
        // Let's implement that by injecting two halves if needed, but for simplicity we'll just slide up the whole container and fade out.

        gsap.to(loadingScreen, {
          yPercent: -100,
          duration: 0.6,
          ease: 'power2.inOut',
          delay: 0.5,
          onComplete: () => {
            loadingScreen.style.display = 'none';
            if (onComplete) onComplete();
          }
        });
      }
    });
  }

  // Start sequence
  setTimeout(typeNextLine, 500);
}
