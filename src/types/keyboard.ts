/**
 * Keyboard layout type definitions
 * Supports multiple keyboard layouts with extensible architecture
 */

export type KeyboardLayoutId =
  | 'en-us' | 'en-gb'  // English
  | 'de-de' | 'de-ch'  // German
  | 'fr-fr' | 'fr-be'  // French
  | 'es-es' | 'es-mx'  // Spanish
  | 'pt-pt' | 'pt-br'  // Portuguese
  | 'it-it'            // Italian
  | 'nl-nl'            // Dutch
  | 'sv-se'            // Swedish
  | 'fi-fi'            // Finnish
  | 'no-no'            // Norwegian
  | 'da-dk'            // Danish
  | 'pl-pl'            // Polish
  | 'cs-cz'            // Czech
  | 'hu-hu'            // Hungarian
  | 'ro-ro'            // Romanian
  | 'el-gr'            // Greek
  | 'he-il'            // Hebrew
  | 'ru-ru'            // Russian
  | 'uk-ua'            // Ukrainian
  | 'tr-q' | 'tr-f'    // Turkish
  | 'ja-jp'            // Japanese (Romaji)
  | 'ko-kr'            // Korean (Hangul)
  | 'zh-cn'            // Chinese (Pinyin)
  | 'ar-sa'            // Arabic
  | 'hi-in'            // Hindi
  | 'th-th'            // Thai (Kedmanee)
  | 'vi-vn'            // Vietnamese
  | 'hr-hr'            // Croatian/Slovenian
  | 'sk-sk'            // Slovak
  | 'lt-lt'            // Lithuanian
  | 'lv-lv'            // Latvian
  | 'et-ee'            // Estonian
  | 'bg-bg'            // Bulgarian
  | 'sr-rs'            // Serbian (Cyrillic)
  | 'kk-kz'            // Kazakh
  | 'bn-bd'            // Bengali (InScript)
  | 'fa-ir'            // Persian
  | 'ur-pk'            // Urdu
  | 'ta-in'            // Tamil 99
  | 'be-by'            // Belarusian
  | 'ky-kg'            // Kyrgyz
  | 'hy-am'            // Armenian (typewriter)
  | 'az-az'            // Azerbaijani (Latin)
  | 'mk-mk'            // Macedonian
  | 'ka-ge';           // Georgian (QWERTY)

export type LanguageCode =
  | 'en' | 'de' | 'fr' | 'es' | 'pt' | 'it' | 'nl' | 'sv' | 'fi' | 'no' | 'da'
  | 'pl' | 'cs' | 'hu' | 'ro' | 'el' | 'he' | 'ru' | 'uk' | 'tr' | 'ja' | 'ko'
  | 'zh' | 'ar' | 'hi' | 'th' | 'vi' | 'id' | 'ms'
  | 'ca' | 'hr' | 'sk' | 'sl' | 'lt' | 'lv' | 'et' | 'bg' | 'sr' | 'kk' | 'bn' | 'fa' | 'ur' | 'ta' | 'sw' | 'tl'
  | 'be' | 'ky' | 'hy' | 'az' | 'uz' | 'mk' | 'ka';

/**
 * Defines a single key on the keyboard
 */
export interface KeyDefinition {
  id: string;           // Unique key identifier (e.g., 'q', 'comma', 'shift-l')
  primary: string;      // Primary character for this key
  shifted?: string;     // Character when Shift is pressed (optional)
  altGr?: string;       // Character when AltGr is pressed (optional, for layouts that use it)
  group?: number;       // Finger zone group (1-8)
  width?: 'normal' | 'tab' | 'caps' | 'enter' | 'shift' | 'shiftIso' | 'space';
}

/**
 * Complete keyboard layout definition
 */
export interface KeyboardLayout {
  id: KeyboardLayoutId;
  name: string;         // Display name (e.g., "English (US)", "Türkçe Q")
  language: LanguageCode;
  flag: string;         // Emoji flag for UI
  keys: KeyDefinition[];
  /**
   * Dead keys: combining accent (e.g. '\u0301' acute) -> the dead-key character
   * shown on the keyboard (e.g. '´'). Accented letters not on any key are typed
   * as dead key + base letter, e.g. 'ã' = '~' then 'a'.
   */
  deadKeys?: Partial<Record<string, string>>;
  /**
   * Vowel signs typed with an independent-vowel key after a consonant, as in
   * Tamil 99 (the IME turns ஆ after க into கா): vowel sign -> key character.
   */
  vowelSignKeys?: Partial<Record<string, string>>;
}

/**
 * Metadata for layout selection UI
 */
export interface LayoutMetadata {
  id: KeyboardLayoutId;
  name: string;
  language: LanguageCode;
  flag: string;
  description?: string;
}
