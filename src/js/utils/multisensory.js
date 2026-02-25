// Multisensory Feedback System (Web Audio API & Vibration API)

let audioCtx = null;
export let isMuted = false;

// Initialize Audio Context on first user interaction to comply with browser autoplay policies
export function initAudio() {
  if (!audioCtx && !isMuted) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

export function toggleMute() {
  isMuted = !isMuted;
  if (!isMuted && !audioCtx) {
    initAudio();
  }
  return isMuted;
}

/**
 * Plays a subtle, luxurious low hum (dopamine feedback loop)
 * @param {number} frequency - Base frequency (Hz)
 * @param {number} duration - Duration (s)
 * @param {string} type - Oscillator type (sine, square, sawtooth, triangle)
 */
export function playWaveHum(frequency = 100, duration = 0.5, type = 'sine') {
  if (isMuted || !audioCtx) return;

  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  // Soft attack, slow decay for subtle luxury feel
  gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.05, audioCtx.currentTime + 0.1);
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + duration);
}

/**
 * Triggers subtle haptic feedback on mobile devices
 * @param {number} ms - Duration of vibration in milliseconds
 */
export function triggerHaptic(ms = 80) {
  if (isMuted) return;
  if (navigator.vibrate) {
    navigator.vibrate(ms);
  }
}

/**
 * Combined Skeuomorphic interaction handler
 * Call this on clickable elements for a velvet/tactile response
 */
export function tactileInteraction() {
  if (isMuted) return;
  playWaveHum(150, 0.4, 'sine'); // Slightly higher pitch for click
  triggerHaptic(50);
}
