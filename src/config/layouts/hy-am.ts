import type { KeyboardLayout } from '../../types/keyboard';

/**
 * Հայերեն keyboard layout, converted from Microsoft's KBDARMTY definition
 * by scripts/klc-to-layout.cjs.
 */
export const hyAmLayout: KeyboardLayout = {
  id: 'hy-am',
  name: 'Հայերեն',
  language: 'hy',
  flag: '🇦🇲',
  keys: [
    // Row 1 - Number/Symbol row (top row)
    { id: 'backtick', primary: '՝', shifted: '՜', altGr: '`', group: 1 },
    { id: '1', primary: 'ֆ', shifted: 'Ֆ', altGr: '1', group: 1 },
    { id: '2', primary: 'ձ', shifted: 'Ձ', altGr: '2', group: 1 },
    { id: '3', primary: '-', altGr: '3', group: 2 },
    { id: '4', primary: ',', shifted: '֏', altGr: '4', group: 3 },
    { id: '5', primary: '։', shifted: '֊', altGr: '5', group: 4 },
    { id: '6', primary: '՞', shifted: '—', altGr: '6', group: 4 },
    { id: '7', primary: '․', shifted: 'և', altGr: '7', group: 5 },
    { id: '8', primary: '՛', shifted: '՚', altGr: '8', group: 5 },
    { id: '9', primary: ')', shifted: '(', altGr: '9', group: 6 },
    { id: '0', primary: 'օ', shifted: 'Օ', altGr: '0', group: 7 },
    { id: 'underscore', primary: 'է', shifted: 'Է', altGr: '-', group: 8 },
    { id: 'equal', primary: 'ղ', shifted: 'Ղ', altGr: '=', group: 8 },
    { id: 'backspace', primary: 'backspace', width: 'tab' },
    
    // Row 2 - QWERTY row
    { id: 'tab', primary: 'tab', width: 'tab' },
    { id: 'q', primary: 'ճ', shifted: 'Ճ', group: 1 },
    { id: 'w', primary: 'փ', shifted: 'Փ', group: 2 },
    { id: 'e', primary: 'բ', shifted: 'Բ', group: 3 },
    { id: 'r', primary: 'ս', shifted: 'Ս', group: 4 },
    { id: 't', primary: 'մ', shifted: 'Մ', group: 4 },
    { id: 'y', primary: 'ո', shifted: 'Ո', group: 5 },
    { id: 'u', primary: 'ւ', shifted: 'Ւ', group: 5 },
    { id: 'i', primary: 'կ', shifted: 'Կ', group: 6 },
    { id: 'o', primary: 'ը', shifted: 'Ը', group: 7 },
    { id: 'p', primary: 'թ', shifted: 'Թ', group: 8 },
    { id: 'leftSquareBracket', primary: 'ծ', shifted: 'Ծ', altGr: '[', group: 8 },
    { id: 'rightSquareBracket', primary: 'ց', shifted: 'Ց', altGr: ']', group: 8 },
    { id: 'backSlash', primary: '»', shifted: '«', altGr: '\\', group: 8 },
    
    // Row 3 - Home row (ASDF)
    { id: 'caps_lock', primary: 'caps', width: 'caps' },
    { id: 'a', primary: 'ջ', shifted: 'Ջ', group: 1 },
    { id: 's', primary: 'վ', shifted: 'Վ', group: 2 },
    { id: 'd', primary: 'գ', shifted: 'Գ', group: 3 },
    { id: 'f', primary: 'ե', shifted: 'Ե', group: 4 },
    { id: 'g', primary: 'ա', shifted: 'Ա', group: 4 },
    { id: 'h', primary: 'ն', shifted: 'Ն', group: 5 },
    { id: 'j', primary: 'ի', shifted: 'Ի', group: 5 },
    { id: 'k', primary: 'տ', shifted: 'Տ', group: 6 },
    { id: 'l', primary: 'հ', shifted: 'Հ', group: 7 },
    { id: 'cologn', primary: 'պ', shifted: 'Պ', altGr: ';', group: 8 },
    { id: 'quote', primary: 'ր', shifted: 'Ր', altGr: '\'', group: 8 },
    { id: 'enter', primary: 'enter', width: 'enter' },
    
    // Row 4 - Bottom letter row (ZXCV)
    { id: 'shift-l', primary: 'shift', width: 'shift' },
    { id: 'z', primary: 'ժ', shifted: 'Ժ', group: 1 },
    { id: 'x', primary: 'դ', shifted: 'Դ', group: 2 },
    { id: 'c', primary: 'չ', shifted: 'Չ', group: 3 },
    { id: 'v', primary: 'յ', shifted: 'Յ', group: 4 },
    { id: 'b', primary: 'զ', shifted: 'Զ', group: 4 },
    { id: 'n', primary: 'լ', shifted: 'Լ', group: 5 },
    { id: 'm', primary: 'ք', shifted: 'Ք', group: 5 },
    { id: 'comma', primary: 'խ', shifted: 'Խ', altGr: ',', group: 6 },
    { id: 'period', primary: 'շ', shifted: 'Շ', altGr: '.', group: 7 },
    { id: 'slash', primary: 'ռ', shifted: 'Ռ', altGr: '/', group: 8 },
    { id: 'shift-r', primary: 'shift', width: 'shift' },
    
    // Row 5 - Space bar row
    { id: 'space', primary: ' ', width: 'space' },
  ],
};
