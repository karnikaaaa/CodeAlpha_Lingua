/**
 * LINGUA AI - Web Speech Synthesis Engine
 * Provides multi-lingual text-to-speech with locale matching, voice selection,
 * playback state tracking, and cancelation.
 */

import { getLanguage } from './languages.js';

export class SpeechEngine {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.voices = [];
    this.isSpeaking = false;
    this.currentUtterance = null;
    this.onStateChange = null; // callback (speaking: boolean, targetId: string|null)

    if (this.synth) {
      this.loadVoices();
      if (typeof this.synth.onvoiceschanged !== 'undefined') {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices();
  }

  isSupported() {
    return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  }

  /**
   * Find best voice matching the language code (e.g. 'hi', 'hi-IN', 'es', 'es-ES')
   */
  getBestVoice(langCode) {
    if (!this.voices || this.voices.length === 0) {
      this.loadVoices();
    }
    if (!this.voices || this.voices.length === 0) return null;

    const langObj = getLanguage(langCode);
    const targetLocale = (langObj?.tts || langCode || 'en-US').toLowerCase();
    const primaryCode = targetLocale.split('-')[0];

    // 1. Exact locale match (e.g., 'hi-in' === 'hi-in')
    let voice = this.voices.find(v => v.lang.toLowerCase() === targetLocale);
    if (voice) return voice;

    // 2. Primary language prefix match (e.g. 'hi' matches 'hi_IN' or 'hi-IN')
    voice = this.voices.find(v => v.lang.toLowerCase().startsWith(primaryCode));
    if (voice) return voice;

    // 3. Fallback to default system voice
    return this.voices.find(v => v.default) || this.voices[0];
  }

  /**
   * Speak the given text in the specified language
   */
  speak(text, langCode, { rate = 1.0, pitch = 1.0, onStart, onEnd, onError, targetId = null } = {}) {
    if (!this.isSupported()) {
      throw new Error('Speech synthesis is not supported on this browser.');
    }

    // If currently speaking, stop previous utterance
    if (this.synth.speaking) {
      this.stop();
    }

    if (!text || !text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text.trim());
    const voice = this.getBestVoice(langCode);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      const langObj = getLanguage(langCode);
      utterance.lang = langObj?.tts || langCode || 'en-US';
    }

    utterance.rate = rate;
    utterance.pitch = pitch;

    utterance.onstart = () => {
      this.isSpeaking = true;
      this.currentUtterance = utterance;
      if (this.onStateChange) this.onStateChange(true, targetId);
      if (onStart) onStart();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onStateChange) this.onStateChange(false, targetId);
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onStateChange) this.onStateChange(false, targetId);
      if (onError) onError(e);
    };

    this.synth.speak(utterance);
  }

  /**
   * Stop any active speech
   */
  stop() {
    if (this.synth && this.synth.speaking) {
      this.synth.cancel();
      this.isSpeaking = false;
      this.currentUtterance = null;
      if (this.onStateChange) this.onStateChange(false, null);
    }
  }

  toggle(text, langCode, options = {}) {
    if (this.isSpeaking) {
      this.stop();
      return false;
    } else {
      this.speak(text, langCode, options);
      return true;
    }
  }
}

export const speechEngine = new SpeechEngine();
