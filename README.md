# Blind Typing Tutor ⌨️

<div align="center">

![Blind Typing Tutor](https://img.shields.io/badge/Blind%20Typing%20Tutor-v1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![React](https://img.shields.io/badge/React-19.2-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)

A modern, feature-rich touch typing tutor application built with React and TypeScript. Master keyboard typing with real-time feedback, multiple keyboard layouts, and comprehensive statistics.

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Contributing](#-contributing) • [License](#-license)

</div>

## 📖 About

Blind Typing Tutor is a free, open-source web application designed to help users learn and improve their touch typing skills. The application supports 47 keyboard layouts, 52 practice languages, and 30 interface languages, making it accessible to users worldwide.

### Why Blind Typing Tutor?

- **Free & Open Source** - No sign-up. The hosted version is funded by ads and uses Google Analytics; see the [privacy policy](https://blind-typing-tutor.wordmemo.net/privacy)
- **Multi-Language Support** - Practice typing in 52 languages with 30 interface languages
- **Multiple Keyboard Layouts** - Support for QWERTY, QWERTZ, AZERTY, and more
- **Real-Time Feedback** - Instant visual and audio feedback on your typing
- **Statistics and Daily Goal** - Track WPM, accuracy, errors, minutes practiced today and days in a row
- **Modern UI** - Beautiful, responsive design with dark mode support
- **Accessible** - Works on all modern browsers, no installation required

## ✨ Features

### 🎯 Core Features

- **Three Learning Modes**
  - Words - Letters, short words or long words
  - Phrases - Everyday sentences
  - Custom Mode - Practice with your own text

- **Real-Time Statistics**
  - Words Per Minute (WPM) tracking
  - Accuracy percentage
  - Error count and highlighting

- **Visual Keyboard**
  - Interactive keyboard visualization
  - Color-coded finger zones
  - Hand hints for proper finger placement
  - Active key highlighting

- **Audio Feedback**
  - Keyboard click sounds
  - Error sound alerts
  - Toggleable audio controls

### 🌍 Internationalization

- **47 Keyboard Layouts** including:
  - English (US, UK)
  - German (QWERTZ)
  - French (AZERTY)
  - Spanish, Portuguese, Italian
  - Russian, Ukrainian (Cyrillic)
  - Turkish, Arabic, Hebrew
  - Japanese, Korean, Chinese
  - And many more...

- **52 Practice Languages**, each with about 1,000 common words and 100 everyday sentences

- **30 Interface Languages** for UI localization

### 🎨 User Experience

- Dark/Light mode toggle
- Responsive design (a physical keyboard is needed to practice)
- Auto-advance to next phrase
- Correction mode (prevents typing errors)
- Customizable settings
- Persistent preferences (localStorage)

## 🚀 Installation

### Prerequisites

- Node.js 20+ and yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/stanhatk/blind-typing-tutor.git
   cd blind-typing-tutor
   ```

2. **Install dependencies**

   ```bash
   yarn install
   ```

3. **Start development server**

   ```bash
   yarn dev
   ```

4. **Open in browser**

   ```
   http://localhost:3000
   ```

### Build for Production

```bash
# Build the project
yarn build

# Run the production build
yarn start
```

## 📚 Usage

### Basic Usage

1. **Select your keyboard layout** from the dropdown in the header
2. **Choose learning mode** (Practice, Beginner, or Custom)
3. **Select learning language** for the content you want to practice
4. **Start typing** - the app will track your progress automatically
5. **Review statistics** - WPM, accuracy, and errors are displayed in real-time

### Advanced Features

- **Toggle Keyboard Visibility** - Show/hide the visual keyboard
- **Hand Hints** - Display which hand should type each key
- **Color Zones** - Visual color coding for finger zones
- **Correction Mode** - Prevents advancing until you type correctly
- **Sound Feedback** - Enable/disable typing sounds
- **Custom Text** - Practice with your own text in Custom mode

### Problem reports (optional)

The report form sends messages to a Telegram chat. Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` on the server to enable it; without them the form points to GitHub Issues.

### Keyboard Shortcuts

- Type directly to start practicing
- The input field auto-focuses for immediate typing

## 🧪 Testing

### Run E2E Tests

```bash
# Run all tests
yarn test:e2e

# Run tests in UI mode (interactive)
yarn test:e2e:ui

# Run tests in headed mode (see browser)
yarn test:e2e:headed

# Run tests for specific browser
npx playwright test --project=chromium
```

### Install Playwright Browsers

If tests fail due to missing browsers:

```bash
npx playwright install
```

## 🛠️ Development

### Project Structure

```
blind-typing-tutor/
├── app/                 # Next.js routes, metadata, sitemap, report endpoint
├── src/
│   ├── components/      # Trainer, keyboard, stats, daily goal
│   ├── config/layouts/  # Keyboard layout definitions
│   ├── guides/          # "How to learn touch typing" guides
│   ├── hooks/           # Typing engine and settings
│   ├── phrases/         # Practice sentences per language
│   ├── translations/    # Interface languages
│   ├── utils/           # Shared logic
│   └── words/           # Word lists per language
├── e2e/                 # Playwright tests
├── scripts/             # Layout and word list builders
└── public/              # Static assets
```

### Tech Stack

- **React 19.2** - UI framework
- **TypeScript 5.9** - Type safety
- **Next.js 15** - App Router, static pages
- **Tailwind CSS 4** - Styling
- **Playwright** - E2E testing
- **Lucide React** - Icons

### Code Quality

```bash
# Lint code
yarn lint

# Type check
yarn build
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

### Quick Contribution Guide

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### Credits & licenses for practice words

Word lists in `src/words/` are built by `scripts/build-word-lists.cjs` from:

- [FrequencyWords](https://github.com/hermitdave/FrequencyWords) by Hermit Dave, based on OpenSubtitles 2018 — **CC BY-SA 4.0**. Lists derived from it are licensed CC BY-SA 4.0 (see each file's header).
- [Leipzig Corpora Collection](https://wortschatz.uni-leipzig.de/en/download) — **CC BY 4.0**. Used to rank lists for some languages, and to check words and their casing.
- [Wikipedia](https://dumps.wikimedia.org/) articles — **CC BY-SA 4.0**. Used to rank the Belarusian, Kyrgyz, Armenian, Azerbaijani, Uzbek and Georgian lists, and to check the Macedonian one.
- [List of Dirty, Naughty, Obscene, and Otherwise Bad Words](https://github.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words) — **CC BY 4.0**, used only to filter words out.

Japanese romaji and Chinese pinyin readings are generated by `scripts/generate-readings.cjs` (kuromoji, wanakana, pinyin-pro) and reviewed by hand.

## 🙏 Acknowledgments

- Built with [React](https://react.dev/) and [Next.js](https://nextjs.org/)
- Icons by [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

## 📊 Project Status

![GitHub stars](https://img.shields.io/github/stars/stanhatk/blind-typing-tutor?style=social)
![GitHub forks](https://img.shields.io/github/forks/stanhatk/blind-typing-tutor?style=social)
![GitHub issues](https://img.shields.io/github/issues/stanhatk/blind-typing-tutor)
![GitHub pull requests](https://img.shields.io/github/issues-pr/stanhatk/blind-typing-tutor)

## 🔗 Links

- **Live Demo**: [https://blind-typing-tutor.wordmemo.net/](https://blind-typing-tutor.wordmemo.net/)
- **Issues**: [GitHub Issues](https://github.com/stanhatk/blind-typing-tutor/issues)
- **Discussions**: [GitHub Discussions](https://github.com/stanhatk/blind-typing-tutor/discussions)

## 💬 Support

If you find this project helpful, consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting features
- 📖 Improving documentation
- ☕ [Buying me a coffee](https://buymeacoffee.com/stanislavkhatko)

---

<div align="center">

Made with ❤️ by [Stanislav Khatko](https://github.com/stanislavkhatko)

[⬆ Back to Top](#blind-typing-tutor-)

</div>
