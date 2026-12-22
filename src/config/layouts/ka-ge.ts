import type { KeyboardLayout } from '../../types/keyboard';

/**
 * ქართული keyboard layout, converted from Microsoft's KBDGEOQW definition
 * by scripts/klc-to-layout.cjs.
 */
export const kaGeLayout: KeyboardLayout = {
  id: 'ka-ge',
  name: 'ქართული',
  language: 'ka',
  flag: '🇬🇪',
  keys: [
    // Row 1 - Number/Symbol row (top row)
    { id: 'backtick', primary: '„', shifted: '“', group: 1 },
    { id: '1', primary: '1', shifted: '!', group: 1 },
    { id: '2', primary: '2', shifted: '@', altGr: '„', group: 1 },
    { id: '3', primary: '3', shifted: '#', altGr: '“', group: 2 },
    { id: '4', primary: '4', shifted: '$', group: 3 },
    { id: '5', primary: '5', shifted: '%', altGr: '€', group: 4 },
    { id: '6', primary: '6', shifted: '^', group: 4 },
    { id: '7', primary: '7', shifted: '&', group: 5 },
    { id: '8', primary: '8', shifted: '*', altGr: '°', group: 5 },
    { id: '9', primary: '9', shifted: '(', group: 6 },
    { id: '0', primary: '0', shifted: ')', group: 7 },
    { id: 'underscore', primary: '-', shifted: '_', altGr: '—', group: 8 },
    { id: 'equal', primary: '=', shifted: '+', altGr: '–', group: 8 },
    { id: 'backspace', primary: 'backspace', width: 'tab' },
    
    // Row 2 - QWERTY row
    { id: 'tab', primary: 'tab', width: 'tab' },
    { id: 'q', primary: 'ქ', group: 1 },
    { id: 'w', primary: 'წ', shifted: 'ჭ', group: 2 },
    { id: 'e', primary: 'ე', altGr: 'ჱ', group: 3 },
    { id: 'r', primary: 'რ', shifted: 'ღ', altGr: '®', group: 4 },
    { id: 't', primary: 'ტ', shifted: 'თ', group: 4 },
    { id: 'y', primary: 'ყ', altGr: 'ჸ', group: 5 },
    { id: 'u', primary: 'უ', group: 5 },
    { id: 'i', primary: 'ი', altGr: 'ჲ', group: 6 },
    { id: 'o', primary: 'ო', group: 7 },
    { id: 'p', primary: 'პ', group: 8 },
    { id: 'leftSquareBracket', primary: '[', shifted: '{', group: 8 },
    { id: 'rightSquareBracket', primary: ']', shifted: '}', group: 8 },
    { id: 'backSlash', primary: '~', shifted: '|', group: 8 },
    
    // Row 3 - Home row (ASDF)
    { id: 'caps_lock', primary: 'caps', width: 'caps' },
    { id: 'a', primary: 'ა', altGr: 'ჺ', group: 1 },
    { id: 's', primary: 'ს', shifted: 'შ', group: 2 },
    { id: 'd', primary: 'დ', group: 3 },
    { id: 'f', primary: 'ფ', altGr: 'ჶ', group: 4 },
    { id: 'g', primary: 'გ', altGr: 'ჹ', group: 4 },
    { id: 'h', primary: 'ჰ', altGr: 'ჵ', group: 5 },
    { id: 'j', primary: 'ჯ', shifted: 'ჟ', altGr: 'ჷ', group: 5 },
    { id: 'k', primary: 'კ', group: 6 },
    { id: 'l', primary: 'ლ', shifted: '₾', group: 7 },
    { id: 'cologn', primary: ';', shifted: ':', group: 8 },
    { id: 'quote', primary: '\'', shifted: '"', group: 8 },
    { id: 'enter', primary: 'enter', width: 'enter' },
    
    // Row 4 - Bottom letter row (ZXCV)
    { id: 'shift-l', primary: 'shift', width: 'shiftIso' },
    { id: 'intlBackslash', primary: '\\', group: 1 },
    { id: 'z', primary: 'ზ', shifted: 'ძ', group: 1 },
    { id: 'x', primary: 'ხ', altGr: 'ჴ', group: 2 },
    { id: 'c', primary: 'ც', shifted: 'ჩ', altGr: '©', group: 3 },
    { id: 'v', primary: 'ვ', altGr: 'ჳ', group: 4 },
    { id: 'b', primary: 'ბ', group: 4 },
    { id: 'n', primary: 'ნ', shifted: 'N', altGr: 'ჼ', group: 5 },
    { id: 'm', primary: 'მ', group: 5 },
    { id: 'comma', primary: ',', shifted: '<', altGr: '«', group: 6 },
    { id: 'period', primary: '.', shifted: '>', altGr: '»', group: 7 },
    { id: 'slash', primary: '/', shifted: '?', altGr: '჻', group: 8 },
    { id: 'shift-r', primary: 'shift', width: 'shift' },
    
    // Row 5 - Space bar row
    { id: 'space', primary: ' ', width: 'space' },
  ],
};
