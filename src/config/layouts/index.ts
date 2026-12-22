import type { KeyboardLayout, KeyboardLayoutId, LanguageCode, LayoutMetadata } from '../../types/keyboard';
import { enUsLayout } from './en-us';
import { enGbLayout } from './en-gb';
import { ukUaLayout } from './uk-ua';
import { trQLayout } from './tr-q';
import { trFLayout } from './tr-f';
import { deDeLayout } from './de-de';
import { frFrLayout } from './fr-fr';
import { esEsLayout } from './es-es';
import { ptPtLayout } from './pt-pt';
import { itItLayout } from './it-it';
import { nlNlLayout } from './nl-nl';
import { svSeLayout } from './sv-se';
import { fiFiLayout } from './fi-fi';
import { noNoLayout } from './no-no';
import { daDkLayout } from './da-dk';
import { plPlLayout } from './pl-pl';
import { csCzLayout } from './cs-cz';
import { huHuLayout } from './hu-hu';
import { roRoLayout } from './ro-ro';
import { elGrLayout } from './el-gr';
import { heIlLayout } from './he-il';
import { ruRuLayout } from './ru-ru';
import { jaJpLayout } from './ja-jp';
import { koKrLayout } from './ko-kr';
import { zhCnLayout } from './zh-cn';
import { arSaLayout } from './ar-sa';
import { hiInLayout } from './hi-in';
import { thThLayout } from './th-th';
import { viVnLayout } from './vi-vn';
import { hrHrLayout } from './hr-hr';
import { skSkLayout } from './sk-sk';
import { ltLtLayout } from './lt-lt';
import { lvLvLayout } from './lv-lv';
import { etEeLayout } from './et-ee';
import { bgBgLayout } from './bg-bg';
import { srRsLayout } from './sr-rs';
import { kkKzLayout } from './kk-kz';
import { bnBdLayout } from './bn-bd';
import { faIrLayout } from './fa-ir';
import { urPkLayout } from './ur-pk';
import { taInLayout } from './ta-in';
import { beByLayout } from './be-by';
import { kyKgLayout } from './ky-kg';
import { hyAmLayout } from './hy-am';
import { azAzLayout } from './az-az';
import { mkMkLayout } from './mk-mk';
import { kaGeLayout } from './ka-ge';

/**
 * Central registry of all keyboard layouts
 */
const layouts = new Map<KeyboardLayoutId, KeyboardLayout>([
  // English
  ['en-us', enUsLayout],
  ['en-gb', enGbLayout],
  // German
  ['de-de', deDeLayout],
  // French
  ['fr-fr', frFrLayout],
  // Spanish
  ['es-es', esEsLayout],
  // Portuguese
  ['pt-pt', ptPtLayout],
  // Italian
  ['it-it', itItLayout],
  // Dutch
  ['nl-nl', nlNlLayout],
  // Nordic
  ['sv-se', svSeLayout],
  ['fi-fi', fiFiLayout],
  ['no-no', noNoLayout],
  ['da-dk', daDkLayout],
  // Central/Eastern European
  ['pl-pl', plPlLayout],
  ['cs-cz', csCzLayout],
  ['hu-hu', huHuLayout],
  ['ro-ro', roRoLayout],
  // Greek
  ['el-gr', elGrLayout],
  // Hebrew
  ['he-il', heIlLayout],
  // Cyrillic
  ['ru-ru', ruRuLayout],
  ['uk-ua', ukUaLayout],
  // Turkish
  ['tr-q', trQLayout],
  ['tr-f', trFLayout],
  // Asian
  ['ja-jp', jaJpLayout],
  ['ko-kr', koKrLayout],
  ['zh-cn', zhCnLayout],
  // Middle Eastern
  ['ar-sa', arSaLayout],
  // South Asian
  ['hi-in', hiInLayout],
  // Southeast Asian
  ['th-th', thThLayout],
  ['vi-vn', viVnLayout],
  // Added from Microsoft's layout definitions (scripts/klc-to-layout.cjs)
  ['hr-hr', hrHrLayout],
  ['sk-sk', skSkLayout],
  ['lt-lt', ltLtLayout],
  ['lv-lv', lvLvLayout],
  ['et-ee', etEeLayout],
  ['bg-bg', bgBgLayout],
  ['sr-rs', srRsLayout],
  ['kk-kz', kkKzLayout],
  ['bn-bd', bnBdLayout],
  ['fa-ir', faIrLayout],
  ['ur-pk', urPkLayout],
  ['ta-in', taInLayout],
  ['be-by', beByLayout],
  ['ky-kg', kyKgLayout],
  ['hy-am', hyAmLayout],
  ['az-az', azAzLayout],
  ['mk-mk', mkMkLayout],
  ['ka-ge', kaGeLayout],
]);

/**
 * Get a keyboard layout by ID
 */
export function getLayout(id: KeyboardLayoutId): KeyboardLayout {
  const layout = layouts.get(id);
  if (!layout) {
    throw new Error(`Layout ${id} not found`);
  }
  return layout;
}

/**
 * Get all available keyboard layouts as metadata
 */
export function getAllLayouts(): LayoutMetadata[] {
  return Array.from(layouts.values()).map(layout => ({
    id: layout.id,
    name: layout.name,
    language: layout.language,
    flag: layout.flag,
  }));
}

/**
 * Get layouts for a specific language
 */
export function getLayoutsByLanguage(language: string): LayoutMetadata[] {
  return Array.from(layouts.values())
    .filter(layout => layout.language === language)
    .map(layout => ({
      id: layout.id,
      name: layout.name,
      language: layout.language,
      flag: layout.flag,
    }));
}

// Languages typed on another language's layout
const FALLBACK_LAYOUTS: Partial<Record<LanguageCode, KeyboardLayoutId[]>> = {
  ca: ['es-es'],
  sl: ['hr-hr'],
  id: ['en-us'],
  ms: ['en-us'],
  sw: ['en-us'],
  tl: ['en-us'],
  uz: ['en-us'], // Latin script; Microsoft's Uzbek layout is Cyrillic
};

/**
 * Layouts a language is typed on: its own, or a fallback layout
 */
export function getLayoutIdsForLanguage(language: LanguageCode): KeyboardLayoutId[] {
  const own = Array.from(layouts.values()).filter((layout) => layout.language === language).map((layout) => layout.id);
  return own.length > 0 ? own : (FALLBACK_LAYOUTS[language] ?? []);
}

/**
 * Find a key definition by character in a layout
 */
export function findKeyByChar(layoutId: KeyboardLayoutId, char: string): string | null {
  const layout = getLayout(layoutId);
  const lowerChar = char.toLowerCase();

  for (const key of layout.keys) {
    if (key.primary === lowerChar ||
      key.shifted?.toLowerCase() === lowerChar ||
      key.altGr?.toLowerCase() === lowerChar) {
      return key.id;
    }
  }

  return null;
}

// Export individual layouts
export { 
  enUsLayout, enGbLayout, ukUaLayout, trQLayout, trFLayout,
  deDeLayout, frFrLayout, esEsLayout, ptPtLayout, itItLayout,
  nlNlLayout, svSeLayout, fiFiLayout, noNoLayout, daDkLayout,
  plPlLayout, csCzLayout, huHuLayout, roRoLayout, elGrLayout,
  heIlLayout, ruRuLayout, jaJpLayout, koKrLayout, zhCnLayout,
  arSaLayout, hiInLayout, thThLayout, viVnLayout,
  hrHrLayout, skSkLayout, ltLtLayout, lvLvLayout, etEeLayout, bgBgLayout, srRsLayout, kkKzLayout, bnBdLayout, faIrLayout, urPkLayout, taInLayout,
  beByLayout, kyKgLayout, hyAmLayout, azAzLayout, mkMkLayout, kaGeLayout
};
