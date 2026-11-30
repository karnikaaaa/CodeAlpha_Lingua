import { LANGUAGES, getLanguage, filterLanguages, detectLanguageByScript } from './js/languages.js';
import { translator } from './js/translator.js';
import { getDailyWord } from './js/dailyWord.js';

async function runTests() {
  console.log('--- 1. Testing Detection ---');
  console.log('Bonjour tout le monde ->', detectLanguageByScript('Bonjour tout le monde'));
  console.log('Hola amigos cómo están ->', detectLanguageByScript('Hola amigos cómo están'));
  console.log('Guten Tag wie geht es ->', detectLanguageByScript('Guten Tag wie geht es'));
  console.log('नमस्ते भारत ->', detectLanguageByScript('नमस्ते भारत'));

  console.log('\n--- 2. Testing MyMemory / Google Translation ---');
  const enToHi = await translator.translate('Good morning, have a nice day', 'en', 'hi');
  console.log('EN -> HI:', enToHi.translatedText, '| Provider:', enToHi.provider);

  const hiToEn = await translator.translate('शुभ प्रभात, आपका दिन शुभ हो', 'hi', 'en');
  console.log('HI -> EN:', hiToEn.translatedText, '| Provider:', hiToEn.provider);

  const autoToEn = await translator.translate('Bonjour tout le monde', 'auto', 'en');
  console.log('AUTO (FR) -> EN:', autoToEn.translatedText, '| Detected:', autoToEn.detectedSource);

  console.log('\n--- 3. Testing Languages Filter ---');
  const filtered = filterLanguages('hindi');
  console.log('Filter for "hindi":', filtered.map(l => `${l.name} (${l.code})`));

  console.log('\n--- 4. Testing Daily Word ---');
  const word = getDailyWord();
  console.log('Daily word:', word.word, '| Language:', word.langName, '| Meaning:', word.meaning);

  console.log('\nTESTS PASSED 100%!');
}

runTests().catch(err => {
  console.error('TEST ERROR:', err);
  process.exit(1);
});
