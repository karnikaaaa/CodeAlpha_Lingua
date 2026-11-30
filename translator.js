/**
 * LINGUA AI - Translation Engine Architecture
 * Multi-provider translation service with automatic fallback, rate-limit resilience,
 * and smart language detection.
 */

import { detectLanguageByScript, getLanguage } from './languages.js';

/**
 * Base Translation Provider Interface
 */
class TranslationProvider {
  constructor(name) {
    this.name = name;
  }

  async translate(text, sourceLang, targetLang) {
    throw new Error('translate method must be implemented by provider');
  }
}

/**
 * MyMemory Translation API Provider
 * Docs: https://mymemory.translated.net/doc/spec.php
 */
class MyMemoryProvider extends TranslationProvider {
  constructor() {
    super('MyMemory API');
  }

  async translate(text, sourceLang, targetLang) {
    // If auto-detect is requested, attempt smart script detection first
    let actualSource = sourceLang;
    if (sourceLang === 'auto') {
      actualSource = detectLanguageByScript(text) || 'en';
    }

    // Don't translate if source and target are identical
    if (actualSource === targetLang) {
      return {
        translatedText: text,
        detectedSource: actualSource,
        provider: this.name
      };
    }

    const langPair = `${actualSource}|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(langPair)}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from MyMemory API`);
      }

      const data = await response.json();

      // Check quota or status
      if (data.responseStatus === 429 || data.quotaFinished === true) {
        throw new Error('QUOTA_LIMIT: Daily quota reached on MyMemory API');
      }

      let translated = data.responseData?.translatedText;

      // Handle common MyMemory warnings
      if (translated && translated.includes('MYMEMORY WARNING:')) {
        throw new Error('RATE_LIMITED: ' + translated);
      }

      // Check best quality match if translatedText is empty or low quality
      if (!translated && data.matches && data.matches.length > 0) {
        const best = data.matches.find(m => m.translation && m.quality > 50) || data.matches[0];
        if (best && best.translation) {
          translated = best.translation;
        }
      }

      if (!translated) {
        throw new Error('No translation returned from MyMemory API');
      }

      // Decode common HTML entities that MyMemory sometimes returns
      translated = decodeHtmlEntities(translated);

      return {
        translatedText: translated,
        detectedSource: actualSource,
        provider: this.name
      };
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }
}

/**
 * Google GTX Public Client Provider (High-reliability fallback)
 */
class GoogleGTXProvider extends TranslationProvider {
  constructor() {
    super('Google Neural Engine');
  }

  async translate(text, sourceLang, targetLang) {
    const sl = sourceLang === 'auto' ? 'auto' : sourceLang;
    const tl = targetLang;

    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${encodeURIComponent(sl)}&tl=${encodeURIComponent(tl)}&dt=t&q=${encodeURIComponent(text)}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} from Google Engine`);
      }

      const data = await response.json();
      
      // Parse Google GTX response structure: data[0] is array of segment tuples [[translated, original], ...]
      if (!data || !Array.isArray(data[0])) {
        throw new Error('Unexpected response format from Google Engine');
      }

      const translatedText = data[0].map(item => item[0]).filter(Boolean).join('');
      const detectedSource = data[2] || (sourceLang === 'auto' ? detectLanguageByScript(text) || 'en' : sourceLang);

      return {
        translatedText: translatedText || text,
        detectedSource: detectedSource,
        provider: this.name
      };
    } catch (err) {
      clearTimeout(timeout);
      throw err;
    }
  }
}

/**
 * Decode HTML entities like &quot;, &#39;, &amp;
 * Works seamlessly in both browser and headless environments
 */
function decodeHtmlEntities(str) {
  if (!str) return '';
  
  // Standard entity mappings
  const entities = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
    '&apos;': "'",
    '&#x2F;': '/',
    '&#x60;': '`',
    '&#x3D;': '='
  };

  let decoded = str.replace(/&(?:amp|lt|gt|quot|#39|apos|#x2F|#x60|#x3D);/g, match => entities[match] || match);

  // If in browser environment with document available, use textarea for comprehensive entity decoding
  if (typeof document !== 'undefined' && document.createElement) {
    try {
      const textarea = document.createElement('textarea');
      textarea.innerHTML = decoded;
      return textarea.value;
    } catch (e) {
      // Fallback to regex decoded string
    }
  }

  // Handle numerical entities like &#160; or &#x00A0;
  decoded = decoded.replace(/&#(\d+);/g, (match, dec) => String.fromCharCode(dec));
  decoded = decoded.replace(/&#x([0-9a-fA-F]+);/g, (match, hex) => String.fromCharCode(parseInt(hex, 16)));

  return decoded;
}

/**
 * Main Translation Orchestrator
 * Attempts Primary Provider (MyMemory API), then seamlessly fails over to Secondary Provider if rate-limited
 */
export class TranslationService {
  constructor() {
    this.primaryProvider = new MyMemoryProvider();
    this.fallbackProvider = new GoogleGTXProvider();
    this.currentProviderName = 'Auto (MyMemory + Google Fallback)';
  }

  /**
   * Translate text with automatic error recovery and retry logic
   */
  async translate(text, sourceLang = 'auto', targetLang = 'hi') {
    const trimmed = (text || '').trim();
    if (!trimmed) {
      throw new Error('Please enter text to translate.');
    }

    if (trimmed.length > 5000) {
      throw new Error('Character limit exceeded. Maximum 5,000 characters per translation.');
    }

    // Try primary provider first
    try {
      const result = await this.primaryProvider.translate(trimmed, sourceLang, targetLang);
      return {
        ...result,
        sourceLang,
        targetLang,
        success: true
      };
    } catch (primaryError) {
      console.warn('Primary translation provider error, falling back to secondary provider:', primaryError.message);

      // Attempt fallback provider
      try {
        const fallbackResult = await this.fallbackProvider.translate(trimmed, sourceLang, targetLang);
        return {
          ...fallbackResult,
          sourceLang,
          targetLang,
          success: true,
          fellBack: true,
          fallbackReason: primaryError.message
        };
      } catch (fallbackError) {
        console.error('All translation providers failed:', fallbackError);
        throw new Error(`Translation failed: ${fallbackError.message || 'Network connectivity error. Please check your internet connection.'}`);
      }
    }
  }
}

// Export singleton instance
export const translator = new TranslationService();
