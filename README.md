# 🌐 LINGUA AI – Your World, Without Language Barriers

> A modern, responsive, and intelligent AI-powered Language Translation Web Application designed for students, travellers, creators, and global communicators.

![LINGUA AI Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Languages](https://img.shields.io/badge/Languages-100%2B%20Supported-indigo)
![Deployment](https://img.shields.io/badge/Deploy-GitHub%20Pages%20Ready-blue)
![License](https://img.shields.io/badge/License-MIT-purple)

---

## 📖 1. Project Overview

**LINGUA AI** is a premium, client-side translation application engineered to break down linguistic barriers effortlessly. Built with clean, modern web standards and an elegant SaaS interface (inspired by modern productivity platforms like DeepL and Raycast), LINGUA AI allows users to translate text across more than 100 world languages in sub-seconds.

Unlike generic translation tools, LINGUA AI provides a rich, cohesive experience:
- **Zero Configuration**: No paid accounts, no secret API keys, and no heavy backend infrastructure required.
- **Smart Resilient Architecture**: Seamless primary translation powered by the free **MyMemory Translation API** with automatic, invisible failover to a secondary neural translation engine for zero downtime.
- **Complete Client-Side Privacy**: Translation history and bookmarked favorites reside entirely within your browser's `LocalStorage`.
- **100% GitHub Pages Compatible**: Zero build steps required—clone and deploy instantly.

---

## ✨ 2. Key Features

### 🔤 Core Translation Engine
- **100+ World Languages**: Supports English, Hindi, Spanish, French, German, Japanese, Korean, Chinese, Arabic, Russian, Portuguese, Italian, and 90+ additional languages with official ISO codes, native scripts, and flag emojis.
- **Smart Auto-Detection**: Automatically detects input scripts (Devanagari, Kanji, Hangul, Arabic, Cyrillic, Greek, Latin heuristics) and sets source language flags in real-time.
- **Dynamic Language Swap**: One-click language swapping with a smooth 180° rotation animation and text preservation.
- **Character Counter & Limits**: Live character counter with visual warning thresholds up to 5,000 characters.

### 🎙️ Speech & Accessibility
- **Realistic Voice Output (TTS)**: Built-in text-to-speech using the native Web Speech Synthesis API. Automatically matches regional voice accents (`hi-IN`, `en-US`, `es-ES`, `ja-JP`, etc.) with visual waveform pulse state and stop/cancel support.
- **One-Click Clipboard Actions**: Fast copy-to-clipboard for both source and translated text with animated toast confirmations.
- **Paste from Clipboard**: Instant paste button with clipboard permission handling.
- **Sample Text Generator**: "Try Example" button cycling through diverse international phrases to test the application immediately.

### 💾 Persistence & Organization
- **Translation History**: Automatically records previous translations with source and target language tags, relative timestamps, and one-click reuse or deletion.
- **Searchable History**: Instant client-side filtering through previous translations.
- **Bookmarked Favorites**: Star important translations to keep them permanently in a dedicated Favorites tab.
- **Export Capabilities**: Export saved favorites as formatted JSON or download any single translation as a clean `.txt` document.

### 🎨 Premium UI/UX & Interactivity
- **Theme Engine**: Seamless toggle between Modern Light Mode and High-Contrast Dark Mode (`#0B0F19` / `#111827`) with automatic OS preference detection.
- **Quick Language Shortcuts**: One-tap access to popular language pairs (English ↔ Hindi, English ↔ Spanish, English ↔ French, English ↔ Japanese, English ↔ German).
- **Daily Word of the Day**: Curated cultural vocabulary highlighting untranslatable concepts (*Ikigai*, *Saudade*, *Fernweh*, *Jugaad*, *Komorebi*, *Sobremesa*, *Ubuntu*, *Meraki*) with pronunciation, meaning, and a button to explore it in the translator.
- **Keyboard Shortcuts**:
  - `Ctrl + Enter` (or `Cmd + Enter`): Translate text
  - `Ctrl + Shift + C`: Copy translation
  - `Ctrl + Shift + X`: Swap languages
  - `Escape`: Close modals and stop speech playback
- **Responsive Layout**: Designed mobile-first, ensuring an intuitive experience on mobile phones, tablets, laptops, and ultra-wide screens.

---

## 🛠️ 3. Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **HTML5 (Semantic)** | Accessible structure, OpenGraph meta tags, ARIA attributes |
| **CSS3 (Modern Grid & Flexbox)** | CSS custom properties, glassmorphism, responsive breakpoints, keyframe animations |
| **JavaScript (ES6+ Modules)** | Clean, modular architecture with separation of concerns |
| **Web Speech API** | Client-side Text-to-Speech synthesis |
| **LocalStorage API** | Browser-persisted history, favorites, and theme settings |
| **MyMemory API** | Primary free machine translation service |
| **Google Client GTX** | High-reliability fallback translation provider |
| **Web Audio API** | Synthetic audio chimes for subtle feedback without external audio files |

---

## 📂 4. Project Folder Structure

```
lingua-ai/
├── index.html              # Main HTML5 application shell & accessible structure
├── test-runner.mjs         # Automated Node.js integration test script
├── README.md               # Comprehensive project documentation
├── css/
│   ├── style.css           # Design tokens, CSS variables (light/dark), resets, typography
│   ├── components.css      # Header, Hero, Workspace, Cards, Modals, Daily Word, Toasts
│   └── responsive.css      # Fluid responsive breakpoints for mobile, tablet, and desktop
├── js/
│   ├── app.js              # Main application coordinator and event binder
│   ├── languages.js        # 100+ language database, ISO codes, flags & script detection
│   ├── translator.js       # Multi-provider translation service with automatic fallback
│   ├── storage.js          # LocalStorage manager (History, Favorites, Preferences)
│   ├── speech.js           # Web Speech Synthesis API wrapper with voice matching
│   ├── dailyWord.js        # Curated daily multilingual vocabulary dataset
│   └── ui.js               # Toast notifications, modal management, clipboard & chimes
└── assets/
    └── favicon.svg         # SVG gradient favicon with vector glyph
```

---

## 🚀 5. How to Run Locally

Because LINGUA AI is built with modern, zero-dependency web standards, you can run it locally in seconds with **any** method below:

### Option A: VS Code Live Server (Easiest)
1. Open the `lingua-ai` folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and click **"Open with Live Server"**.
4. The application will open automatically at `http://127.0.0.1:5500`.

### Option B: Python HTTP Server (Built-in)
If you have Python installed:
```bash
# Navigate to project folder
cd lingua-ai

# Python 3
python -m http.server 3000
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Option C: Node.js (npx serve)
If you have Node.js installed:
```bash
cd lingua-ai
npx serve .
```

### Option D: Run Automated Integration Tests
Verify API connectivity, translation accuracy, auto-detection, and datasets:
```bash
node test-runner.mjs
```

---

## 📤 6. Uploading to GitHub

Follow these simple steps to push the project to your GitHub account:

### Step 1: Create a New Repository on GitHub
1. Log in to [GitHub](https://github.com).
2. Click the **+** (plus icon) in the top-right corner and select **New repository**.
3. Name your repository (e.g., `lingua-ai` or `lingua-ai-translator`).
4. Set visibility to **Public**.
5. Leave "Add a README file" **unchecked** (we already have a complete one).
6. Click **Create repository**.

### Step 2: Initialize Git and Push from Your Terminal
Open PowerShell, Command Prompt, or Terminal in your project directory:

```bash
# 1. Navigate to the lingua-ai folder
cd path/to/lingua-ai

# 2. Initialize git repository
git init

# 3. Add all files to staging
git add .

# 4. Commit the changes
git commit -m "feat: complete initial release of LINGUA AI"

# 5. Rename branch to main
git branch -M main

# 6. Link to your GitHub repository (replace with your actual GitHub repo URL)
git remote add origin https://github.com/<YOUR-USERNAME>/lingua-ai.git

# 7. Push the code to GitHub
git push -u origin main
```

---

## 🌍 7. Deploying to GitHub Pages (Free Hosting)

GitHub Pages hosts static websites directly from your GitHub repository for free:

1. Go to your repository on GitHub (`https://github.com/<YOUR-USERNAME>/lingua-ai`).
2. Click on the **Settings** tab (gear icon at the top).
3. In the left sidebar, click on **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   - **Source**: Select `Deploy from a branch`.
   - **Branch**: Select `main`.
   - **Folder**: Select `/ (root)`.
5. Click **Save**.
6. Wait 1 to 2 minutes. Refresh the page, and GitHub will provide your live URL:
   ```
   https://<YOUR-USERNAME>.github.io/lingua-ai/
   ```
7. Open the URL in any browser—your application is now live on the internet!

---

## 🔌 8. API Information & Resilience Architecture

### Primary Translation Provider
- **Provider**: [MyMemory Translation API](https://mymemory.translated.net/doc/spec.php)
- **Endpoint**: `https://api.mymemory.translated.net/get?q={TEXT}&langpair={SOURCE}|{TARGET}`
- **Authentication**: Free public tier, zero API keys required.
- **Quota**: 5,000 words/day for unauthenticated public requests.

### Automatic Fallback Provider
- **Provider**: Google Client GTX Engine
- **Endpoint**: `https://translate.googleapis.com/translate_a/single?client=gtx&sl={SOURCE}&tl={TARGET}&dt=t&q={TEXT}`
- **Behavior**: If MyMemory reaches its rate limit, returns a 429 response, or encounters a network hiccup, LINGUA AI automatically routes the request to the secondary engine in milliseconds without user interruption. A subtle badge displays which engine handled the translation.

### Extensibility (Adding New Providers)
To integrate a custom translation API (such as OpenAI, Gemini, or DeepL), simply subclass `TranslationProvider` in `js/translator.js`:

```javascript
class CustomProvider extends TranslationProvider {
  constructor() {
    super('Custom API');
  }

  async translate(text, sourceLang, targetLang) {
    const res = await fetch('YOUR_API_ENDPOINT', { ... });
    const data = await res.json();
    return {
      translatedText: data.translated,
      detectedSource: data.detected || sourceLang,
      provider: this.name
    };
  }
}
```

---

## ⌨️ 9. Keyboard Shortcuts Reference

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + Enter` / `⌘ + Enter` | Translate input text |
| `Ctrl + Shift + C` / `⌘ + Shift + C` | Copy translated result |
| `Ctrl + Shift + X` / `⌘ + Shift + X` | Swap source & target languages |
| `Escape` | Close active dialogs / Stop voice playback |

---

## 💡 10. Demonstration Guide for Evaluations / Interviews

When presenting this project during an internship or portfolio review, highlight these technical and UX details:

1. **Architecture & Clean Code**: Point out the modular structure in `js/` with single-responsibility modules (`translator.js`, `storage.js`, `speech.js`, `languages.js`, `dailyWord.js`, `ui.js`).
2. **Resilience Pattern**: Explain the adapter and fallback pattern implemented in `translator.js` that guarantees translations never break even if a free public API experiences temporary downtime.
3. **Smart Script Auto-Detection**: Show how typing in Devanagari (`नमस्ते`), Japanese (`こんにちは`), or Spanish (`¿Cómo estás?`) is instantly detected via Unicode ranges and heuristics.
4. **Client-Side Speech Synthesis**: Demonstrate the pronunciation button and explain how language locales are dynamically mapped to browser voices.
5. **Zero-Build GitHub Pages Compatibility**: Explain that pure ES6 modules allow the app to be deployed without compiling, bundling, or node build dependencies, ensuring longevity and ease of maintenance.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE) — free to use, modify, and distribute for educational and commercial purposes.

Made with ❤️ for a connected world.
