/**
 * Split Malayalam text into aksharas (written syllables), e.g. പട്ടം → ['പ', 'ട്ടം'].
 *
 * One akshara is an independent vowel, or a consonant cluster (C + virama + C …), followed by an
 * optional vowel sign, virama (chandrakkala) and anusvara/visarga. Atomic chillu letters
 * (ൺ ൻ ർ ൽ ൾ ൿ) stand alone. Anything else (spaces, punctuation) is its own item.
 */
const AKSHARA =
  /(?:[അ-ഔൠൡ]|[ക-ഺ](?:്[‌‍]?[ക-ഺ])*)[ാ-ൌൗൢൣ]?്?[ംഃ]?|[ൺ-ൿ]|\S/gu;

export function aksharas(text: string): string[] {
  return text.match(AKSHARA) ?? [];
}
