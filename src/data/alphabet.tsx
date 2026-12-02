/* മലയാള അക്ഷരമാല (book p.88, plus അം and അഃ) with an example word for each letter. */
import type { AlphabetLetter, Pic } from '../types';
import { Chariot, Jackfruit, Swing } from '../components/pictures/Pictures';

const L = (letter: string, example: string | null = null, pic: Pic | null = null): AlphabetLetter => ({ letter, example, pic });

export const vowels: AlphabetLetter[] = [
  L('അ', 'അമ്മ', '👩'), L('ആ', 'ആന', '🐘'), L('ഇ', 'ഇല', '🍃'), L('ഈ', 'ഈച്ച', '🪰'),
  L('ഉ', 'ഉറുമ്പ്', '🐜'), L('ഊ', 'ഊഞ്ഞാൽ', <Swing />), L('ഋ', 'ഋഷി', '🧘'), L('എ', 'എലി', '🐀'),
  L('ഏ', 'ഏണി', '🪜'), L('ഐ', 'ഐസ്ക്രീം', '🍦'), L('ഒ', 'ഒട്ടകം', '🐪'), L('ഓ', 'ഓല', '🌴'),
  L('ഔ', 'ഔഷധം', '💊'), L('അം', 'പട്ടം', '🪁'), L('അഃ', 'ദുഃഖം', '😢'),
];

export const consonants: AlphabetLetter[] = [
  L('ക', 'കപ്പൽ', '🚢'), L('ഖ', 'ഖനി', '⛏️'), L('ഗ', 'ഗ്ലാസ്', '🥛'), L('ഘ', 'ഘടികാരം', '⏰'), L('ങ', 'മാങ്ങ', '🥭'),
  L('ച', 'ചക്ക', <Jackfruit />), L('ഛ', 'ഛത്രം', '☂️'), L('ജ', 'ജനൽ', '🪟'), L('ഝ'), L('ഞ', 'ഞണ്ട്', '🦀'),
  L('ട', 'ടിവി', '📺'), L('ഠ', 'പാഠം', '📖'), L('ഡ', 'ഡോക്ടർ', '🩺'), L('ഢ'), L('ണ', 'മണി', '🔔'),
  L('ത', 'തത്ത', '🦜'), L('ഥ', 'രഥം', <Chariot />), L('ദ', 'ദോശ', '🫓'), L('ധ', 'ധനം', '💰'), L('ന', 'നായ', '🐕'),
  L('പ', 'പട്ടം', '🪁'), L('ഫ', 'ഫലം', '🍎'), L('ബ', 'ബസ്', '🚌'), L('ഭ', 'ഭരണി', '🏺'), L('മ', 'മരം', '🌳'),
  L('യ', 'യന്ത്രം', '⚙️'), L('ര', 'രാജാവ്', '👑'), L('ല', 'ലോറി', '🚚'), L('വ', 'വീട്', '🏠'),
  L('ശ', 'ശംഖ്', '🐚'), L('ഷ', 'ഷർട്ട്', '👕'), L('സ', 'സൂര്യൻ', '☀️'), L('ഹ', 'ഹംസം', '🦢'),
  L('ള', 'വള്ളം', '🛶'), L('ഴ', 'പുഴ', '🏞️'), L('റ', 'റോസാപ്പൂ', '🌹'),
];

export const chillu: AlphabetLetter[] = [
  L('ൺ', 'പെൺകുട്ടി', '👧'), L('ൻ', 'അച്ഛൻ', '👨'), L('ർ', 'കാർ', '🚗'), L('ൽ', 'വാതിൽ', '🚪'), L('ൾ', 'വാൾ', '🗡️'),
];

/** All letters in order — the tracing screen walks through this list. */
export const alphabet: AlphabetLetter[] = [...vowels, ...consonants, ...chillu];
