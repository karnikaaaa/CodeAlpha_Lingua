/**
 * LINGUA AI - UI Utilities, Toasts, Modals & Native Interactions
 */

export class UIManager {
  constructor() {
    this.toastContainer = null;
    this.initToastContainer();
  }

  initToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    this.toastContainer = container;
  }

  /**
   * Display a modern floating toast notification
   */
  showToast({ message, type = 'info', duration = 3500, icon = null }) {
    if (!this.toastContainer) this.initToastContainer();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type} animate-slide-in`;

    const defaultIcons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    const iconStr = icon || defaultIcons[type] || 'ℹ';

    toast.innerHTML = `
      <div class="toast-icon">${iconStr}</div>
      <div class="toast-message">${escapeHtml(message)}</div>
      <button class="toast-close" aria-label="Close Notification">&times;</button>
    `;

    const closeBtn = toast.querySelector('.toast-close');
    const removeToast = () => {
      toast.classList.add('animate-slide-out');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    };

    closeBtn.addEventListener('click', removeToast);
    this.toastContainer.appendChild(toast);

    if (duration > 0) {
      setTimeout(removeToast, duration);
    }
  }

  /**
   * Copy text to clipboard with modern API and fallback
   */
  async copyToClipboard(text, successMessage = 'Copied to clipboard!') {
    if (!text || !text.trim()) {
      this.showToast({ message: 'Nothing to copy', type: 'warning' });
      return false;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers or non-https
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }

      this.showToast({ message: successMessage, type: 'success' });
      this.playChime('success');
      return true;
    } catch (err) {
      console.error('Clipboard copy error:', err);
      this.showToast({ message: 'Failed to copy text', type: 'error' });
      return false;
    }
  }

  /**
   * Share content using Web Share API or fallback to copy
   */
  async shareContent({ title, text, url }) {
    if (navigator.share) {
      try {
        await navigator.share({
          title: title || 'LINGUA AI Translation',
          text: text,
          url: url || window.location.href
        });
        this.showToast({ message: 'Shared successfully!', type: 'success' });
        return true;
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.warn('Share error:', err);
          return this.copyToClipboard(text, 'Translation copied to share!');
        }
        return false;
      }
    } else {
      return this.copyToClipboard(text, 'Web Share not supported; text copied to clipboard!');
    }
  }

  /**
   * Download text as a UTF-8 .txt file
   */
  downloadAsTxt(text, filename = 'lingua-translation.txt') {
    if (!text || !text.trim()) {
      this.showToast({ message: 'No text to download', type: 'warning' });
      return;
    }

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.showToast({ message: `Downloaded "${filename}"`, type: 'success' });
    this.playChime('pop');
  }

  /**
   * Format relative timestamp (e.g. "Just now", "5m ago", "Nov 22, 10:30 PM")
   */
  formatTimestamp(timestamp) {
    if (!timestamp) return '';
    const now = Date.now();
    const elapsedSeconds = Math.floor((now - timestamp) / 1000);

    if (elapsedSeconds < 30) return 'Just now';
    if (elapsedSeconds < 60) return `${elapsedSeconds}s ago`;

    const elapsedMinutes = Math.floor(elapsedSeconds / 60);
    if (elapsedMinutes < 60) return `${elapsedMinutes}m ago`;

    const elapsedHours = Math.floor(elapsedMinutes / 60);
    if (elapsedHours < 24) return `${elapsedHours}h ago`;

    const date = new Date(timestamp);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /**
   * Subtle Web Audio API chime sounds (Zero external sound assets required)
   */
  playChime(type = 'success') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === 'success') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(587.33, now); // D5
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'pop') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.08);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === 'swap') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.exponentialRampToValueAtTime(450, now + 0.15);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      }
    } catch (e) {
      // Audio not allowed or unsupported - silent pass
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

export const ui = new UIManager();
