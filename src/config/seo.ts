// Popular cross-language combinations (interfaceLang -> studyLangs)
// These represent the most common language-learning pairings
export const POPULAR_CROSS_LANGUAGE: Record<string, string[]> = {
  en: ["es", "fr", "de", "zh", "ja", "ko", "pt", "ru", "ar", "hi", "it", "tr"],
  es: ["en", "pt", "fr", "de", "it", "ca"],
  fr: ["en", "es", "de", "it"],
  de: ["en", "fr", "es"],
  pt: ["en", "es"],
  ru: ["en", "de", "fr", "kk", "be", "ky"],
  zh: ["en"],
  ja: ["en"],
  ko: ["en"],
  tr: ["en", "de"],
  ar: ["en", "fr"],
  hi: ["en"],
  it: ["en", "es", "fr"],
  uk: ["en", "pl"],
  pl: ["en", "de"],
  nl: ["en", "de"],
  sv: ["en", "no", "da"],
  no: ["en", "sv", "da"],
  da: ["en", "sv", "no"],
  fi: ["en", "sv"],
  cs: ["en", "de"],
  hu: ["en", "de"],
  ro: ["en", "it"],
  el: ["en"],
  he: ["en"],
  th: ["en"],
  vi: ["en"],
  id: ["en", "ms"],
  ms: ["en", "id"],
  kk: ["ru", "en"],
};

/**
 * Pages worth indexing: same-language pages, the English interface for every
 * study language (it is the x-default of each hreflang cluster), and popular
 * cross-language pairs. All other combinations still render but are noindex,
 * so search engines do not crawl ~2,000 near-duplicate pages.
 * Custom mode practices the visitor's own text, so its page is the same for
 * every practice language: only the same-language one is indexed.
 */
export function isIndexablePage(
  interfaceLang: string,
  studyLang: string,
  mode?: string
): boolean {
  if (mode === "custom") return interfaceLang === studyLang;
  return (
    interfaceLang === studyLang ||
    interfaceLang === "en" ||
    (POPULAR_CROSS_LANGUAGE[interfaceLang] || []).includes(studyLang)
  );
}
