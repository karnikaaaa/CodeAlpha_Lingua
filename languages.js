/**
 * LINGUA AI - Language Database & Detection Utilities
 * Comprehensive database of 100+ world languages with ISO codes, native names, flags, and speech synthesis locales.
 */

export const POPULAR_LANGUAGES = [
  'en', 'hi', 'es', 'fr', 'de', 'ja', 'ko', 'zh', 'ar', 'pt', 'ru', 'it'
];

export const LANGUAGES = [
  { code: 'auto', name: 'Auto Detect', native: 'Detect Language', flag: '✨', tts: 'en-US' },
  { code: 'af', name: 'Afrikaans', native: 'Afrikaans', flag: '🇿🇦', tts: 'af-ZA' },
  { code: 'sq', name: 'Albanian', native: 'Shqip', flag: '🇦🇱', tts: 'sq-AL' },
  { code: 'am', name: 'Amharic', native: 'አማርኛ', flag: '🇪🇹', tts: 'am-ET' },
  { code: 'ar', name: 'Arabic', native: 'العربية', flag: '🇸🇦', tts: 'ar-SA', rtl: true },
  { code: 'hy', name: 'Armenian', native: 'Հայերեն', flag: '🇦🇲', tts: 'hy-AM' },
  { code: 'as', name: 'Assamese', native: 'অসমীয়া', flag: '🇮🇳', tts: 'as-IN' },
  { code: 'az', name: 'Azerbaijani', native: 'Azərbaycan', flag: '🇦🇿', tts: 'az-AZ' },
  { code: 'eu', name: 'Basque', native: 'Euskara', flag: '🇪🇸', tts: 'eu-ES' },
  { code: 'be', name: 'Belarusian', native: 'Беларуская', flag: '🇧🇾', tts: 'be-BY' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', flag: '🇧🇩', tts: 'bn-BD' },
  { code: 'bs', name: 'Bosnian', native: 'Bosanski', flag: '🇧🇦', tts: 'bs-BA' },
  { code: 'bg', name: 'Bulgarian', native: 'Български', flag: '🇧🇬', tts: 'bg-BG' },
  { code: 'ca', name: 'Catalan', native: 'Català', flag: '🇪🇸', tts: 'ca-ES' },
  { code: 'ceb', name: 'Cebuano', native: 'Cebuano', flag: '🇵🇭', tts: 'fil-PH' },
  { code: 'zh', name: 'Chinese (Simplified)', native: '简体中文', flag: '🇨🇳', tts: 'zh-CN' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', native: '繁體中文', flag: '🇹🇼', tts: 'zh-TW' },
  { code: 'hr', name: 'Croatian', native: 'Hrvatski', flag: '🇭🇷', tts: 'hr-HR' },
  { code: 'cs', name: 'Czech', native: 'Čeština', flag: '🇨🇿', tts: 'cs-CZ' },
  { code: 'da', name: 'Danish', native: 'Dansk', flag: '🇩🇰', tts: 'da-DK' },
  { code: 'nl', name: 'Dutch', native: 'Nederlands', flag: '🇳🇱', tts: 'nl-NL' },
  { code: 'en', name: 'English', native: 'English', flag: '🇺🇸', tts: 'en-US' },
  { code: 'eo', name: 'Esperanto', native: 'Esperanto', flag: '🌐', tts: 'eo' },
  { code: 'et', name: 'Estonian', native: 'Eesti', flag: '🇪🇪', tts: 'et-EE' },
  { code: 'tl', name: 'Filipino (Tagalog)', native: 'Filipino', flag: '🇵🇭', tts: 'fil-PH' },
  { code: 'fi', name: 'Finnish', native: 'Suomi', flag: '🇫🇮', tts: 'fi-FI' },
  { code: 'fr', name: 'French', native: 'Français', flag: '🇫🇷', tts: 'fr-FR' },
  { code: 'gl', name: 'Galician', native: 'Galego', flag: '🇪🇸', tts: 'gl-ES' },
  { code: 'ka', name: 'Georgian', native: 'ქართული', flag: '🇬🇪', tts: 'ka-GE' },
  { code: 'de', name: 'German', native: 'Deutsch', flag: '🇩🇪', tts: 'de-DE' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά', flag: '🇬🇷', tts: 'el-GR' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', flag: '🇮🇳', tts: 'gu-IN' },
  { code: 'ht', name: 'Haitian Creole', native: 'Kreyòl Ayisyen', flag: '🇭🇹', tts: 'ht-HT' },
  { code: 'ha', name: 'Hausa', native: 'Hausa', flag: '🇳🇬', tts: 'ha-NG' },
  { code: 'he', name: 'Hebrew', native: 'עברית', flag: '🇮🇱', tts: 'he-IL', rtl: true },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', flag: '🇮🇳', tts: 'hi-IN' },
  { code: 'hmn', name: 'Hmong', native: 'Hmoob', flag: '🇱🇦', tts: 'hmn' },
  { code: 'hu', name: 'Hungarian', native: 'Magyar', flag: '🇭🇺', tts: 'hu-HU' },
  { code: 'is', name: 'Icelandic', native: 'Íslenska', flag: '🇮🇸', tts: 'is-IS' },
  { code: 'ig', name: 'Igbo', native: 'Igbo', flag: '🇳🇬', tts: 'ig-NG' },
  { code: 'id', name: 'Indonesian', native: 'Bahasa Indonesia', flag: '🇮🇩', tts: 'id-ID' },
  { code: 'ga', name: 'Irish', native: 'Gaeilge', flag: '🇮🇪', tts: 'ga-IE' },
  { code: 'it', name: 'Italian', native: 'Italiano', flag: '🇮🇹', tts: 'it-IT' },
  { code: 'ja', name: 'Japanese', native: '日本語', flag: '🇯🇵', tts: 'ja-JP' },
  { code: 'jv', name: 'Javanese', native: 'Basa Jawa', flag: '🇮🇩', tts: 'jv-ID' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', flag: '🇮🇳', tts: 'kn-IN' },
  { code: 'kk', name: 'Kazakh', native: 'Қазақ', flag: '🇰🇿', tts: 'kk-KZ' },
  { code: 'km', name: 'Khmer', native: 'ខ្មែរ', flag: '🇰🇭', tts: 'km-KH' },
  { code: 'rw', name: 'Kinyarwanda', native: 'Ikinyarwanda', flag: '🇷🇼', tts: 'rw-RW' },
  { code: 'ko', name: 'Korean', native: '한국어', flag: '🇰🇷', tts: 'ko-KR' },
  { code: 'ku', name: 'Kurdish', native: 'Kurdî', flag: '🇮🇶', tts: 'ku-TR' },
  { code: 'ky', name: 'Kyrgyz', native: 'Кыргызча', flag: '🇰🇬', tts: 'ky-KG' },
  { code: 'lo', name: 'Lao', native: 'ລາວ', flag: '🇱🇦', tts: 'lo-LA' },
  { code: 'la', name: 'Latin', native: 'Latina', flag: '🏛️', tts: 'la' },
  { code: 'lv', name: 'Latvian', native: 'Latviešu', flag: '🇱🇻', tts: 'lv-LV' },
  { code: 'lt', name: 'Lithuanian', native: 'Lietuvių', flag: '🇱🇹', tts: 'lt-LT' },
  { code: 'lb', name: 'Luxembourgish', native: 'Lëtzebuergesch', flag: '🇱🇺', tts: 'lb-LU' },
  { code: 'mk', name: 'Macedonian', native: 'Македонски', flag: '🇲🇰', tts: 'mk-MK' },
  { code: 'mg', name: 'Malagasy', native: 'Malagasy', flag: '🇲🇬', tts: 'mg-MG' },
  { code: 'ms', name: 'Malay', native: 'Bahasa Melayu', flag: '🇲🇾', tts: 'ms-MY' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', flag: '🇮🇳', tts: 'ml-IN' },
  { code: 'mt', name: 'Maltese', native: 'Malti', flag: '🇲🇹', tts: 'mt-MT' },
  { code: 'mi', name: 'Maori', native: 'Māori', flag: '🇳🇿', tts: 'mi-NZ' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', flag: '🇮🇳', tts: 'mr-IN' },
  { code: 'mn', name: 'Mongolian', native: 'Монгол', flag: '🇲🇳', tts: 'mn-MN' },
  { code: 'my', name: 'Myanmar (Burmese)', native: 'မြန်မာ', flag: '🇲🇲', tts: 'my-MM' },
  { code: 'ne', name: 'Nepali', native: 'नेपाली', flag: '🇳🇵', tts: 'ne-NP' },
  { code: 'no', name: 'Norwegian', native: 'Norsk', flag: '🇳🇴', tts: 'no-NO' },
  { code: 'or', name: 'Odia (Oriya)', native: 'ଓଡ଼ିଆ', flag: '🇮🇳', tts: 'or-IN' },
  { code: 'ps', name: 'Pashto', native: 'پښتو', flag: '🇦🇫', tts: 'ps-AF', rtl: true },
  { code: 'fa', name: 'Persian (Farsi)', native: 'فارسی', flag: '🇮🇷', tts: 'fa-IR', rtl: true },
  { code: 'pl', name: 'Polish', native: 'Polski', flag: '🇵🇱', tts: 'pl-PL' },
  { code: 'pt', name: 'Portuguese', native: 'Português', flag: '🇵🇹', tts: 'pt-PT' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', flag: '🇮🇳', tts: 'pa-IN' },
  { code: 'ro', name: 'Romanian', native: 'Română', flag: '🇷🇴', tts: 'ro-RO' },
  { code: 'ru', name: 'Russian', native: 'Русский', flag: '🇷🇺', tts: 'ru-RU' },
  { code: 'sm', name: 'Samoan', native: 'Gagana Samoa', flag: '🇼🇸', tts: 'sm-WS' },
  { code: 'gd', name: 'Scots Gaelic', native: 'Gàidhlig', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', tts: 'gd-GB' },
  { code: 'sr', name: 'Serbian', native: 'Српски', flag: '🇷🇸', tts: 'sr-RS' },
  { code: 'st', name: 'Sesotho', native: 'Sesotho', flag: '🇱🇸', tts: 'st-LS' },
  { code: 'sn', name: 'Shona', native: 'chiShona', flag: '🇿🇼', tts: 'sn-ZW' },
  { code: 'sd', name: 'Sindhi', native: 'سنڌي', flag: '🇵🇰', tts: 'sd-PK', rtl: true },
  { code: 'si', name: 'Sinhala', native: 'සිංහල', flag: '🇱🇰', tts: 'si-LK' },
  { code: 'sk', name: 'Slovak', native: 'Slovenčina', flag: '🇸🇰', tts: 'sk-SK' },
  { code: 'sl', name: 'Slovenian', native: 'Slovenščina', flag: '🇸🇮', tts: 'sl-SI' },
  { code: 'so', name: 'Somali', native: 'Soomaaliga', flag: '🇸🇴', tts: 'so-SO' },
  { code: 'es', name: 'Spanish', native: 'Español', flag: '🇪🇸', tts: 'es-ES' },
  { code: 'su', name: 'Sundanese', native: 'Basa Sunda', flag: '🇮🇩', tts: 'su-ID' },
  { code: 'sw', name: 'Swahili', native: 'Kiswahili', flag: '🇰🇪', tts: 'sw-KE' },
  { code: 'sv', name: 'Swedish', native: 'Svenska', flag: '🇸🇪', tts: 'sv-SE' },
  { code: 'tg', name: 'Tajik', native: 'Тоҷикӣ', flag: '🇹🇯', tts: 'tg-TJ' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', flag: '🇮🇳', tts: 'ta-IN' },
  { code: 'tt', name: 'Tatar', native: 'Татарча', flag: '🇷🇺', tts: 'tt-RU' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', flag: '🇮🇳', tts: 'te-IN' },
  { code: 'th', name: 'Thai', native: 'ไทย', flag: '🇹🇭', tts: 'th-TH' },
  { code: 'tr', name: 'Turkish', native: 'Türkçe', flag: '🇹🇷', tts: 'tr-TR' },
  { code: 'tk', name: 'Turkmen', native: 'Türkmençe', flag: '🇹🇲', tts: 'tk-TM' },
  { code: 'uk', name: 'Ukrainian', native: 'Українська', flag: '🇺🇦', tts: 'uk-UA' },
  { code: 'ur', name: 'Urdu', native: 'اردو', flag: '🇵🇰', tts: 'ur-PK', rtl: true },
  { code: 'ug', name: 'Uyghur', native: 'ئۇيغۇرچە', flag: '🇨🇳', tts: 'ug-CN', rtl: true },
  { code: 'uz', name: 'Uzbek', native: 'Oʻzbekcha', flag: '🇺🇿', tts: 'uz-UZ' },
  { code: 'vi', name: 'Vietnamese', native: 'Tiếng Việt', flag: '🇻🇳', tts: 'vi-VN' },
  { code: 'cy', name: 'Welsh', native: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿', tts: 'cy-GB' },
  { code: 'xh', name: 'Xhosa', native: 'isiXhosa', flag: '🇿🇦', tts: 'xh-ZA' },
  { code: 'yi', name: 'Yiddish', native: 'ייִדיש', flag: '🇮🇱', tts: 'yi', rtl: true },
  { code: 'yo', name: 'Yoruba', native: 'Èdè Yorùbá', flag: '🇳🇬', tts: 'yo-NG' },
  { code: 'zu', name: 'Zulu', native: 'isiZulu', flag: '🇿🇦', tts: 'zu-ZA' }
];

/**
 * Get language object by ISO code
 */
export function getLanguage(code) {
  if (!code) return null;
  const normalized = code.toLowerCase().split('-')[0];
  return LANGUAGES.find(l => l.code === code || l.code.toLowerCase() === normalized) || {
    code,
    name: code.toUpperCase(),
    native: code.toUpperCase(),
    flag: '🌐',
    tts: code
  };
}

/**
 * Smart Client-Side Script Auto-Detection
 * Identifies language script based on Unicode character ranges
 */
export function detectLanguageByScript(text) {
  if (!text || !text.trim()) return null;
  const clean = text.trim();

  // Devanagari script (Hindi, Marathi, Nepali)
  if (/[\u0900-\u097F]/.test(clean)) return 'hi';
  // Japanese Hiragana & Katakana
  if (/[\u3040-\u309F\u30A0-\u30FF]/.test(clean)) return 'ja';
  // Korean Hangul
  if (/[\uAC00-\uD7AF\u1100-\u11FF]/.test(clean)) return 'ko';
  // Chinese Hanzi
  if (/[\u4E00-\u9FFF]/.test(clean)) return 'zh';
  // Arabic script
  if (/[\u0600-\u06FF]/.test(clean)) return 'ar';
  // Cyrillic (Russian, Ukrainian, etc.)
  if (/[\u0400-\u04FF]/.test(clean)) return 'ru';
  // Greek
  if (/[\u0370-\u03FF]/.test(clean)) return 'el';
  // Hebrew
  if (/[\u0590-\u05FF]/.test(clean)) return 'he';
  // Thai
  if (/[\u0E00-\u0E7F]/.test(clean)) return 'th';
  // Bengali
  if (/[\u0980-\u09FF]/.test(clean)) return 'bn';
  // Tamil
  if (/[\u0B80-\u0BFF]/.test(clean)) return 'ta';
  // Telugu
  if (/[\u0C00-\u0C7F]/.test(clean)) return 'te';
  // Gujarati
  if (/[\u0A80-\u0AFF]/.test(clean)) return 'gu';
  // Kannada
  if (/[\u0C80-\u0CFF]/.test(clean)) return 'kn';
  // Malayalam
  if (/[\u0D00-\u0D7F]/.test(clean)) return 'ml';
  // Punjabi / Gurmukhi
  if (/[\u0A00-\u0A7F]/.test(clean)) return 'pa';

  // Unique Latin accent markers
  if (/[éèêëçàâôûîïœæ]/i.test(clean) && !/[ñ¿¡]/i.test(clean)) {
    // Strong indicator of French
    return 'fr';
  }
  if (/[ñ¿¡áíóú]/i.test(clean)) {
    // Strong indicator of Spanish
    return 'es';
  }
  if (/[äöüß]/i.test(clean)) {
    // Strong indicator of German
    return 'de';
  }
  if (/[ãõç]/i.test(clean)) {
    // Strong indicator of Portuguese
    return 'pt';
  }

  // Common Latin word heuristic indicators
  const words = clean.toLowerCase().replace(/[.,!?;:"'()]/g, ' ').split(/\s+/).slice(0, 20);
  const frenchClues = ['le', 'la', 'les', 'des', 'est', 'sont', 'avec', 'pour', 'dans', 'un', 'une', 'bonjour', 'monde', 'merci', 'tout', 'tous', 'nous', 'vous', 'qui', 'faire'];
  const spanishClues = ['el', 'la', 'los', 'las', 'del', 'por', 'para', 'como', 'con', 'hola', 'gracias', 'mundo', 'todos', 'amigo', 'buenos', 'dias', 'este', 'esta', 'pero'];
  const germanClues = ['der', 'die', 'das', 'und', 'ist', 'mit', 'nicht', 'ein', 'eine', 'zu', 'guten', 'tag', 'welt', 'hallo', 'danke', 'sehr', 'auf', 'wir', 'sie'];
  const italianClues = ['il', 'la', 'che', 'non', 'sono', 'con', 'per', 'ciao', 'grazie', 'mondo', 'tutti', 'questo', 'come', 'bello'];
  const portugueseClues = ['o', 'a', 'os', 'as', 'com', 'para', 'bom', 'dia', 'ola', 'obrigado', 'tudo', 'mundo', 'voce', 'este'];

  const scoreFr = words.filter(w => frenchClues.includes(w)).length;
  const scoreEs = words.filter(w => spanishClues.includes(w)).length;
  const scoreDe = words.filter(w => germanClues.includes(w)).length;
  const scoreIt = words.filter(w => italianClues.includes(w)).length;
  const scorePt = words.filter(w => portugueseClues.includes(w)).length;

  const maxScore = Math.max(scoreFr, scoreEs, scoreDe, scoreIt, scorePt);
  if (maxScore >= 1) {
    if (scoreFr === maxScore) return 'fr';
    if (scoreEs === maxScore) return 'es';
    if (scoreDe === maxScore) return 'de';
    if (scoreIt === maxScore) return 'it';
    if (scorePt === maxScore) return 'pt';
  }

  return 'en';
}

/**
 * Filter languages by search query
 */
export function filterLanguages(query, includeAuto = true) {
  const q = (query || '').trim().toLowerCase();
  return LANGUAGES.filter(lang => {
    if (!includeAuto && lang.code === 'auto') return false;
    if (!q) return true;
    return (
      lang.name.toLowerCase().includes(q) ||
      lang.native.toLowerCase().includes(q) ||
      lang.code.toLowerCase().includes(q)
    );
  });
}
