// Sound effect URLs using Web Audio API for generated sounds
const AudioContextConstructor = typeof window !== 'undefined'
  ? window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  : undefined;
const audioContext = AudioContextConstructor ? new AudioContextConstructor() : null;

export type SoundType = 'combine' | 'discovery' | 'achievement' | 'error' | 'pickup' | 'drop';

const playTone = (frequency: number, duration: number, type: OscillatorType = 'sine', volume: number = 0.3) => {
  if (!audioContext) return;
  
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
  
  gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
  
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
};

export const playSound = (type: SoundType) => {
  if (!audioContext) return;
  
  // Resume audio context if suspended (required for some browsers)
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  switch (type) {
    case 'combine':
      // Magical combination sound - ascending arpeggio
      playTone(440, 0.1, 'sine', 0.2);
      setTimeout(() => playTone(554, 0.1, 'sine', 0.2), 50);
      setTimeout(() => playTone(659, 0.15, 'sine', 0.25), 100);
      break;
      
    case 'discovery':
      // Success fanfare - major chord
      playTone(523, 0.3, 'sine', 0.3);
      setTimeout(() => playTone(659, 0.3, 'sine', 0.3), 100);
      setTimeout(() => playTone(784, 0.4, 'sine', 0.35), 200);
      setTimeout(() => playTone(1047, 0.5, 'sine', 0.3), 300);
      break;
      
    case 'achievement':
      // Victory sound - triumphant fanfare
      playTone(523, 0.15, 'square', 0.2);
      setTimeout(() => playTone(659, 0.15, 'square', 0.2), 100);
      setTimeout(() => playTone(784, 0.15, 'square', 0.2), 200);
      setTimeout(() => playTone(1047, 0.4, 'square', 0.3), 300);
      setTimeout(() => playTone(784, 0.15, 'square', 0.2), 500);
      setTimeout(() => playTone(1047, 0.5, 'square', 0.35), 600);
      break;
      
    case 'error':
      // Error buzzer - descending minor second
      playTone(300, 0.15, 'sawtooth', 0.15);
      setTimeout(() => playTone(280, 0.2, 'sawtooth', 0.15), 100);
      break;
      
    case 'pickup':
      // Quick pickup sound
      playTone(600, 0.08, 'sine', 0.15);
      break;
      
    case 'drop':
      // Soft drop sound
      playTone(400, 0.1, 'sine', 0.15);
      setTimeout(() => playTone(350, 0.1, 'sine', 0.1), 50);
      break;
  }
};

export const triggerHaptic = (type: 'light' | 'medium' | 'heavy' | 'success' | 'error') => {
  if (!navigator.vibrate) return;
  
  switch (type) {
    case 'light':
      navigator.vibrate(10);
      break;
    case 'medium':
      navigator.vibrate(25);
      break;
    case 'heavy':
      navigator.vibrate(50);
      break;
    case 'success':
      navigator.vibrate([50, 50, 100]);
      break;
    case 'error':
      navigator.vibrate([100, 50, 100]);
      break;
  }
};

// Settings
const SOUND_ENABLED_KEY = 'infinite-mode-sound-enabled';
const HAPTIC_ENABLED_KEY = 'infinite-mode-haptic-enabled';

export const isSoundEnabled = (): boolean => {
  const saved = localStorage.getItem(SOUND_ENABLED_KEY);
  return saved === null ? true : saved === 'true';
};

export const setSoundEnabled = (enabled: boolean): void => {
  localStorage.setItem(SOUND_ENABLED_KEY, String(enabled));
};

export const isHapticEnabled = (): boolean => {
  const saved = localStorage.getItem(HAPTIC_ENABLED_KEY);
  return saved === null ? true : saved === 'true';
};

export const setHapticEnabled = (enabled: boolean): void => {
  localStorage.setItem(HAPTIC_ENABLED_KEY, String(enabled));
};

export const playSoundIfEnabled = (type: SoundType) => {
  if (isSoundEnabled()) {
    playSound(type);
  }
};

export const triggerHapticIfEnabled = (type: 'light' | 'medium' | 'heavy' | 'success' | 'error') => {
  if (isHapticEnabled()) {
    triggerHaptic(type);
  }
};
