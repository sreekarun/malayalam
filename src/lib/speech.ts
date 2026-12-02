/* Reading Malayalam aloud.
 *
 * 1. Pre-recorded audio (public/audio/*.mp3, listed in src/audio/manifest.json) — works on every device.
 *    Generate it with `npm run audio` (see tools/generate-audio.mjs).
 * 2. Otherwise the device's own Malayalam text-to-speech voice, if it has one.
 */
import manifest from '../audio/manifest.json';
import { normalize } from '../audio/phrases';

const recordings: Record<string, string> = manifest.files;
const audioBase = `${import.meta.env.BASE_URL}audio/`;

// ---------- device voice (fallback) ----------
let voice: SpeechSynthesisVoice | null = null;
const ttsSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;

function findVoice() {
  voice = speechSynthesis.getVoices().find((v) => /^ml/i.test(v.lang)) ?? null;
}
if (ttsSupported) {
  findVoice();
  speechSynthesis.addEventListener('voiceschanged', findVoice);
}

// ---------- playback ----------
let current: HTMLAudioElement | null = null;
let frame = 0;
/** Bumped on every new speak/stop, so callbacks from an older playback are ignored. */
let generation = 0;

export interface SpeakHandlers {
  /** Called repeatedly with how far through the phrase playback is (0–1). */
  onProgress?: (fraction: number) => void;
  /** Called once when playback finishes on its own (not when stopped). */
  onEnd?: () => void;
  /** Called if the audio could not play (e.g. blocked by the browser). */
  onError?: () => void;
}

export const recordingCount = (): number => Object.keys(recordings).length;
export const hasRecording = (text: string): boolean => normalize(text) in recordings;
export const hasMalayalamVoice = (): boolean => voice != null;
/** Whether tapping text will produce any sound on this device. */
export const canSpeak = (): boolean => recordingCount() > 0 || hasMalayalamVoice();

/** Read the text aloud; returns false when there is no recording and no device voice. */
export function speak(text: string, handlers: SpeakHandlers = {}): boolean {
  stopSpeaking();
  const mine = ++generation;
  const live = () => mine === generation;
  const { onProgress, onEnd, onError } = handlers;

  const file = recordings[normalize(text)];
  if (file) {
    const audio = new Audio(audioBase + file);
    current = audio;
    if (onProgress) {
      const tick = () => {
        if (!live()) return;
        if (audio.duration) onProgress(audio.currentTime / audio.duration);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }
    audio.addEventListener('ended', () => {
      if (!live()) return;
      cancelAnimationFrame(frame);
      onProgress?.(1);
      onEnd?.();
    });
    audio.play().catch(() => {
      if (!live()) return;
      cancelAnimationFrame(frame);
      onError?.();
    });
    return true;
  }

  if (!ttsSupported || !voice) return false;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.8;
  u.onboundary = (e) => live() && onProgress?.(e.charIndex / text.length);
  u.onend = () => {
    if (!live()) return;
    onProgress?.(1);
    onEnd?.();
  };
  u.onerror = () => live() && onError?.();
  speechSynthesis.speak(u);
  return true;
}

export function stopSpeaking() {
  generation++;
  cancelAnimationFrame(frame);
  if (current) {
    current.pause();
    current = null;
  }
  if (ttsSupported) speechSynthesis.cancel();
}
