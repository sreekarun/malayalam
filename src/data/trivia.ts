/* Trivia about Kerala and Malayalam for the elephant that visits when the page is quiet.
 * Each answer is one word (or one name), in Malayalam with an English reading.
 * Every Malayalam question and answer is recorded (see src/audio/phrases.ts).
 */

export interface Trivia {
  q: { ml: string; en: string };
  a: { ml: string; en: string };
}

const t = (qml: string, qen: string, aml: string, aen: string): Trivia => ({ q: { ml: qml, en: qen }, a: { ml: aml, en: aen } });

export const trivia: Trivia[] = [
  // Kerala's state symbols
  t('കേരളത്തിന്റെ സംസ്ഥാന മൃഗം ഏതാണ്?', "What is Kerala's state animal?", 'ആന', 'Elephant (aana)'),
  t('കേരളത്തിന്റെ സംസ്ഥാന പക്ഷി ഏതാണ്?', "What is Kerala's state bird?", 'വേഴാമ്പൽ', 'Great hornbill (vezhaambal)'),
  t('കേരളത്തിന്റെ സംസ്ഥാന പുഷ്പം ഏതാണ്?', "What is Kerala's state flower?", 'കണിക്കൊന്ന', 'Golden shower (kanikkonna)'),
  t('കേരളത്തിന്റെ സംസ്ഥാന വൃക്ഷം ഏതാണ്?', "What is Kerala's state tree?", 'തെങ്ങ്', 'Coconut palm (thengu)'),
  t('കേരളത്തിന്റെ സംസ്ഥാന മത്സ്യം ഏതാണ്?', "What is Kerala's state fish?", 'കരിമീൻ', 'Pearl spot (karimeen)'),
  t('കേരളത്തിന്റെ സംസ്ഥാന ഫലം ഏതാണ്?', "What is Kerala's state fruit?", 'ചക്ക', 'Jackfruit (chakka)'),
  t('കേരളത്തിന്റെ തലസ്ഥാനം ഏതാണ്?', 'What is the capital of Kerala?', 'തിരുവനന്തപുരം', 'Thiruvananthapuram'),

  // Festivals, food and art
  t('കേരളത്തിന്റെ വിളവെടുപ്പ് ഉത്സവം ഏതാണ്?', "What is Kerala's harvest festival?", 'ഓണം', 'Onam'),
  t('കണി കാണുന്ന ഉത്സവം ഏതാണ്?', 'On which festival do we see the Kani?', 'വിഷു', 'Vishu'),
  t('ഓണത്തിന് നമ്മെ കാണാൻ വരുന്ന രാജാവ് ആരാണ്?', 'Which king visits us at Onam?', 'മഹാബലി', 'Mahabali'),
  t('ഓണത്തിന് വാഴയിലയിൽ വിളമ്പുന്ന ഊണിന്റെ പേര് എന്താണ്?', 'What is the Onam feast on a banana leaf called?', 'സദ്യ', 'Sadya'),
  t('പച്ച മുഖമുള്ള വേഷങ്ങൾ വരുന്ന നൃത്തനാടകം ഏതാണ്?', 'Which dance drama has characters with green faces?', 'കഥകളി', 'Kathakali'),
  t('വലിയ മുടി അണിഞ്ഞ് ആടുന്ന വടക്കൻ കേരളത്തിലെ കല ഏതാണ്?', 'Which art of North Kerala has a huge round headdress?', 'തെയ്യം', 'Theyyam'),
  t('കേരളത്തിന്റെ ആയോധനകല ഏതാണ്?', "What is Kerala's martial art?", 'കളരിപ്പയറ്റ്', 'Kalaripayattu'),
  t('വള്ളംകളിയിലെ നീണ്ട പാമ്പുവള്ളത്തിന്റെ പേര് എന്താണ്?', 'What is the long snake boat in boat races called?', 'ചുണ്ടൻ', 'Chundan'),
  t('കായലിലൂടെ പോകുന്ന വീടുവള്ളത്തിന്റെ പേര് എന്താണ്?', "What is Kerala's houseboat called?", 'കെട്ടുവള്ളം', 'Kettuvallam'),

  // Places
  t('കേരളത്തിന്റെ പടിഞ്ഞാറുള്ള കടൽ ഏതാണ്?', 'Which sea lies to the west of Kerala?', 'അറബിക്കടൽ', 'Arabian Sea'),
  t('കേരളത്തിലെ ഏറ്റവും നീളമുള്ള നദി ഏതാണ്?', 'What is the longest river in Kerala?', 'പെരിയാർ', 'Periyar'),
  t('കേരളത്തിലെ ഏറ്റവും ഉയരമുള്ള കൊടുമുടി ഏതാണ്?', 'What is the highest peak in Kerala?', 'ആനമുടി', 'Anamudi'),
  t('കേരളത്തിൽ എത്ര ജില്ലകളുണ്ട്?', 'How many districts does Kerala have?', 'പതിനാല്', 'Fourteen (14)'),
  t('കേരളപ്പിറവി ഏതു മാസത്തിലാണ്?', 'In which month is Kerala Day (Kerala Piravi)?', 'നവംബർ', 'November'),
  t('തേയിലത്തോട്ടങ്ങൾക്ക് പേരുകേട്ട മലയോര പട്ടണം ഏതാണ്?', 'Which hill town is famous for its tea gardens?', 'മൂന്നാർ', 'Munnar'),
  t('കറുത്ത പൊന്ന് എന്നറിയപ്പെടുന്ന സുഗന്ധവ്യഞ്ജനം ഏതാണ്?', 'Which spice is called black gold?', 'കുരുമുളക്', 'Black pepper'),
  t('കേരളം ദൈവത്തിന്റെ സ്വന്തം എന്താണ്?', "Kerala is God's own what?", 'നാട്', 'Country'),

  // Malayalam words
  t('മലയാളം അക്ഷരമാലയിലെ ആദ്യത്തെ അക്ഷരം ഏതാണ്?', 'What is the first letter of the Malayalam alphabet?', 'അ', 'a'),
  t('എലിഫന്റ് എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'elephant' in Malayalam?", 'ആന', 'aana'),
  t('മദർ എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'mother' in Malayalam?", 'അമ്മ', 'amma'),
  t('വാട്ടർ എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'water' in Malayalam?", 'വെള്ളം', 'vellam'),
  t('കോക്കനട്ട് എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'coconut' in Malayalam?", 'തേങ്ങ', 'thenga'),
  t('മൂൺ എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'moon' in Malayalam?", 'ചന്ദ്രൻ', 'chandran'),
  t('വൺ എന്നതിന് മലയാളത്തിൽ എന്താണ് പറയുക?', "How do you say 'one' in Malayalam?", 'ഒന്ന്', 'onnu'),
];
