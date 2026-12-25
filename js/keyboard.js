/**
 * Antigravity Typing Trainer - Virtual Keyboard, Multi-Layout Engine & Interactive SVG Hands
 * Supports Arabic 101, Arabic 102, macOS Arabic, and US QWERTY layouts,
 * auto-layout detection, opposite-hand Shift cues, 10-finger SVG hands, and Mastery Heatmap.
 */

function cloneRows(rows) {
  return rows.map((r) => r.map((k) => ({ ...k })));
}

const AR_101_ROWS = [
  // Row 1
  [
    { code: 'Backquote', primary: 'ذ', shift: 'ّ', finger: 'l-pinky' },
    { code: 'Digit1', primary: '1', shift: '!', finger: 'l-pinky' },
    { code: 'Digit2', primary: '2', shift: '@', finger: 'l-ring' },
    { code: 'Digit3', primary: '3', shift: '#', finger: 'l-middle' },
    { code: 'Digit4', primary: '4', shift: '$', finger: 'l-index' },
    { code: 'Digit5', primary: '5', shift: '%', finger: 'l-index' },
    { code: 'Digit6', primary: '6', shift: '^', finger: 'r-index' },
    { code: 'Digit7', primary: '7', shift: '&', finger: 'r-index' },
    { code: 'Digit8', primary: '8', shift: '*', finger: 'r-middle' },
    { code: 'Digit9', primary: '9', shift: ')', finger: 'r-ring' },
    { code: 'Digit0', primary: '0', shift: '(', finger: 'r-pinky' },
    { code: 'Minus', primary: '-', shift: '_', finger: 'r-pinky' },
    { code: 'Equal', primary: '=', shift: '+', finger: 'r-pinky' },
    { code: 'Backspace', primary: '⌫', shift: '', finger: 'r-pinky', class: 'backspace' }
  ],
  // Row 2
  [
    { code: 'Tab', primary: 'Tab', shift: '', finger: 'l-pinky', class: 'tab' },
    { code: 'KeyQ', primary: 'ض', shift: 'َ', finger: 'l-pinky' },
    { code: 'KeyW', primary: 'ص', shift: 'ً', finger: 'l-ring' },
    { code: 'KeyE', primary: 'ث', shift: 'ُ', finger: 'l-middle' },
    { code: 'KeyR', primary: 'ق', shift: 'ٌ', finger: 'l-index' },
    { code: 'KeyT', primary: 'ف', shift: 'لإ', finger: 'l-index' },
    { code: 'KeyY', primary: 'غ', shift: 'إ', finger: 'r-index' },
    { code: 'KeyU', primary: 'ع', shift: '‘', finger: 'r-index' },
    { code: 'KeyI', primary: 'ه', shift: '÷', finger: 'r-middle' },
    { code: 'KeyO', primary: 'خ', shift: '×', finger: 'r-ring' },
    { code: 'KeyP', primary: 'ح', shift: '؛', finger: 'r-pinky' },
    { code: 'BracketLeft', primary: 'ج', shift: '<', finger: 'r-pinky' },
    { code: 'BracketRight', primary: 'د', shift: '>', finger: 'r-pinky' },
    { code: 'Backslash', primary: '\\', shift: '|', finger: 'r-pinky' }
  ],
  // Row 3
  [
    { code: 'CapsLock', primary: 'Caps', shift: '', finger: 'l-pinky', class: 'caps' },
    { code: 'KeyA', primary: 'ش', shift: 'ِ', finger: 'l-pinky' },
    { code: 'KeyS', primary: 'س', shift: 'ٍ', finger: 'l-ring' },
    { code: 'KeyD', primary: 'ي', shift: ']', finger: 'l-middle' },
    { code: 'KeyF', primary: 'ب', shift: '[', finger: 'l-index', homing: true },
    { code: 'KeyG', primary: 'ل', shift: 'لأ', finger: 'l-index' },
    { code: 'KeyH', primary: 'ا', shift: 'أ', finger: 'r-index' },
    { code: 'KeyJ', primary: 'ت', shift: 'ـ', finger: 'r-index', homing: true },
    { code: 'KeyK', primary: 'ن', shift: '،', finger: 'r-middle' },
    { code: 'KeyL', primary: 'م', shift: '/', finger: 'r-ring' },
    { code: 'Semicolon', primary: 'ك', shift: ':', finger: 'r-pinky' },
    { code: 'Quote', primary: 'ط', shift: '"', finger: 'r-pinky' },
    { code: 'Enter', primary: '⏎ Enter', shift: '', finger: 'r-pinky', class: 'enter' }
  ],
  // Row 4
  [
    { code: 'ShiftLeft', primary: '⇧ Shift', shift: '', finger: 'l-pinky', class: 'shift-l' },
    { code: 'KeyZ', primary: 'ئ', shift: '~', finger: 'l-pinky' },
    { code: 'KeyX', primary: 'ء', shift: 'ْ', finger: 'l-ring' },
    { code: 'KeyC', primary: 'ؤ', shift: '}', finger: 'l-middle' },
    { code: 'KeyV', primary: 'ر', shift: '{', finger: 'l-index' },
    { code: 'KeyB', primary: 'لا', shift: 'لآ', finger: 'l-index' },
    { code: 'KeyN', primary: 'ى', shift: 'آ', finger: 'r-index' },
    { code: 'KeyM', primary: 'ة', shift: '’', finger: 'r-middle' },
    { code: 'Comma', primary: 'و', shift: ',', finger: 'r-middle' },
    { code: 'Period', primary: 'ز', shift: '.', finger: 'r-ring' },
    { code: 'Slash', primary: 'ظ', shift: '؟', finger: 'r-pinky' },
    { code: 'ShiftRight', primary: '⇧ Shift', shift: '', finger: 'r-pinky', class: 'shift-r' }
  ],
  // Row 5
  [
    { code: 'Space', primary: 'مسافة Space', shift: '', finger: 'thumb', class: 'space' }
  ]
];

// Build Arabic 102 (ذ/ّ on Backslash, </> on Backquote)
const AR_102_ROWS = (() => {
  const rows = cloneRows(AR_101_ROWS);
  rows[0][0] = { code: 'Backquote', primary: '>', shift: '<', finger: 'l-pinky' };
  rows[1][13] = { code: 'Backslash', primary: 'ذ', shift: 'ّ', finger: 'r-pinky' };
  return rows;
})();

// Build Apple macOS Arabic layout
const AR_MAC_ROWS = (() => {
  const rows = cloneRows(AR_101_ROWS);
  rows[0][0] = { code: 'Backquote', primary: '§', shift: '±', finger: 'l-pinky' };
  rows[1][11] = { code: 'BracketLeft', primary: 'ج', shift: '{', finger: 'r-pinky' };
  rows[1][12] = { code: 'BracketRight', primary: 'د', shift: '}', finger: 'r-pinky' };
  rows[2][11] = { code: 'Quote', primary: 'ة', shift: 'ـ', finger: 'r-pinky' };
  rows[3] = [
    { code: 'ShiftLeft', primary: '⇧ Shift', shift: '', finger: 'l-pinky', class: 'shift-l' },
    { code: 'KeyZ', primary: 'ظ', shift: '؟', finger: 'l-pinky' },
    { code: 'KeyX', primary: 'ط', shift: 'ْ', finger: 'l-ring' },
    { code: 'KeyC', primary: 'ذ', shift: 'ّ', finger: 'l-middle' },
    { code: 'KeyV', primary: 'د', shift: 'ؤ', finger: 'l-index' },
    { code: 'KeyB', primary: 'ز', shift: 'ء', finger: 'l-index' },
    { code: 'KeyN', primary: 'ر', shift: 'آ', finger: 'r-index' },
    { code: 'KeyM', primary: 'و', shift: '،', finger: 'r-middle' },
    { code: 'Comma', primary: 'ة', shift: ',', finger: 'r-middle' },
    { code: 'Period', primary: 'ى', shift: '.', finger: 'r-ring' },
    { code: 'Slash', primary: 'ئ', shift: '/', finger: 'r-pinky' },
    { code: 'ShiftRight', primary: '⇧ Shift', shift: '', finger: 'r-pinky', class: 'shift-r' }
  ];
  return rows;
})();

const EN_QWERTY_ROWS = [
  // Row 1
  [
    { code: 'Backquote', primary: '`', shift: '~', finger: 'l-pinky' },
    { code: 'Digit1', primary: '1', shift: '!', finger: 'l-pinky' },
    { code: 'Digit2', primary: '2', shift: '@', finger: 'l-ring' },
    { code: 'Digit3', primary: '3', shift: '#', finger: 'l-middle' },
    { code: 'Digit4', primary: '4', shift: '$', finger: 'l-index' },
    { code: 'Digit5', primary: '5', shift: '%', finger: 'l-index' },
    { code: 'Digit6', primary: '6', shift: '^', finger: 'r-index' },
    { code: 'Digit7', primary: '7', shift: '&', finger: 'r-index' },
    { code: 'Digit8', primary: '8', shift: '*', finger: 'r-middle' },
    { code: 'Digit9', primary: '9', shift: '(', finger: 'r-ring' },
    { code: 'Digit0', primary: '0', shift: ')', finger: 'r-pinky' },
    { code: 'Minus', primary: '-', shift: '_', finger: 'r-pinky' },
    { code: 'Equal', primary: '=', shift: '+', finger: 'r-pinky' },
    { code: 'Backspace', primary: '⌫', shift: '', finger: 'r-pinky', class: 'backspace' }
  ],
  // Row 2
  [
    { code: 'Tab', primary: 'Tab', shift: '', finger: 'l-pinky', class: 'tab' },
    { code: 'KeyQ', primary: 'q', shift: 'Q', finger: 'l-pinky' },
    { code: 'KeyW', primary: 'w', shift: 'W', finger: 'l-ring' },
    { code: 'KeyE', primary: 'e', shift: 'E', finger: 'l-middle' },
    { code: 'KeyR', primary: 'r', shift: 'R', finger: 'l-index' },
    { code: 'KeyT', primary: 't', shift: 'T', finger: 'l-index' },
    { code: 'KeyY', primary: 'y', shift: 'Y', finger: 'r-index' },
    { code: 'KeyU', primary: 'u', shift: 'U', finger: 'r-index' },
    { code: 'KeyI', primary: 'i', shift: 'I', finger: 'r-middle' },
    { code: 'KeyO', primary: 'o', shift: 'O', finger: 'r-ring' },
    { code: 'KeyP', primary: 'p', shift: 'P', finger: 'r-pinky' },
    { code: 'BracketLeft', primary: '[', shift: '{', finger: 'r-pinky' },
    { code: 'BracketRight', primary: ']', shift: '}', finger: 'r-pinky' },
    { code: 'Backslash', primary: '\\', shift: '|', finger: 'r-pinky' }
  ],
  // Row 3
  [
    { code: 'CapsLock', primary: 'Caps', shift: '', finger: 'l-pinky', class: 'caps' },
    { code: 'KeyA', primary: 'a', shift: 'A', finger: 'l-pinky' },
    { code: 'KeyS', primary: 's', shift: 'S', finger: 'l-ring' },
    { code: 'KeyD', primary: 'd', shift: 'D', finger: 'l-middle' },
    { code: 'KeyF', primary: 'f', shift: 'F', finger: 'l-index', homing: true },
    { code: 'KeyG', primary: 'g', shift: 'G', finger: 'l-index' },
    { code: 'KeyH', primary: 'h', shift: 'H', finger: 'r-index' },
    { code: 'KeyJ', primary: 'j', shift: 'J', finger: 'r-index', homing: true },
    { code: 'KeyK', primary: 'k', shift: 'K', finger: 'r-middle' },
    { code: 'KeyL', primary: 'l', shift: 'L', finger: 'r-ring' },
    { code: 'Semicolon', primary: ';', shift: ':', finger: 'r-pinky' },
    { code: 'Quote', primary: "'", shift: '"', finger: 'r-pinky' },
    { code: 'Enter', primary: '⏎ Enter', shift: '', finger: 'r-pinky', class: 'enter' }
  ],
  // Row 4
  [
    { code: 'ShiftLeft', primary: '⇧ Shift', shift: '', finger: 'l-pinky', class: 'shift-l' },
    { code: 'KeyZ', primary: 'z', shift: 'Z', finger: 'l-pinky' },
    { code: 'KeyX', primary: 'x', shift: 'X', finger: 'l-ring' },
    { code: 'KeyC', primary: 'c', shift: 'C', finger: 'l-middle' },
    { code: 'KeyV', primary: 'v', shift: 'V', finger: 'l-index' },
    { code: 'KeyB', primary: 'b', shift: 'B', finger: 'l-index' },
    { code: 'KeyN', primary: 'n', shift: 'N', finger: 'r-index' },
    { code: 'KeyM', primary: 'm', shift: 'M', finger: 'r-middle' },
    { code: 'Comma', primary: ',', shift: '<', finger: 'r-middle' },
    { code: 'Period', primary: '.', shift: '>', finger: 'r-ring' },
    { code: 'Slash', primary: '/', shift: '?', finger: 'r-pinky' },
    { code: 'ShiftRight', primary: '⇧ Shift', shift: '', finger: 'r-pinky', class: 'shift-r' }
  ],
  // Row 5
  [
    { code: 'Space', primary: 'Space', shift: '', finger: 'thumb', class: 'space' }
  ]
];

const KEYBOARD_LAYOUTS = {
  ar: AR_101_ROWS,
  ar_101: AR_101_ROWS,
  ar_102: AR_102_ROWS,
  ar_mac: AR_MAC_ROWS,
  en: EN_QWERTY_ROWS
};

const FINGER_NAMES = {
  ar: {
    'l-pinky': 'خنصر اليد اليسرى',
    'l-ring': 'بنصر اليد اليسرى',
    'l-middle': 'وسطى اليد اليسرى',
    'l-index': 'سبابة اليد اليسرى',
    'thumb': 'الإبهام',
    'r-index': 'سبابة اليد اليمنى',
    'r-middle': 'وسطى اليد اليمنى',
    'r-ring': 'بنصر اليد اليمنى',
    'r-pinky': 'خنصر اليد اليمنى'
  },
  en: {
    'l-pinky': 'Left Pinky',
    'l-ring': 'Left Ring',
    'l-middle': 'Left Middle',
    'l-index': 'Left Index',
    'thumb': 'Thumb',
    'r-index': 'Right Index',
    'r-middle': 'Right Middle',
    'r-ring': 'Right Ring',
    'r-pinky': 'Right Pinky'
  }
};

const TASHKEEL_NAMES = {
  'َ': { ar: 'فَتْحَة', en: 'Fatha' },
  'ً': { ar: 'تَنْوِين فَتْح', en: 'Tanween Fath' },
  'ُ': { ar: 'ضَمَّة', en: 'Damma' },
  'ٌ': { ar: 'تَنْوِين ضَمّ', en: 'Tanween Damm' },
  'ِ': { ar: 'كَسْرَة', en: 'Kasra' },
  'ٍ': { ar: 'تَنْوِين كَسْر', en: 'Tanween Kasr' },
  'ْ': { ar: 'سُكُون', en: 'Sukoon' },
  'ّ': { ar: 'شَدَّة', en: 'Shadda' }
};

const NON_TYPEABLE_KEYS = new Set([
  'Tab', 'CapsLock', 'Enter', 'Backspace', 'ShiftLeft', 'ShiftRight', 'Space'
]);

class VirtualKeyboard {
  constructor(containerId, handsContainerId = 'handsContainer') {
    this.container = document.getElementById(containerId);
    this.handsContainer = document.getElementById(handsContainerId);
    this.currentLang = 'ar';
    this.arLayoutVariant = 'ar_101'; // 'ar_101' | 'ar_102' | 'ar_mac'
    this.keyElementsMap = new Map();
    this.charToMetaMap = new Map();
    this.keyDefsByCode = new Map();
    this.heatmapMode = false;
    this.renderHandsSvg();
  }

  setArabicVariant(variant = 'ar_101') {
    if (KEYBOARD_LAYOUTS[variant]) {
      this.arLayoutVariant = variant;
      if (this.currentLang === 'ar') {
        this.render('ar');
      }
    }
  }

  /**
   * Auto-detects if user is typing on Arabic 102 or macOS Arabic based on physical key code + char
   */
  detectArabicVariant(code, typedChar) {
    if (this.currentLang !== 'ar' || !code || !typedChar) return null;
    if (code === 'Backslash' && (typedChar === 'ذ' || typedChar === 'ّ') && this.arLayoutVariant !== 'ar_102') {
      return 'ar_102';
    }
    if (
      ((code === 'KeyZ' && typedChar === 'ظ') || (code === 'KeyC' && typedChar === 'ذ') || (code === 'KeyM' && typedChar === 'و')) &&
      this.arLayoutVariant !== 'ar_mac'
    ) {
      return 'ar_mac';
    }
    if (code === 'Backquote' && typedChar === 'ذ' && this.arLayoutVariant !== 'ar_101') {
      return 'ar_101';
    }
    return null;
  }

  renderHandsSvg() {
    if (!this.handsContainer) return;
    this.handsContainer.innerHTML = `
      <svg class="hands-svg" viewBox="0 0 540 135" aria-hidden="true">
        <!-- Left Hand -->
        <g class="hand-group left-hand" transform="translate(18, 6)">
          <rect class="palm" x="28" y="64" width="142" height="58" rx="26" />
          <rect class="finger-shape" data-finger-svg="l-pinky" x="18" y="28" width="22" height="52" rx="11" />
          <rect class="finger-shape" data-finger-svg="l-ring" x="50" y="12" width="24" height="64" rx="12" />
          <rect class="finger-shape" data-finger-svg="l-middle" x="84" y="4" width="25" height="72" rx="12" />
          <rect class="finger-shape" data-finger-svg="l-index" x="119" y="14" width="25" height="62" rx="12" />
          <circle class="homing-dot" cx="131.5" cy="28" r="2.8" />
          <rect class="finger-shape" data-finger-svg="l-thumb" x="158" y="56" width="44" height="24" rx="12" transform="rotate(-22 158 56)" />
        </g>

        <!-- Right Hand -->
        <g class="hand-group right-hand" transform="translate(302, 6)">
          <rect class="palm" x="50" y="64" width="142" height="58" rx="26" />
          <rect class="finger-shape" data-finger-svg="r-thumb" x="18" y="40" width="44" height="24" rx="12" transform="rotate(22 18 40)" />
          <rect class="finger-shape" data-finger-svg="r-index" x="76" y="14" width="25" height="62" rx="12" />
          <circle class="homing-dot" cx="88.5" cy="28" r="2.8" />
          <rect class="finger-shape" data-finger-svg="r-middle" x="111" y="4" width="25" height="72" rx="12" />
          <rect class="finger-shape" data-finger-svg="r-ring" x="146" y="12" width="24" height="64" rx="12" />
          <rect class="finger-shape" data-finger-svg="r-pinky" x="180" y="28" width="22" height="52" rx="11" />
        </g>
      </svg>
    `;
  }

  render(lang = 'ar') {
    this.currentLang = lang;
    if (!this.container) return;
    this.container.innerHTML = '';
    this.keyElementsMap.clear();
    this.charToMetaMap.clear();
    this.keyDefsByCode.clear();

    const layoutKey = lang === 'ar' ? (this.arLayoutVariant || 'ar_101') : 'en';
    const layout = KEYBOARD_LAYOUTS[layoutKey] || KEYBOARD_LAYOUTS.ar_101;

    layout.forEach(row => {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'keyboard-row';

      row.forEach(k => {
        const keyDiv = document.createElement('div');
        const classes = ['key'];
        if (k.class) classes.push(k.class);
        if (k.homing) classes.push('homing');
        keyDiv.className = classes.join(' ');
        keyDiv.dataset.code = k.code;
        keyDiv.dataset.finger = k.finger;

        let content = '';
        if (k.shift) {
          content += `<span class="shift-char">${k.shift}</span>`;
        }
        content += `<span class="primary-char">${k.primary}</span>`;
        keyDiv.innerHTML = content;

        rowDiv.appendChild(keyDiv);
        this.keyElementsMap.set(k.code, keyDiv);
        this.keyDefsByCode.set(k.code, k);

        if (!NON_TYPEABLE_KEYS.has(k.code)) {
          if (k.primary && !this.charToMetaMap.has(k.primary)) {
            this.charToMetaMap.set(k.primary, {
              code: k.code,
              needsShift: false,
              finger: k.finger,
              primary: k.primary,
              shift: k.shift
            });
          }
          if (k.shift && !this.charToMetaMap.has(k.shift)) {
            this.charToMetaMap.set(k.shift, {
              code: k.code,
              needsShift: true,
              finger: k.finger,
              primary: k.primary,
              shift: k.shift
            });
          }
        }
      });

      this.container.appendChild(rowDiv);
    });

    this.charToMetaMap.set(' ', {
      code: 'Space',
      needsShift: false,
      finger: 'thumb',
      primary: 'Space',
      shift: ''
    });

    if (lang === 'ar') {
      if (!this.charToMetaMap.has(',')) {
        this.charToMetaMap.set(',', { code: 'Comma', needsShift: true, finger: 'r-middle', primary: 'و', shift: ',' });
      }
      if (!this.charToMetaMap.has('.')) {
        this.charToMetaMap.set('.', { code: 'Period', needsShift: true, finger: 'r-ring', primary: 'ز', shift: '.' });
      }
    }
  }

  getFingerForChar(char) {
    const meta = this.charToMetaMap.get(char);
    return meta ? meta.finger : null;
  }

  resolveMeta(char, nextPair = '') {
    if (!char) return null;
    if (this.currentLang === 'ar' && nextPair && this.charToMetaMap.has(nextPair)) {
      return { ...this.charToMetaMap.get(nextPair), isLigature: true, ligature: nextPair };
    }
    return this.charToMetaMap.get(char) || null;
  }

  highlightHands(meta) {
    if (!this.handsContainer) return;
    this.handsContainer.querySelectorAll('.finger-shape').forEach(el => {
      el.classList.remove('active-finger', 'shift-finger');
    });
    if (!meta) return;

    if (meta.finger === 'thumb') {
      this.handsContainer.querySelectorAll('[data-finger-svg="l-thumb"], [data-finger-svg="r-thumb"]').forEach(el => {
        el.classList.add('active-finger');
      });
    } else {
      const targetFinger = this.handsContainer.querySelector(`[data-finger-svg="${meta.finger}"]`);
      if (targetFinger) targetFinger.classList.add('active-finger');
    }

    if (meta.needsShift) {
      const shiftFingerId = meta.finger.startsWith('l-') ? 'r-pinky' : 'l-pinky';
      const shiftFingerEl = this.handsContainer.querySelector(`[data-finger-svg="${shiftFingerId}"]`);
      if (shiftFingerEl) shiftFingerEl.classList.add('shift-finger');
    }
  }

  highlightTargetKey(char, nextPair = '') {
    if (!this.container) return;
    this.container.querySelectorAll('.next-target, .shift-target').forEach(el => {
      el.classList.remove('next-target', 'shift-target');
    });

    const meta = this.resolveMeta(char, nextPair);
    this.highlightHands(meta);
    if (!meta) return;

    const keyEl = this.keyElementsMap.get(meta.code);
    if (keyEl) {
      keyEl.classList.add('next-target');
    }

    if (meta.needsShift) {
      const shiftCode = meta.finger.startsWith('l-') ? 'ShiftRight' : 'ShiftLeft';
      const shiftEl = this.keyElementsMap.get(shiftCode);
      if (shiftEl) {
        shiftEl.classList.add('shift-target');
      }
    }
  }

  getFingerGuideInfo(char, nextPair = '') {
    const meta = this.resolveMeta(char, nextPair);
    if (!meta) return null;

    const fingerName = (FINGER_NAMES[this.currentLang] || FINGER_NAMES.en)[meta.finger] || meta.finger;
    const shiftSide = meta.finger.startsWith('l-')
      ? (this.currentLang === 'ar' ? 'Shift يمين' : 'Right Shift')
      : (this.currentLang === 'ar' ? 'Shift يسار' : 'Left Shift');

    const tashkeelInfo = TASHKEEL_NAMES[char];
    const displayChar = char === ' '
      ? (this.currentLang === 'ar' ? 'مسافة' : 'Space')
      : (meta.isLigature ? meta.ligature : char);

    return {
      finger: meta.finger,
      fingerName,
      keyLabel: meta.primary,
      targetChar: displayChar,
      needsShift: meta.needsShift,
      shiftSide,
      tashkeelName: tashkeelInfo ? tashkeelInfo[this.currentLang] : null,
      isLigature: !!meta.isLigature
    };
  }

  applyHeatmap(enabled, letterProfiles = {}) {
    this.heatmapMode = !!enabled;
    if (!this.container) return;

    this.keyElementsMap.forEach((keyEl, code) => {
      keyEl.classList.remove('heat-mastered', 'heat-learning', 'heat-weak', 'heat-untested');
      keyEl.removeAttribute('data-heat-title');
      keyEl.removeAttribute('title');

      if (!enabled || NON_TYPEABLE_KEYS.has(code)) return;

      const def = this.keyDefsByCode.get(code);
      if (!def || !def.primary) return;

      const candidates = [def.primary];
      if (def.shift) candidates.push(def.shift);

      let profile = null;
      for (const ch of candidates) {
        if (letterProfiles[ch] && letterProfiles[ch].samples > 0) {
          profile = letterProfiles[ch];
          break;
        }
      }

      if (!profile) {
        keyEl.classList.add('heat-untested');
        return;
      }

      if (profile.confidence >= 80) {
        keyEl.classList.add('heat-mastered');
      } else if (profile.confidence >= 50) {
        keyEl.classList.add('heat-learning');
      } else {
        keyEl.classList.add('heat-weak');
      }

      const avgMs = Math.round(profile.emaLatency || 0);
      const errPct = Math.round((profile.emaErrorRate || 0) * 100);
      keyEl.title = this.currentLang === 'ar'
        ? `${def.primary}: إتقان ${profile.confidence}% | ${avgMs}ms | أخطاء ${errPct}%`
        : `${def.primary}: Mastery ${profile.confidence}% | ${avgMs}ms | Errors ${errPct}%`;
    });
  }

  handleKeyDown(code) {
    const el = this.keyElementsMap.get(code);
    if (el) {
      el.classList.add('active-press');
    }
  }

  handleKeyUp(code) {
    const el = this.keyElementsMap.get(code);
    if (el) {
      el.classList.remove('active-press', 'error-press');
    }
  }

  flashError(code) {
    const el = this.keyElementsMap.get(code);
    if (el) {
      el.classList.add('error-press');
      setTimeout(() => el.classList.remove('error-press'), 220);
    }
  }
}

window.VirtualKeyboard = VirtualKeyboard;
window.TASHKEEL_NAMES = TASHKEEL_NAMES;
window.FINGER_NAMES = FINGER_NAMES;
