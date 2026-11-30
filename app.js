/**
 * LINGUA AI - Application Coordinator & Controller
 * Glues together UI, Translation Service, Speech Synthesis, History, and Daily Word.
 */

import { LANGUAGES, POPULAR_LANGUAGES, getLanguage, filterLanguages, detectLanguageByScript } from './languages.js';
import { translator } from './translator.js';
import { storage } from './storage.js';
import { speechEngine } from './speech.js';
import { getDailyWord } from './dailyWord.js';
import { ui } from './ui.js';

// Sample texts for "Try Example" feature
const SAMPLE_TEXTS = [
  { text: "Hello! Welcome to LINGUA AI, the intelligent translation platform.", source: 'en', target: 'hi' },
  { text: "नमस्ते! कृत्रिम बुद्धिमत्ता की दुनिया में आपका स्वागत है।", source: 'hi', target: 'en' },
  { text: "La vie est un voyage plein de surprises et de belles découvertes.", source: 'fr', target: 'en' },
  { text: "Aprender un nuevo idioma abre puertas a nuevas culturas y amistades.", source: 'es', target: 'en' },
  { text: "こんにちは！世界中の人々と心を通わせましょう。", source: 'ja', target: 'en' },
  { text: "Guten Tag! Technologie verbindet Menschen über alle Grenzen hinweg.", source: 'de', target: 'en' }
];

class LinguaApp {
  constructor() {
    this.sourceLang = 'auto';
    this.targetLang = 'hi';
    this.currentTranslation = null;
    this.isTranslating = false;
    this.autoTranslateTimer = null;
    this.dailyWordOffset = 0;
    this.sampleIndex = 0;

    // Active picker modal state
    this.activePickerType = null; // 'source' or 'target'

    this.init();
  }

  init() {
    this.applyTheme(storage.getTheme());
    this.bindDOM();
    this.initLanguagePickers();
    this.renderQuickPairs();
    this.renderDailyWord();
    this.renderHistory();
    this.renderFavorites();
    this.setupSpeechListeners();
    this.bindKeyboardShortcuts();
    this.updateCharCount();
  }

  // ==================== DOM BINDING ====================

  bindDOM() {
    // Theme toggle
    this.themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (this.themeToggleBtn) {
      this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Mobile nav toggle
    this.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    this.navMenu = document.getElementById('nav-menu');
    if (this.mobileMenuBtn && this.navMenu) {
      this.mobileMenuBtn.addEventListener('click', () => {
        this.navMenu.classList.toggle('active');
        const expanded = this.navMenu.classList.contains('active');
        this.mobileMenuBtn.setAttribute('aria-expanded', expanded);
      });
      // Close mobile menu when clicking nav links
      this.navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => this.navMenu.classList.remove('active'));
      });
    }

    // Source inputs & buttons
    this.sourceTextarea = document.getElementById('source-textarea');
    this.sourceCharCount = document.getElementById('source-char-count');
    this.clearSourceBtn = document.getElementById('clear-source-btn');
    this.pasteSourceBtn = document.getElementById('paste-source-btn');
    this.sampleTextBtn = document.getElementById('sample-text-btn');
    this.listenSourceBtn = document.getElementById('listen-source-btn');

    // Language Selectors
    this.sourceLangBtn = document.getElementById('source-lang-btn');
    this.targetLangBtn = document.getElementById('target-lang-btn');
    this.swapLangBtn = document.getElementById('swap-lang-btn');

    // Action Controls
    this.translateBtn = document.getElementById('translate-btn');
    this.autoTranslateToggle = document.getElementById('auto-translate-toggle');

    // Target elements
    this.targetResultCard = document.getElementById('target-result-card');
    this.targetOutputArea = document.getElementById('target-output-area');
    this.targetEmptyState = document.getElementById('target-empty-state');
    this.targetLoadingState = document.getElementById('target-loading-state');
    this.targetCharCount = document.getElementById('target-char-count');
    this.detectedBadge = document.getElementById('detected-lang-badge');
    this.providerBadge = document.getElementById('provider-badge');

    // Target actions
    this.copyTargetBtn = document.getElementById('copy-target-btn');
    this.listenTargetBtn = document.getElementById('listen-target-btn');
    this.shareTargetBtn = document.getElementById('share-target-btn');
    this.downloadTargetBtn = document.getElementById('download-target-btn');
    this.favoriteTargetBtn = document.getElementById('favorite-target-btn');

    // History and Favorites elements
    this.historyList = document.getElementById('history-list');
    this.historyEmpty = document.getElementById('history-empty');
    this.clearHistoryBtn = document.getElementById('clear-history-btn');
    this.historySearchInput = document.getElementById('history-search-input');

    this.favoritesList = document.getElementById('favorites-list');
    this.favoritesEmpty = document.getElementById('favorites-empty');
    this.clearFavoritesBtn = document.getElementById('clear-favorites-btn');
    this.exportFavoritesBtn = document.getElementById('export-favorites-btn');

    // Modals
    this.langModal = document.getElementById('lang-modal');
    this.langModalClose = document.getElementById('lang-modal-close');
    this.langSearchInput = document.getElementById('lang-search-input');
    this.langPopularGrid = document.getElementById('lang-popular-grid');
    this.langFullList = document.getElementById('lang-full-list');

    this.shortcutsModal = document.getElementById('shortcuts-modal');
    this.shortcutsBtn = document.getElementById('shortcuts-help-btn');
    this.shortcutsModalClose = document.getElementById('shortcuts-modal-close');

    // Attach Event Listeners
    if (this.sourceTextarea) {
      this.sourceTextarea.addEventListener('input', () => {
        this.updateCharCount();
        this.handleAutoTranslate();
      });
    }

    if (this.clearSourceBtn) {
      this.clearSourceBtn.addEventListener('click', () => this.clearSource());
    }

    if (this.pasteSourceBtn) {
      this.pasteSourceBtn.addEventListener('click', () => this.pasteFromClipboard());
    }

    if (this.sampleTextBtn) {
      this.sampleTextBtn.addEventListener('click', () => this.loadSampleText());
    }

    if (this.swapLangBtn) {
      this.swapLangBtn.addEventListener('click', () => this.swapLanguages());
    }

    if (this.translateBtn) {
      this.translateBtn.addEventListener('click', () => this.executeTranslation());
    }

    if (this.autoTranslateToggle) {
      this.autoTranslateToggle.checked = storage.getSettings().autoTranslate;
      this.autoTranslateToggle.addEventListener('change', (e) => {
        storage.updateSettings({ autoTranslate: e.target.checked });
        ui.showToast({
          message: e.target.checked ? 'Auto-translation enabled' : 'Auto-translation disabled',
          type: 'info'
        });
      });
    }

    // Target Action buttons
    if (this.copyTargetBtn) {
      this.copyTargetBtn.addEventListener('click', () => {
        const text = this.targetOutputArea?.innerText;
        if (text) ui.copyToClipboard(text, 'Translation copied to clipboard!');
      });
    }

    if (this.listenSourceBtn) {
      this.listenSourceBtn.addEventListener('click', () => {
        const text = this.sourceTextarea.value.trim();
        if (!text) {
          ui.showToast({ message: 'Enter text to listen', type: 'warning' });
          return;
        }
        let lang = this.sourceLang;
        if (lang === 'auto') {
          lang = detectLanguageByScript(text) || 'en';
        }
        speechEngine.toggle(text, lang, { targetId: 'source' });
      });
    }

    if (this.listenTargetBtn) {
      this.listenTargetBtn.addEventListener('click', () => {
        const text = this.targetOutputArea?.innerText;
        if (!text || !text.trim()) {
          ui.showToast({ message: 'No translation to read aloud', type: 'warning' });
          return;
        }
        speechEngine.toggle(text, this.targetLang, { targetId: 'target' });
      });
    }

    if (this.shareTargetBtn) {
      this.shareTargetBtn.addEventListener('click', () => {
        const text = this.targetOutputArea?.innerText;
        if (text) {
          ui.shareContent({
            title: 'LINGUA AI Translation',
            text: `Original: "${this.sourceTextarea.value}"\nTranslated (${this.targetLang}): "${text}"`
          });
        }
      });
    }

    if (this.downloadTargetBtn) {
      this.downloadTargetBtn.addEventListener('click', () => {
        const text = this.targetOutputArea?.innerText;
        if (text) {
          const content = `--- LINGUA AI TRANSLATION ---
Source (${this.sourceLang}):
${this.sourceTextarea.value}

Translation (${this.targetLang}):
${text}

Provider: ${this.currentTranslation?.provider || 'AI Engine'}
Date: ${new Date().toLocaleString()}
Generated by LINGUA AI – Your World, Without Language Barriers.
`;
          ui.downloadAsTxt(content, `lingua-translation-${this.sourceLang}-to-${this.targetLang}.txt`);
        }
      });
    }

    if (this.favoriteTargetBtn) {
      this.favoriteTargetBtn.addEventListener('click', () => this.toggleCurrentFavorite());
    }

    // History controls
    if (this.clearHistoryBtn) {
      this.clearHistoryBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear your entire translation history?')) {
          storage.clearHistory();
          this.renderHistory();
          ui.showToast({ message: 'Translation history cleared', type: 'info' });
        }
      });
    }

    if (this.historySearchInput) {
      this.historySearchInput.addEventListener('input', (e) => {
        this.renderHistory(e.target.value);
      });
    }

    // Favorites controls
    if (this.clearFavoritesBtn) {
      this.clearFavoritesBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to remove all saved favorites?')) {
          storage.clearFavorites();
          this.renderFavorites();
          this.renderHistory();
          this.updateFavoriteButtonState(false);
          ui.showToast({ message: 'Favorites cleared', type: 'info' });
        }
      });
    }

    if (this.exportFavoritesBtn) {
      this.exportFavoritesBtn.addEventListener('click', () => {
        const favs = storage.getFavorites();
        if (favs.length === 0) {
          ui.showToast({ message: 'No favorites to export', type: 'warning' });
          return;
        }
        const json = JSON.stringify(favs, null, 2);
        ui.downloadAsTxt(json, 'lingua-favorites.json');
      });
    }

    // Modals
    if (this.sourceLangBtn) {
      this.sourceLangBtn.addEventListener('click', () => this.openLangModal('source'));
    }
    if (this.targetLangBtn) {
      this.targetLangBtn.addEventListener('click', () => this.openLangModal('target'));
    }
    if (this.langModalClose) {
      this.langModalClose.addEventListener('click', () => this.closeLangModal());
    }
    if (this.langModal) {
      this.langModal.addEventListener('click', (e) => {
        if (e.target === this.langModal) this.closeLangModal();
      });
    }
    if (this.langSearchInput) {
      this.langSearchInput.addEventListener('input', (e) => {
        this.renderModalLanguages(e.target.value);
      });
    }

    // Shortcuts modal
    if (this.shortcutsBtn) {
      this.shortcutsBtn.addEventListener('click', () => this.openShortcutsModal());
    }
    if (this.shortcutsModalClose) {
      this.shortcutsModalClose.addEventListener('click', () => this.closeShortcutsModal());
    }
    if (this.shortcutsModal) {
      this.shortcutsModal.addEventListener('click', (e) => {
        if (e.target === this.shortcutsModal) this.closeShortcutsModal();
      });
    }
  }

  // ==================== SPEECH LISTENERS ====================

  setupSpeechListeners() {
    speechEngine.onStateChange = (isSpeaking, targetId) => {
      if (this.listenSourceBtn) {
        if (isSpeaking && targetId === 'source') {
          this.listenSourceBtn.classList.add('speaking');
          this.listenSourceBtn.setAttribute('title', 'Stop listening');
        } else {
          this.listenSourceBtn.classList.remove('speaking');
          this.listenSourceBtn.setAttribute('title', 'Listen to source text');
        }
      }

      if (this.listenTargetBtn) {
        if (isSpeaking && targetId === 'target') {
          this.listenTargetBtn.classList.add('speaking');
          this.listenTargetBtn.setAttribute('title', 'Stop listening');
        } else {
          this.listenTargetBtn.classList.remove('speaking');
          this.listenTargetBtn.setAttribute('title', 'Listen to translated text');
        }
      }
    };
  }

  // ==================== THEME MANAGEMENT ====================

  toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    this.applyTheme(next);
    storage.setTheme(next);
    ui.showToast({
      message: `${next.charAt(0).toUpperCase() + next.slice(1)} mode enabled`,
      type: 'info'
    });
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (this.themeToggleBtn) {
      const icon = this.themeToggleBtn.querySelector('.theme-icon');
      if (icon) {
        icon.textContent = theme === 'dark' ? '☀️' : '🌙';
      }
      this.themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }
  }

  // ==================== LANGUAGE SELECTION ====================

  initLanguagePickers() {
    this.updateLanguageButtonLabels();
  }

  updateLanguageButtonLabels() {
    const src = getLanguage(this.sourceLang);
    const tgt = getLanguage(this.targetLang);

    if (this.sourceLangBtn) {
      this.sourceLangBtn.innerHTML = `
        <span class="lang-flag">${src.flag}</span>
        <span class="lang-name">${src.name}</span>
        <span class="dropdown-chevron">▼</span>
      `;
    }

    if (this.targetLangBtn) {
      this.targetLangBtn.innerHTML = `
        <span class="lang-flag">${tgt.flag}</span>
        <span class="lang-name">${tgt.name}</span>
        <span class="dropdown-chevron">▼</span>
      `;
    }
  }

  openLangModal(type) {
    this.activePickerType = type;
    const modalTitle = document.getElementById('lang-modal-title');
    if (modalTitle) {
      modalTitle.textContent = type === 'source' ? 'Select Source Language' : 'Select Target Language';
    }

    if (this.langSearchInput) {
      this.langSearchInput.value = '';
    }

    this.renderModalLanguages('');
    if (this.langModal) {
      this.langModal.classList.add('active');
      setTimeout(() => this.langSearchInput?.focus(), 150);
    }
  }

  closeLangModal() {
    if (this.langModal) {
      this.langModal.classList.remove('active');
    }
    this.activePickerType = null;
  }

  renderModalLanguages(query = '') {
    const isSource = this.activePickerType === 'source';
    const currentCode = isSource ? this.sourceLang : this.targetLang;

    // Popular section
    if (this.langPopularGrid) {
      this.langPopularGrid.innerHTML = '';
      const popularCodes = isSource ? ['auto', ...POPULAR_LANGUAGES] : POPULAR_LANGUAGES;

      popularCodes.forEach(code => {
        const lang = getLanguage(code);
        if (!lang) return;

        const btn = document.createElement('button');
        btn.className = `lang-pill-btn ${lang.code === currentCode ? 'active' : ''}`;
        btn.innerHTML = `<span class="lang-pill-flag">${lang.flag}</span><span>${lang.name}</span>`;
        btn.addEventListener('click', () => this.selectLanguage(lang.code));
        this.langPopularGrid.appendChild(btn);
      });
    }

    // Full list
    if (this.langFullList) {
      this.langFullList.innerHTML = '';
      const list = filterLanguages(query, isSource);

      if (list.length === 0) {
        this.langFullList.innerHTML = `<div class="lang-no-match">No languages matching "${query}"</div>`;
        return;
      }

      list.forEach(lang => {
        const item = document.createElement('div');
        item.className = `lang-list-item ${lang.code === currentCode ? 'active' : ''}`;
        item.innerHTML = `
          <div class="lang-item-main">
            <span class="lang-item-flag">${lang.flag}</span>
            <span class="lang-item-name">${lang.name}</span>
            <span class="lang-item-native">(${lang.native})</span>
          </div>
          <span class="lang-item-code">${lang.code.toUpperCase()}</span>
        `;
        item.addEventListener('click', () => this.selectLanguage(lang.code));
        this.langFullList.appendChild(item);
      });
    }
  }

  selectLanguage(code) {
    if (this.activePickerType === 'source') {
      this.sourceLang = code;
    } else {
      if (code === 'auto') {
        ui.showToast({ message: 'Target language cannot be auto-detect', type: 'warning' });
        return;
      }
      this.targetLang = code;
    }

    this.updateLanguageButtonLabels();
    this.closeLangModal();
    ui.playChime('pop');

    // Re-translate if text is present
    if (this.sourceTextarea.value.trim()) {
      this.executeTranslation();
    }
  }

  swapLanguages() {
    if (this.sourceLang === 'auto') {
      // If source was auto, resolve actual detected source or default to en
      const detected = this.currentTranslation?.detectedSource || detectLanguageByScript(this.sourceTextarea.value) || 'en';
      this.sourceLang = this.targetLang;
      this.targetLang = detected;
    } else {
      const tempLang = this.sourceLang;
      this.sourceLang = this.targetLang;
      this.targetLang = tempLang;
    }

    // Swap text values
    const currentSourceText = this.sourceTextarea.value;
    const currentTargetText = this.targetOutputArea?.innerText || '';

    if (currentTargetText.trim()) {
      this.sourceTextarea.value = currentTargetText;
    }

    // Animate swap button
    if (this.swapLangBtn) {
      this.swapLangBtn.classList.add('rotate-swap');
      setTimeout(() => this.swapLangBtn.classList.remove('rotate-swap'), 400);
    }

    this.updateLanguageButtonLabels();
    this.updateCharCount();
    ui.playChime('swap');

    if (this.sourceTextarea.value.trim()) {
      this.executeTranslation();
    }
  }

  // ==================== QUICK SHORTCUTS ====================

  renderQuickPairs() {
    const container = document.getElementById('quick-pairs-container');
    if (!container) return;

    const PAIRS = [
      { name: 'English → Hindi', from: 'en', to: 'hi', flag1: '🇺🇸', flag2: '🇮🇳' },
      { name: 'Hindi → English', from: 'hi', to: 'en', flag1: '🇮🇳', flag2: '🇺🇸' },
      { name: 'English → Spanish', from: 'en', to: 'es', flag1: '🇺🇸', flag2: '🇪🇸' },
      { name: 'English → French', from: 'en', to: 'fr', flag1: '🇺🇸', flag2: '🇫🇷' },
      { name: 'English → Japanese', from: 'en', to: 'ja', flag1: '🇺🇸', flag2: '🇯🇵' },
      { name: 'English → German', from: 'en', to: 'de', flag1: '🇺🇸', flag2: '🇩🇪' }
    ];

    container.innerHTML = '';
    PAIRS.forEach(pair => {
      const btn = document.createElement('button');
      btn.className = 'quick-pair-pill';
      btn.innerHTML = `<span>${pair.flag1} ${pair.flag2}</span> <span>${pair.name}</span>`;
      btn.addEventListener('click', () => {
        this.sourceLang = pair.from;
        this.targetLang = pair.to;
        this.updateLanguageButtonLabels();
        ui.showToast({ message: `Language set to ${pair.name}`, type: 'info' });
        ui.playChime('pop');
        if (this.sourceTextarea.value.trim()) {
          this.executeTranslation();
        }
      });
      container.appendChild(btn);
    });
  }

  // ==================== CORE TRANSLATION FLOW ====================

  async executeTranslation() {
    const text = this.sourceTextarea.value.trim();

    if (!text) {
      ui.showToast({ message: 'Please enter some text to translate', type: 'warning' });
      this.sourceTextarea.focus();
      return;
    }

    if (this.isTranslating) return;
    this.isTranslating = true;

    this.setLoadingState(true);

    try {
      const result = await translator.translate(text, this.sourceLang, this.targetLang);
      this.currentTranslation = result;
      this.displayTranslationResult(result);

      // Save to history
      const histItem = storage.addHistoryItem({
        originalText: text,
        translatedText: result.translatedText,
        sourceLang: this.sourceLang,
        targetLang: this.targetLang,
        detectedSource: result.detectedSource,
        provider: result.provider
      });

      this.renderHistory();
      this.updateFavoriteButtonState(histItem ? histItem.isFavorite : false);

      ui.playChime('success');
    } catch (err) {
      console.error('Translation execution error:', err);
      ui.showToast({
        message: err.message || 'Translation failed. Please try again.',
        type: 'error',
        duration: 5000
      });
      this.displayErrorState(err.message);
    } finally {
      this.isTranslating = false;
      this.setLoadingState(false);
    }
  }

  setLoadingState(isLoading) {
    if (this.translateBtn) {
      this.translateBtn.disabled = isLoading;
      const label = this.translateBtn.querySelector('.btn-label');
      const spinner = this.translateBtn.querySelector('.btn-spinner');
      if (label && spinner) {
        label.style.display = isLoading ? 'none' : 'inline-flex';
        spinner.style.display = isLoading ? 'inline-block' : 'none';
      }
    }

    if (this.targetEmptyState && this.targetLoadingState && this.targetOutputArea) {
      if (isLoading) {
        this.targetEmptyState.style.display = 'none';
        this.targetLoadingState.style.display = 'flex';
        this.targetOutputArea.style.display = 'none';
      }
    }
  }

  displayTranslationResult(result) {
    if (this.targetEmptyState) this.targetEmptyState.style.display = 'none';
    if (this.targetLoadingState) this.targetLoadingState.style.display = 'none';
    if (this.targetOutputArea) {
      this.targetOutputArea.style.display = 'block';
      this.targetOutputArea.innerText = result.translatedText;
    }

    if (this.targetCharCount) {
      this.targetCharCount.textContent = `${result.translatedText.length} characters`;
    }

    // Detected language badge
    if (this.detectedBadge) {
      if (this.sourceLang === 'auto' && result.detectedSource) {
        const detectedObj = getLanguage(result.detectedSource);
        this.detectedBadge.style.display = 'inline-flex';
        this.detectedBadge.innerHTML = `<span>✨ Auto-detected: ${detectedObj.flag} ${detectedObj.name}</span>`;
      } else {
        this.detectedBadge.style.display = 'none';
      }
    }

    // Provider badge
    if (this.providerBadge) {
      this.providerBadge.style.display = 'inline-flex';
      this.providerBadge.textContent = result.fellBack 
        ? `Fallback Engine: ${result.provider}` 
        : `Engine: ${result.provider}`;
    }
  }

  displayErrorState(errorMessage) {
    if (this.targetEmptyState) this.targetEmptyState.style.display = 'none';
    if (this.targetLoadingState) this.targetLoadingState.style.display = 'none';
    if (this.targetOutputArea) {
      this.targetOutputArea.style.display = 'block';
      this.targetOutputArea.innerHTML = `
        <div class="translation-error-banner">
          <span class="error-icon">⚠️</span>
          <div class="error-text">
            <strong>Translation could not be completed</strong>
            <p>${errorMessage}</p>
          </div>
          <button class="retry-btn" id="error-retry-btn">Retry</button>
        </div>
      `;
      const retryBtn = document.getElementById('error-retry-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => this.executeTranslation());
      }
    }
  }

  handleAutoTranslate() {
    const isAuto = storage.getSettings().autoTranslate;
    if (!isAuto) return;

    clearTimeout(this.autoTranslateTimer);
    const text = this.sourceTextarea.value.trim();
    if (!text) return;

    this.autoTranslateTimer = setTimeout(() => {
      this.executeTranslation();
    }, 850);
  }

  // ==================== SOURCE HELPERS ====================

  updateCharCount() {
    const count = this.sourceTextarea.value.length;
    if (this.sourceCharCount) {
      this.sourceCharCount.textContent = `${count} / 5,000`;
      if (count > 4800) {
        this.sourceCharCount.classList.add('char-warning');
      } else {
        this.sourceCharCount.classList.remove('char-warning');
      }
    }
  }

  clearSource() {
    this.sourceTextarea.value = '';
    this.updateCharCount();
    if (this.targetOutputArea) this.targetOutputArea.innerText = '';
    if (this.targetEmptyState) this.targetEmptyState.style.display = 'flex';
    if (this.targetOutputArea) this.targetOutputArea.style.display = 'none';
    if (this.detectedBadge) this.detectedBadge.style.display = 'none';
    if (this.providerBadge) this.providerBadge.style.display = 'none';
    if (this.targetCharCount) this.targetCharCount.textContent = '0 characters';
    speechEngine.stop();
    ui.showToast({ message: 'Workspace cleared', type: 'info' });
    this.sourceTextarea.focus();
  }

  async pasteFromClipboard() {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          this.sourceTextarea.value = text;
          this.updateCharCount();
          ui.showToast({ message: 'Pasted from clipboard!', type: 'success' });
          this.sourceTextarea.focus();
          if (storage.getSettings().autoTranslate) {
            this.executeTranslation();
          }
        } else {
          ui.showToast({ message: 'Clipboard is empty', type: 'warning' });
        }
      } else {
        ui.showToast({ message: 'Clipboard access not supported in this browser', type: 'warning' });
      }
    } catch (err) {
      console.warn('Clipboard read denied:', err);
      ui.showToast({ message: 'Could not read clipboard. Please press Ctrl+V', type: 'info' });
    }
  }

  loadSampleText() {
    const sample = SAMPLE_TEXTS[this.sampleIndex % SAMPLE_TEXTS.length];
    this.sampleIndex++;

    this.sourceTextarea.value = sample.text;
    this.sourceLang = sample.source;
    this.targetLang = sample.target;

    this.updateLanguageButtonLabels();
    this.updateCharCount();
    ui.showToast({ message: 'Sample phrase loaded!', type: 'info' });
    this.executeTranslation();
  }

  // ==================== FAVORITES ====================

  toggleCurrentFavorite() {
    const sourceText = this.sourceTextarea.value.trim();
    const targetText = this.targetOutputArea?.innerText.trim();

    if (!sourceText || !targetText) {
      ui.showToast({ message: 'Translate something first to favorite it', type: 'warning' });
      return;
    }

    const item = {
      originalText: sourceText,
      translatedText: targetText,
      sourceLang: this.sourceLang,
      targetLang: this.targetLang,
      detectedSource: this.currentTranslation?.detectedSource || this.sourceLang
    };

    const isFav = storage.toggleFavorite(item);
    this.updateFavoriteButtonState(isFav);
    this.renderFavorites();
    this.renderHistory();

    ui.showToast({
      message: isFav ? 'Added to Favorites!' : 'Removed from Favorites',
      type: isFav ? 'success' : 'info'
    });
    ui.playChime(isFav ? 'pop' : 'swap');
  }

  updateFavoriteButtonState(isFavorite) {
    if (!this.favoriteTargetBtn) return;
    if (isFavorite) {
      this.favoriteTargetBtn.classList.add('active');
      this.favoriteTargetBtn.setAttribute('title', 'Remove from Favorites');
    } else {
      this.favoriteTargetBtn.classList.remove('active');
      this.favoriteTargetBtn.setAttribute('title', 'Add to Favorites');
    }
  }

  // ==================== HISTORY RENDERING ====================

  renderHistory(filterText = '') {
    if (!this.historyList) return;

    let history = storage.getHistory();
    if (filterText && filterText.trim()) {
      const q = filterText.toLowerCase();
      history = history.filter(
        h => h.originalText.toLowerCase().includes(q) || h.translatedText.toLowerCase().includes(q)
      );
    }

    if (history.length === 0) {
      if (this.historyEmpty) this.historyEmpty.style.display = 'block';
      this.historyList.innerHTML = '';
      return;
    }

    if (this.historyEmpty) this.historyEmpty.style.display = 'none';
    this.historyList.innerHTML = '';

    history.forEach(item => {
      const srcLang = getLanguage(item.sourceLang);
      const tgtLang = getLanguage(item.targetLang);

      const card = document.createElement('div');
      card.className = 'history-card';
      card.innerHTML = `
        <div class="history-card-header">
          <div class="history-lang-tags">
            <span class="history-lang-badge">${srcLang.flag} ${srcLang.name}</span>
            <span class="history-arrow">→</span>
            <span class="history-lang-badge">${tgtLang.flag} ${tgtLang.name}</span>
          </div>
          <div class="history-meta">
            <span class="history-time">${ui.formatTimestamp(item.timestamp)}</span>
            <button class="history-action-btn fav-toggle-btn ${item.isFavorite ? 'active' : ''}" title="Favorite" aria-label="Favorite">
              ★
            </button>
            <button class="history-action-btn delete-hist-btn" title="Delete" aria-label="Delete">
              🗑
            </button>
          </div>
        </div>

        <div class="history-card-body">
          <p class="history-source-text">${escapeHtml(item.originalText)}</p>
          <p class="history-translated-text">${escapeHtml(item.translatedText)}</p>
        </div>

        <div class="history-card-footer">
          <button class="history-reuse-btn">
            <span>↺ Use Translation</span>
          </button>
          <div class="history-footer-actions">
            <button class="history-small-btn copy-hist-btn" title="Copy translated text">📋 Copy</button>
            <button class="history-small-btn listen-hist-btn" title="Listen">🔊 Listen</button>
          </div>
        </div>
      `;

      // Event: Reuse
      card.querySelector('.history-reuse-btn').addEventListener('click', () => {
        this.sourceTextarea.value = item.originalText;
        this.sourceLang = item.sourceLang;
        this.targetLang = item.targetLang;
        this.updateLanguageButtonLabels();
        this.updateCharCount();

        if (this.targetOutputArea) {
          this.targetOutputArea.style.display = 'block';
          this.targetOutputArea.innerText = item.translatedText;
        }
        if (this.targetEmptyState) this.targetEmptyState.style.display = 'none';

        this.updateFavoriteButtonState(item.isFavorite);
        ui.showToast({ message: 'Loaded into translator', type: 'info' });

        // Scroll to translator
        document.getElementById('translator-workspace')?.scrollIntoView({ behavior: 'smooth' });
      });

      // Event: Favorite
      card.querySelector('.fav-toggle-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const isFav = storage.toggleFavorite(item);
        this.renderFavorites();
        this.renderHistory(this.historySearchInput?.value || '');
        ui.showToast({
          message: isFav ? 'Added to Favorites' : 'Removed from Favorites',
          type: isFav ? 'success' : 'info'
        });
      });

      // Event: Delete
      card.querySelector('.delete-hist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        storage.deleteHistoryItem(item.id);
        this.renderHistory(this.historySearchInput?.value || '');
        ui.showToast({ message: 'Entry removed from history', type: 'info' });
      });

      // Event: Copy
      card.querySelector('.copy-hist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        ui.copyToClipboard(item.translatedText);
      });

      // Event: Listen
      card.querySelector('.listen-hist-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        speechEngine.speak(item.translatedText, item.targetLang);
      });

      this.historyList.appendChild(card);
    });
  }

  // ==================== FAVORITES RENDERING ====================

  renderFavorites() {
    if (!this.favoritesList) return;

    const favorites = storage.getFavorites();

    if (favorites.length === 0) {
      if (this.favoritesEmpty) this.favoritesEmpty.style.display = 'block';
      this.favoritesList.innerHTML = '';
      return;
    }

    if (this.favoritesEmpty) this.favoritesEmpty.style.display = 'none';
    this.favoritesList.innerHTML = '';

    favorites.forEach(item => {
      const srcLang = getLanguage(item.sourceLang);
      const tgtLang = getLanguage(item.targetLang);

      const card = document.createElement('div');
      card.className = 'favorite-card';
      card.innerHTML = `
        <div class="favorite-card-header">
          <div class="fav-lang-badge">
            ${srcLang.flag} ${srcLang.name} → ${tgtLang.flag} ${tgtLang.name}
          </div>
          <button class="remove-fav-btn" title="Remove Favorite" aria-label="Remove Favorite">✕</button>
        </div>
        <p class="fav-original">${escapeHtml(item.originalText)}</p>
        <p class="fav-translation">${escapeHtml(item.translatedText)}</p>
        <div class="fav-actions">
          <button class="fav-use-btn">↺ Load in Translator</button>
          <button class="fav-copy-btn">📋 Copy</button>
          <button class="fav-listen-btn">🔊 Listen</button>
        </div>
      `;

      card.querySelector('.fav-use-btn').addEventListener('click', () => {
        this.sourceTextarea.value = item.originalText;
        this.sourceLang = item.sourceLang;
        this.targetLang = item.targetLang;
        this.updateLanguageButtonLabels();
        this.updateCharCount();

        if (this.targetOutputArea) {
          this.targetOutputArea.style.display = 'block';
          this.targetOutputArea.innerText = item.translatedText;
        }
        if (this.targetEmptyState) this.targetEmptyState.style.display = 'none';
        this.updateFavoriteButtonState(true);

        document.getElementById('translator-workspace')?.scrollIntoView({ behavior: 'smooth' });
        ui.showToast({ message: 'Loaded favorite into translator', type: 'info' });
      });

      card.querySelector('.remove-fav-btn').addEventListener('click', () => {
        storage.deleteFavorite(item.id);
        this.renderFavorites();
        this.renderHistory();
        if (this.sourceTextarea.value === item.originalText) {
          this.updateFavoriteButtonState(false);
        }
        ui.showToast({ message: 'Removed from favorites', type: 'info' });
      });

      card.querySelector('.fav-copy-btn').addEventListener('click', () => {
        ui.copyToClipboard(item.translatedText);
      });

      card.querySelector('.fav-listen-btn').addEventListener('click', () => {
        speechEngine.speak(item.translatedText, item.targetLang);
      });

      this.favoritesList.appendChild(card);
    });
  }

  // ==================== DAILY WORD ====================

  renderDailyWord() {
    const card = document.getElementById('daily-word-card');
    if (!card) return;

    const wordData = getDailyWord(this.dailyWordOffset);

    card.innerHTML = `
      <div class="daily-word-header">
        <div class="daily-word-tag">
          <span class="sparkle-icon">✨</span>
          <span>WORD OF THE DAY</span>
        </div>
        <div class="daily-word-lang">
          <span class="daily-word-flag">${wordData.flag}</span>
          <span class="daily-word-lang-name">${wordData.langName}</span>
        </div>
      </div>

      <div class="daily-word-body">
        <div class="daily-word-main">
          <h3 class="daily-word-title">${wordData.word}</h3>
          <span class="daily-word-phonetic">/${wordData.phonetic}/</span>
          <span class="daily-word-pos">${wordData.partOfSpeech}</span>
        </div>

        <p class="daily-word-meaning">${wordData.meaning}</p>

        <div class="daily-word-example-box">
          <p class="daily-word-example">"${wordData.example}"</p>
          <p class="daily-word-translation">💡 ${wordData.translation}</p>
        </div>
      </div>

      <div class="daily-word-footer">
        <div class="daily-word-actions">
          <button class="daily-btn" id="listen-daily-word-btn" title="Pronounce word">
            <span>🔊 Pronounce</span>
          </button>
          <button class="daily-btn" id="translate-daily-word-btn" title="Translate this word">
            <span>🚀 Explore in Translator</span>
          </button>
        </div>
        <button class="daily-shuffle-btn" id="next-daily-word-btn" title="Explore next word">
          <span>Explore Next ↻</span>
        </button>
      </div>
    `;

    // Event: Listen
    const listenBtn = card.querySelector('#listen-daily-word-btn');
    if (listenBtn) {
      listenBtn.addEventListener('click', () => {
        const cleanWord = wordData.word.replace(/\(.*?\)/g, '').trim();
        speechEngine.speak(cleanWord, wordData.langCode);
      });
    }

    // Event: Explore in Translator
    const transBtn = card.querySelector('#translate-daily-word-btn');
    if (transBtn) {
      transBtn.addEventListener('click', () => {
        this.sourceTextarea.value = wordData.example;
        this.sourceLang = wordData.langCode;
        this.targetLang = 'en';
        this.updateLanguageButtonLabels();
        this.updateCharCount();
        this.executeTranslation();
        document.getElementById('translator-workspace')?.scrollIntoView({ behavior: 'smooth' });
        ui.showToast({ message: 'Loaded word sentence into translator', type: 'info' });
      });
    }

    // Event: Next word
    const nextBtn = card.querySelector('#next-daily-word-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.dailyWordOffset++;
        this.renderDailyWord();
        ui.playChime('pop');
      });
    }
  }

  // ==================== KEYBOARD SHORTCUTS ====================

  bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // Escape: Close active modals
      if (e.key === 'Escape') {
        if (this.langModal?.classList.contains('active')) {
          this.closeLangModal();
          e.preventDefault();
        }
        if (this.shortcutsModal?.classList.contains('active')) {
          this.closeShortcutsModal();
          e.preventDefault();
        }
        speechEngine.stop();
        return;
      }

      // Ctrl + Enter (or Cmd + Enter): Translate
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        this.executeTranslation();
        return;
      }

      // Ctrl + Shift + C: Copy translation
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        const text = this.targetOutputArea?.innerText;
        if (text) {
          ui.copyToClipboard(text, 'Translation copied to clipboard!');
        }
        return;
      }

      // Ctrl + Shift + X: Swap languages
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'X' || e.key === 'x')) {
        e.preventDefault();
        this.swapLanguages();
        return;
      }
    });
  }

  openShortcutsModal() {
    if (this.shortcutsModal) {
      this.shortcutsModal.classList.add('active');
    }
  }

  closeShortcutsModal() {
    if (this.shortcutsModal) {
      this.shortcutsModal.classList.remove('active');
    }
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[m]);
}

// Bootstrap application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.linguaApp = new LinguaApp();
});
