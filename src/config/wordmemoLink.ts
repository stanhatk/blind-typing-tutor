import type { LanguageCode } from "../types/keyboard";

/**
 * Link below the keyboard. The main languages go straight to Wordmemo Flashcards, whose starter
 * decks open without an account; the rest go to the Wordmemo page about this tutor.
 * Campaign tags are needed because GA4 counts untagged clicks between wordmemo.net hosts as direct.
 */
const CAMPAIGN = "utm_source=blind_typing_tutor&utm_medium=referral&utm_campaign=below_keyboard";

const FLASHCARDS_LABELS: Partial<Record<LanguageCode, string>> = {
  en: "Learn words with flashcards",
  uk: "Вчіть слова з флешкартками",
  de: "Wörter mit Karteikarten lernen",
  zh: "用单词卡学习词汇",
};

// Other languages wordmemo.net is translated into; everything else gets the English page.
const HUB_LANGUAGES: LanguageCode[] = ["ru", "es", "fr", "pt"];

export function getWordmemoLink(interfaceLanguage: LanguageCode): { href: string; label: string } {
  const flashcardsLabel = FLASHCARDS_LABELS[interfaceLanguage];
  if (flashcardsLabel) {
    return { href: `https://flashcards.wordmemo.net/app/catalog?${CAMPAIGN}`, label: flashcardsLabel };
  }
  const lang = HUB_LANGUAGES.includes(interfaceLanguage) ? interfaceLanguage : "en";
  return { href: `https://www.wordmemo.net/${lang}/blind-typing-tutor?${CAMPAIGN}`, label: "wordmemo.net" };
}
