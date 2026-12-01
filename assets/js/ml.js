/* Shared helpers: Malayalam syllable splitting, speech, sound effects, storage. */
window.ML = (function () {
  // One akshara: an independent vowel, or a consonant cluster (C + virama + C ...),
  // followed by an optional vowel sign, virama (chandrakkala) and anusvara/visarga.
  // Atomic chillu letters (ൺ ൻ ർ ൽ ൾ ൿ) stand alone.
  const AKSHARA =
    /(?:[അ-ഔൠൡ]|[ക-ഺ](?:്[‌‍]?[ക-ഺ])*)[ാ-ൌൗൢൣ]?്?[ംഃ]?|[ൺ-ൿ]|\S/gu;

  function aksharas(word) {
    return word.match(AKSHARA) || [];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const pick = (arr, n) => shuffle(arr).slice(0, n);

  // ---------- Storage (best effort; the app works without it) ----------
  const KEY = 'kanikkonna-companion-v1';
  function load() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  let state = Object.assign({ stars: 0, best: {}, showTr: true, showEn: true, font: 'manjari' }, load());
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      /* private mode etc. */
    }
  }

  // ---------- Speech (uses a Malayalam voice when the device has one) ----------
  let voice = null;
  function findVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices();
    voice = vs.find((v) => /^ml/i.test(v.lang)) || null;
  }
  if ('speechSynthesis' in window) {
    findVoice();
    speechSynthesis.addEventListener('voiceschanged', findVoice);
  }
  let warned = false;
  function speak(text) {
    if (!voice) {
      if (!warned) {
        warned = true;
        toast('ഈ ഉപകരണത്തിൽ മലയാളം ശബ്ദം ഇല്ല. Read it aloud together! (Chrome on Android usually has a Malayalam voice.)', 5000);
      }
      return false;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = 0.8;
    speechSynthesis.speak(u);
    return true;
  }
  const hasVoice = () => !!voice;

  // ---------- Little sound effects (Web Audio, no files needed) ----------
  let ctx = null;
  function tone(freqs, dur, type) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type || 'sine';
        o.frequency.value = f;
        const t = ctx.currentTime + i * dur;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
      });
    } catch (e) {
      /* audio not available */
    }
  }
  const sfx = {
    right: () => tone([523, 659, 784], 0.11),
    wrong: () => tone([220, 180], 0.14, 'triangle'),
    win: () => tone([523, 659, 784, 1047, 784, 1047], 0.12),
    tap: () => tone([660], 0.05),
  };

  // ---------- Toast ----------
  let toastTimer;
  function toast(msg, ms) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2500);
  }

  return { aksharas, shuffle, pick, state, save, speak, hasVoice, sfx, toast };
})();
