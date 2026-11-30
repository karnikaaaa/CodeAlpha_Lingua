/**
 * LINGUA AI - LocalStorage State & Persistence Manager
 * Manages translation history, bookmarked favorites, and user preferences.
 */

const STORAGE_KEYS = {
  HISTORY: 'lingua_ai_history',
  FAVORITES: 'lingua_ai_favorites',
  THEME: 'lingua_ai_theme',
  SETTINGS: 'lingua_ai_settings'
};

const MAX_HISTORY_ITEMS = 50;

export class StorageManager {
  constructor() {
    this.history = this.load(STORAGE_KEYS.HISTORY, []);
    this.favorites = this.load(STORAGE_KEYS.FAVORITES, []);
    this.settings = this.load(STORAGE_KEYS.SETTINGS, {
      autoTranslate: false,
      speechRate: 1.0,
      soundEffects: true
    });
  }

  load(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (err) {
      console.warn(`Failed to read from localStorage (${key}):`, err);
      return fallback;
    }
  }

  save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.error(`Failed to save to localStorage (${key}):`, err);
    }
  }

  // ==================== HISTORY ====================

  /**
   * Add new item to translation history
   */
  addHistoryItem({ originalText, translatedText, sourceLang, targetLang, detectedSource, provider }) {
    if (!originalText || !translatedText) return null;

    // Avoid duplicate immediate entries
    if (this.history.length > 0) {
      const latest = this.history[0];
      if (
        latest.originalText === originalText &&
        latest.sourceLang === sourceLang &&
        latest.targetLang === targetLang
      ) {
        return latest;
      }
    }

    const item = {
      id: 'hist_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      originalText: originalText.trim(),
      translatedText: translatedText.trim(),
      sourceLang,
      targetLang,
      detectedSource: detectedSource || sourceLang,
      provider: provider || 'AI Engine',
      timestamp: Date.now(),
      isFavorite: this.isFavorite(originalText, targetLang)
    };

    this.history.unshift(item);

    // Limit history length
    if (this.history.length > MAX_HISTORY_ITEMS) {
      this.history = this.history.slice(0, MAX_HISTORY_ITEMS);
    }

    this.save(STORAGE_KEYS.HISTORY, this.history);
    return item;
  }

  getHistory() {
    return [...this.history];
  }

  deleteHistoryItem(id) {
    this.history = this.history.filter(item => item.id !== id);
    this.save(STORAGE_KEYS.HISTORY, this.history);
    return this.history;
  }

  clearHistory() {
    this.history = [];
    this.save(STORAGE_KEYS.HISTORY, this.history);
  }

  // ==================== FAVORITES ====================

  isFavorite(originalText, targetLang) {
    return this.favorites.some(
      fav => fav.originalText === originalText && fav.targetLang === targetLang
    );
  }

  toggleFavorite(item) {
    const existingIndex = this.favorites.findIndex(
      fav => fav.originalText === item.originalText && fav.targetLang === item.targetLang
    );

    let isNowFavorite = false;

    if (existingIndex >= 0) {
      this.favorites.splice(existingIndex, 1);
      isNowFavorite = false;
    } else {
      const favItem = {
        id: 'fav_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        originalText: item.originalText,
        translatedText: item.translatedText,
        sourceLang: item.sourceLang,
        targetLang: item.targetLang,
        detectedSource: item.detectedSource || item.sourceLang,
        timestamp: Date.now()
      };
      this.favorites.unshift(favItem);
      isNowFavorite = true;
    }

    this.save(STORAGE_KEYS.FAVORITES, this.favorites);

    // Update in history as well if present
    this.history = this.history.map(h => {
      if (h.originalText === item.originalText && h.targetLang === item.targetLang) {
        return { ...h, isFavorite: isNowFavorite };
      }
      return h;
    });
    this.save(STORAGE_KEYS.HISTORY, this.history);

    return isNowFavorite;
  }

  deleteFavorite(id) {
    const item = this.favorites.find(f => f.id === id);
    this.favorites = this.favorites.filter(f => f.id !== id);
    this.save(STORAGE_KEYS.FAVORITES, this.favorites);

    if (item) {
      this.history = this.history.map(h => {
        if (h.originalText === item.originalText && h.targetLang === item.targetLang) {
          return { ...h, isFavorite: false };
        }
        return h;
      });
      this.save(STORAGE_KEYS.HISTORY, this.history);
    }
  }

  clearFavorites() {
    this.favorites = [];
    this.save(STORAGE_KEYS.FAVORITES, this.favorites);
    this.history = this.history.map(h => ({ ...h, isFavorite: false }));
    this.save(STORAGE_KEYS.HISTORY, this.history);
  }

  getFavorites() {
    return [...this.favorites];
  }

  // ==================== THEME ====================

  getTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved) return saved;
    // Check OS preference
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  setTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch (e) {}
  }

  // ==================== SETTINGS ====================

  getSettings() {
    return { ...this.settings };
  }

  updateSettings(newSettings) {
    this.settings = { ...this.settings, ...newSettings };
    this.save(STORAGE_KEYS.SETTINGS, this.settings);
    return this.settings;
  }
}

export const storage = new StorageManager();
