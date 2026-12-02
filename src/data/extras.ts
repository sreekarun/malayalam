/* Content for the extra games, each tied to a page of the book. */
import type { AnimalSound, Plural, Riddle } from '../types';

/** ഒന്ന് – പലത് (one – many), p.80–81 */
export const plurals: Plural[] = [
  { one: 'ആട്', many: 'ആടുകൾ', pic: '🐐' },
  { one: 'കോഴി', many: 'കോഴികൾ', pic: '🐔' },
  { one: 'പൂച്ച', many: 'പൂച്ചകൾ', pic: '🐈' },
  { one: 'നായ', many: 'നായകൾ', pic: '🐕' },
  { one: 'പശു', many: 'പശുക്കൾ', pic: '🐄' },
  { one: 'താറാവ്', many: 'താറാവുകൾ', pic: '🦆' },
  { one: 'തക്കാളി', many: 'തക്കാളികൾ', pic: '🍅' },
  { one: 'മരം', many: 'മരങ്ങൾ', pic: '🌳' },
  { one: 'വീട്', many: 'വീടുകൾ', pic: '🏠' },
  { one: 'നക്ഷത്രം', many: 'നക്ഷത്രങ്ങൾ', pic: '⭐' },
  { one: 'പക്ഷി', many: 'പക്ഷികൾ', pic: '🕊️' },
  { one: 'മുട്ട', many: 'മുട്ടകൾ', pic: '🥚' },
];

/** ശബ്ദമുണ്ടാക്കാം — animal sounds, p.73 */
export const sounds: AnimalSound[] = [
  { ml: 'പൂച്ച', pic: '🐈', sound: 'മ്യാവൂ... മ്യാവൂ...' },
  { ml: 'നായ', pic: '🐕', sound: 'ബൗ... ബൗ...' },
  { ml: 'കോഴി', pic: '🐓', sound: 'കൊക്കരക്കോ...' },
  { ml: 'ആട്', pic: '🐐', sound: 'മേ... മേ...' },
  { ml: 'പശു', pic: '🐄', sound: 'അംബാ...' },
  { ml: 'താറാവ്', pic: '🦆', sound: 'ക്വാ... ക്വാ...' },
  { ml: 'കാക്ക', pic: '🐦‍⬛', sound: 'കാ... കാ...' },
  { ml: 'കുയിൽ', pic: '🐦', sound: 'കൂ... കൂ...' },
];

/** കടങ്കഥ — traditional riddles, p.50 */
export const riddles: Riddle[] = [
  { q: 'അമ്മ കിടക്കും, മകളോടും.', en: 'Mother lies down, daughter runs.', answer: 'അമ്മിക്കല്ല്', answerEn: 'grinding stone', pic: '🪨' },
  { q: 'അമ്പാട്ടെ കാളയ്ക്ക് പള്ളയ്ക്ക് കൊമ്പ്.', en: 'The bull with a horn on its belly.', answer: 'കിണ്ടി', answerEn: 'spouted water pot', pic: '🫖' },
  { q: 'ആയിരം പട്ടാളക്കാർക്ക് ഒരു ബെൽറ്റ്.', en: 'One belt for a thousand soldiers.', answer: 'ചൂല്', answerEn: 'broom', pic: '🧹' },
  { q: 'കുളിക്കാൻ പോകുമ്പോൾ ആടിക്കുഴഞ്ഞ്, കുളിച്ചുവന്നാൽ കറുമുറു.', en: 'Floppy going in for a bath, crunchy coming out.', answer: 'പപ്പടം', answerEn: 'pappadam', pic: '🍘' },
];
