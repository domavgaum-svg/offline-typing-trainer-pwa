/**
 * Antigravity Typing Trainer - High-Precision Motor & Grapheme Typing Engine
 * Features:
 *  - Grapheme-cluster DOM rendering (preserves Arabic cursive ligatures & Tashkeel without dotted circles)
 *  - Physical Arabic ligature key support (لا, لأ, لإ, لآ as 1 keypress OR 2 sequential keys)
 *  - Outlier-filtered IKI telemetry per expected character & bigram (motor chunking diagnostics)
 *  - Post-error recovery latency measurement
 *  - Infinite word streaming in Time mode
 *  - Smooth Caret + optional Ghost Pacer Caret
 */

const ARABIC_COMBINING_RE = /[\u064B-\u065F\u0670]/;
const ARABIC_LIGATURES = new Set(['لا', 'لأ', 'لإ', 'لآ']);

class TypingEngine {
  constructor() {
    this.words = [];
    this.wordClusters = []; // Per word: array of { text, startIdx, endIdx, el }
    this.currentWordIndex = 0;
    this.currentLetterIndex = 0;
    this.isTestRunning = false;
    this.isTestFinished = false;

    // Config options
    this.mode = 'time';
    this.timeLimit = 30;
    this.strictMode = false;
    this.difficulty = 'normal'; // 'normal' | 'strict' | 'sudden_death'
    this.ghostWpm = 0; // 0 = off
    this.pbGhostTimeline = null; // Optional [{ ms, chars }] from real PB session
    this.failedSuddenDeath = false;

    // Timing and Metrics
    this.startTime = null;
    this.endTime = null;
    this.timerInterval = null;
    this.sampleInterval = null;
    this.timeElapsed = 0;
    this.timeRemaining = 30;

    // Keystroke counters
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.errorKeystrokes = 0;
    this.extraKeystrokes = 0;

    // Timeline samples: [{ second, wpm, raw, errors }]
    this.timelineSamples = [];
    this.errorsThisSecond = 0;

    // Motor Telemetry (IKI, Bigrams, Post-Error Recovery)
    this.lastKeystrokeTimestamp = null;
    this.hasFirstKeystroke = false;
    this.lastTypedExpectedChar = null;
    this.lastErrorTimestamp = null;

    this.characterLatencies = {};  // expectedChar -> [ms...]
    this.characterErrors = {};     // expectedChar -> count
    this.characterAttempts = {};   // expectedChar -> count
    this.bigramLatencies = {};     // "ab" -> [ms...]
    this.bigramErrors = {};        // "ab" -> count
    this.confusionErrors = {};     // "expected->actual" -> count
    this.postErrorRecoveries = []; // [ms...]
    this.missedWords = [];
    this.replayLog = [];           // [[ms, 'i'|'b', val], ...]

    // DOM References
    this.containerEl = null;
    this.caretEl = null;
    this.ghostCaretEl = null;

    // Callbacks
    this.onTick = null;
    this.onComplete = null;
    this.onNeedMoreWords = null;
  }

  init(containerEl, caretEl, ghostCaretEl = null) {
    this.containerEl = containerEl;
    this.caretEl = caretEl;
    this.ghostCaretEl = ghostCaretEl;
  }

  setWords(wordList) {
    this.words = Array.isArray(wordList) ? [...wordList] : [];
    this.reset();
  }

  appendWords(moreWords) {
    if (!Array.isArray(moreWords) || moreWords.length === 0 || !this.containerEl) return;
    const startIdx = this.words.length;
    this.words.push(...moreWords);
    moreWords.forEach((wordText, offset) => {
      const { wordSpan, clusters } = this._buildWordElement(wordText, startIdx + offset);
      this.wordClusters.push(clusters);
      this.containerEl.appendChild(wordSpan);
    });
  }

  reset() {
    this.clearIntervals();
    this.currentWordIndex = 0;
    this.currentLetterIndex = 0;
    this.isTestRunning = false;
    this.isTestFinished = false;
    this.startTime = null;
    this.endTime = null;
    this.timeElapsed = 0;
    this.timeRemaining = this.timeLimit;

    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.errorKeystrokes = 0;
    this.extraKeystrokes = 0;

    this.timelineSamples = [];
    this.errorsThisSecond = 0;
    this.lastKeystrokeTimestamp = null;
    this.hasFirstKeystroke = false;
    this.lastTypedExpectedChar = null;
    this.lastErrorTimestamp = null;

    this.characterLatencies = {};
    this.characterErrors = {};
    this.characterAttempts = {};
    this.bigramLatencies = {};
    this.bigramErrors = {};
    this.confusionErrors = {};
    this.postErrorRecoveries = [];
    this.missedWords = [];
    this.replayLog = [];
    this.failedSuddenDeath = false;
    this.wordClusters = [];

    this.renderWords();
    this.updateCaretPosition();
    this.updateGhostCaret(0);

    if (this.caretEl) this.caretEl.classList.add('blink');

    if (this.onTick) {
      this.onTick(this.getLiveMetrics());
    }
  }

  /**
   * Splits a word into Unicode grapheme clusters so Arabic base letters and combining
   * diacritics (Tashkeel) stay inside a single span and preserve HarfBuzz shaping.
   */
  _tokenizeClusters(wordText) {
    const clusters = [];
    let i = 0;
    while (i < wordText.length) {
      const start = i;
      i++;
      while (i < wordText.length && ARABIC_COMBINING_RE.test(wordText[i])) {
        i++;
      }
      clusters.push({
        text: wordText.slice(start, i),
        startIdx: start,
        endIdx: i, // exclusive
        charResults: new Array(i - start).fill(null), // null | 'correct' | 'incorrect'
        el: null
      });
    }
    return clusters;
  }

  _buildWordElement(wordText, wordIdx) {
    const wordSpan = document.createElement('span');
    wordSpan.className = wordIdx === 0 ? 'word active-word' : 'word';
    wordSpan.dataset.wordIndex = wordIdx;

    const clusters = this._tokenizeClusters(wordText);
    clusters.forEach((c) => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = c.text;
      c.el = span;
      wordSpan.appendChild(span);
    });

    return { wordSpan, clusters };
  }

  renderWords() {
    if (!this.containerEl) return;
    this.containerEl.innerHTML = '';
    this.wordClusters = [];

    this.words.forEach((wordText, wIdx) => {
      const { wordSpan, clusters } = this._buildWordElement(wordText, wIdx);
      this.wordClusters.push(clusters);
      this.containerEl.appendChild(wordSpan);
    });

    this.containerEl.scrollTop = 0;
  }

  _syncClusterVisual(cluster) {
    if (!cluster || !cluster.el) return;
    cluster.el.classList.remove('correct', 'incorrect', 'partial');

    const hasIncorrect = cluster.charResults.some(r => r === 'incorrect');
    const allFilled = cluster.charResults.every(r => r !== null);
    const someFilled = cluster.charResults.some(r => r !== null);

    if (hasIncorrect) {
      cluster.el.classList.add('incorrect');
    } else if (allFilled) {
      cluster.el.classList.add('correct');
    } else if (someFilled) {
      cluster.el.classList.add('partial');
    }
  }

  _findClusterAtCharIdx(wordIdx, charIdx) {
    const clusters = this.wordClusters[wordIdx];
    if (!clusters) return null;
    for (let i = 0; i < clusters.length; i++) {
      const c = clusters[i];
      if (charIdx >= c.startIdx && charIdx < c.endIdx) {
        return { cluster: c, offset: charIdx - c.startIdx, clusterIdx: i };
      }
    }
    return null;
  }

  _updateActiveWordHighlight() {
    if (!this.containerEl) return;
    this.containerEl.querySelectorAll('.word.active-word').forEach(el => {
      el.classList.remove('active-word');
    });
    const activeEl = this.containerEl.querySelector(`[data-word-index="${this.currentWordIndex}"]`);
    if (activeEl) activeEl.classList.add('active-word');
  }

  startTest() {
    this.isTestRunning = true;
    this.startTime = performance.now();
    this.lastKeystrokeTimestamp = this.startTime;

    if (this.caretEl) this.caretEl.classList.remove('blink');

    let secondCounter = 0;
    this.sampleInterval = setInterval(() => {
      secondCounter++;
      const metrics = this.getLiveMetrics();
      this.timelineSamples.push({
        second: secondCounter,
        wpm: metrics.wpm,
        raw: metrics.rawWpm,
        errors: this.errorsThisSecond
      });
      this.errorsThisSecond = 0;
    }, 1000);

    this.timerInterval = setInterval(() => {
      if (!this.isTestRunning) return;

      const now = performance.now();
      this.timeElapsed = (now - this.startTime) / 1000;

      if (this.mode === 'time') {
        this.timeRemaining = Math.max(0, Math.ceil(this.timeLimit - this.timeElapsed));
        if (this.timeElapsed >= this.timeLimit) {
          this.finishTest();
          return;
        }
      }

      this.updateGhostCaret(this.timeElapsed);

      if (this.onTick) {
        this.onTick(this.getLiveMetrics());
      }
    }, 80);
  }

  /**
   * Handles 1-char input OR 2-char Arabic ligature keypress (لا / لأ / لإ / لآ).
   * Returns { isCorrect: boolean, isSpace: boolean } for audio/keyboard feedback.
   */
  handleInput(inputText) {
    if (this.isTestFinished || !inputText) return { isCorrect: true, isSpace: false };
    if (!this.isTestRunning) {
      this.startTest();
    }

    const now = performance.now();
    const rawIki = this.hasFirstKeystroke && this.lastKeystrokeTimestamp
      ? now - this.lastKeystrokeTimestamp
      : null;
    this.lastKeystrokeTimestamp = now;
    this.hasFirstKeystroke = true;

    if (this.replayLog.length < 800) {
      this.replayLog.push([Math.round(now - this.startTime), 'i', inputText]);
    }

    const currentTargetWord = this.words[this.currentWordIndex];
    const wordEl = this.containerEl.querySelector(`[data-word-index="${this.currentWordIndex}"]`);
    if (!wordEl || currentTargetWord === undefined) return { isCorrect: false, isSpace: false };

    // Case 1: Space bar advances to next word
    if (inputText === ' ') {
      this.totalKeystrokes++;
      if (this.currentLetterIndex < currentTargetWord.length) {
        const clusters = this.wordClusters[this.currentWordIndex] || [];
        for (let i = this.currentLetterIndex; i < currentTargetWord.length; i++) {
          const expectedSkipped = currentTargetWord[i];
          this.characterAttempts[expectedSkipped] = (this.characterAttempts[expectedSkipped] || 0) + 1;
          this.characterErrors[expectedSkipped] = (this.characterErrors[expectedSkipped] || 0) + 1;
          const info = this._findClusterAtCharIdx(this.currentWordIndex, i);
          if (info) {
            info.cluster.charResults[info.offset] = 'incorrect';
            this._syncClusterVisual(info.cluster);
          }
        }
        const missedCount = currentTargetWord.length - this.currentLetterIndex;
        this.errorKeystrokes += missedCount;
        this.errorsThisSecond += missedCount;
        this.lastErrorTimestamp = now;
        if (!this.missedWords.includes(currentTargetWord)) {
          this.missedWords.push(currentTargetWord);
        }
        if (this.difficulty === 'sudden_death') {
          this.failedSuddenDeath = true;
          this.finishTest();
          return { isCorrect: false, isSpace: true };
        }
      } else {
        // Clean word transition space counts as a correct keystroke
        this.correctKeystrokes++;
        if (this.lastErrorTimestamp) {
          const rec = now - this.lastErrorTimestamp;
          if (rec <= 3000) this.postErrorRecoveries.push(rec);
          this.lastErrorTimestamp = null;
        }
      }

      this.lastTypedExpectedChar = null;
      this.currentWordIndex++;
      this.currentLetterIndex = 0;

      // Infinite stream refill in Time mode
      if (this.mode === 'time' && this.currentWordIndex >= this.words.length - 30 && this.onNeedMoreWords) {
        this.onNeedMoreWords();
      }

      if (this.currentWordIndex >= this.words.length) {
        this.finishTest();
        return { isCorrect: true, isSpace: true };
      }

      this._updateActiveWordHighlight();
      this.adjustScroll();
      this.updateCaretPosition();
      return { isCorrect: true, isSpace: true };
    }

    // Case 2: Arabic physical 2-char ligature key (لا / لأ / لإ / لآ)
    const remainingSlice = currentTargetWord.slice(this.currentLetterIndex, this.currentLetterIndex + 2);
    if (ARABIC_LIGATURES.has(inputText) && remainingSlice === inputText) {
      let result = { isCorrect: true, isSpace: false };
      for (let k = 0; k < inputText.length; k++) {
        result = this._processSingleChar(inputText[k], k === 0 ? rawIki : 40, now, currentTargetWord, wordEl);
        if (this.isTestFinished) break;
      }
      return result;
    }

    // Standard single-character processing
    let overallCorrect = true;
    for (let k = 0; k < inputText.length; k++) {
      const res = this._processSingleChar(inputText[k], k === 0 ? rawIki : 40, now, currentTargetWord, wordEl);
      if (!res.isCorrect) overallCorrect = false;
      if (this.isTestFinished) break;
    }
    return { isCorrect: overallCorrect, isSpace: false };
  }

  _processSingleChar(inputChar, rawIki, now, currentTargetWord, wordEl) {
    this.totalKeystrokes++;

    if (this.currentLetterIndex < currentTargetWord.length) {
      const expectedChar = currentTargetWord[this.currentLetterIndex];
      const info = this._findClusterAtCharIdx(this.currentWordIndex, this.currentLetterIndex);

      this.characterAttempts[expectedChar] = (this.characterAttempts[expectedChar] || 0) + 1;

      // Record valid IKI under expectedChar (exclude idle pauses > 2000ms)
      const validIki = rawIki !== null && rawIki > 0 && rawIki <= 2000 ? rawIki : null;
      if (validIki !== null) {
        if (!this.characterLatencies[expectedChar]) this.characterLatencies[expectedChar] = [];
        this.characterLatencies[expectedChar].push(validIki);

        if (this.lastTypedExpectedChar && this.currentLetterIndex > 0) {
          const bg = this.lastTypedExpectedChar + expectedChar;
          if (!this.bigramLatencies[bg]) this.bigramLatencies[bg] = [];
          this.bigramLatencies[bg].push(validIki);
        }
      }

      const isCorrect = inputChar === expectedChar;
      if (isCorrect) {
        if (info) {
          info.cluster.charResults[info.offset] = 'correct';
          this._syncClusterVisual(info.cluster);
        }
        this.correctKeystrokes++;

        if (this.lastErrorTimestamp) {
          const recoveryMs = now - this.lastErrorTimestamp;
          if (recoveryMs <= 3000) {
            this.postErrorRecoveries.push(recoveryMs);
          }
          this.lastErrorTimestamp = null;
        }
      } else {
        if (info) {
          info.cluster.charResults[info.offset] = 'incorrect';
          this._syncClusterVisual(info.cluster);
        }
        this.errorKeystrokes++;
        this.errorsThisSecond++;
        this.lastErrorTimestamp = now;

        this.characterErrors[expectedChar] = (this.characterErrors[expectedChar] || 0) + 1;
        if (inputChar && inputChar !== ' ') {
          const confKey = `${expectedChar}->${inputChar}`;
          this.confusionErrors[confKey] = (this.confusionErrors[confKey] || 0) + 1;
        }
        if (this.lastTypedExpectedChar && this.currentLetterIndex > 0) {
          const bg = this.lastTypedExpectedChar + expectedChar;
          this.bigramErrors[bg] = (this.bigramErrors[bg] || 0) + 1;
        }

        if (!this.missedWords.includes(currentTargetWord)) {
          this.missedWords.push(currentTargetWord);
        }

        if (this.difficulty === 'sudden_death') {
          this.failedSuddenDeath = true;
          this.finishTest();
          return { isCorrect: false, isSpace: false };
        }

        if (this.strictMode || this.difficulty === 'strict') {
          this.updateCaretPosition();
          return { isCorrect: false, isSpace: false };
        }
      }

      this.lastTypedExpectedChar = expectedChar;
      this.currentLetterIndex++;

      // Check completion on last word in non-time modes (only auto-finish if word has no errors)
      if (
        this.mode !== 'time' &&
        this.currentWordIndex === this.words.length - 1 &&
        this.currentLetterIndex === currentTargetWord.length
      ) {
        const wordHasErrors = wordEl.querySelector('.incorrect, .extra');
        if (!wordHasErrors) {
          this.finishTest();
          return { isCorrect, isSpace: false };
        }
      }

      this.updateCaretPosition();
      return { isCorrect, isSpace: false };
    }

    // Extra characters beyond target word length
    const extraSpan = document.createElement('span');
    extraSpan.className = 'letter extra';
    extraSpan.textContent = inputChar;
    wordEl.appendChild(extraSpan);

    this.extraKeystrokes++;
    this.errorKeystrokes++;
    this.errorsThisSecond++;
    this.lastErrorTimestamp = now;
    this.currentLetterIndex++;

    if (!this.missedWords.includes(currentTargetWord)) {
      this.missedWords.push(currentTargetWord);
    }

    if (this.difficulty === 'sudden_death') {
      this.failedSuddenDeath = true;
      this.finishTest();
      return { isCorrect: false, isSpace: false };
    }

    this.updateCaretPosition();
    return { isCorrect: false, isSpace: false };
  }

  handleBackspace(ctrl = false) {
    if (this.isTestFinished || !this.isTestRunning) return;

    if (this.replayLog.length < 800 && this.startTime) {
      this.replayLog.push([Math.round(performance.now() - this.startTime), 'b', ctrl ? 2 : 1]);
    }

    const wordEl = this.containerEl.querySelector(`[data-word-index="${this.currentWordIndex}"]`);
    if (!wordEl) return;

    if (this.currentLetterIndex > 0) {
      if (ctrl) {
        while (this.currentLetterIndex > 0) {
          this._backspaceSingleChar(wordEl);
        }
      } else {
        this._backspaceSingleChar(wordEl);
      }
      this.lastTypedExpectedChar = this.currentLetterIndex > 0
        ? this.words[this.currentWordIndex][this.currentLetterIndex - 1]
        : null;
      this.updateCaretPosition();
    } else if (this.currentWordIndex > 0) {
      // Allow stepping back into previous word only if it contained errors
      const prevWordEl = this.containerEl.querySelector(`[data-word-index="${this.currentWordIndex - 1}"]`);
      if (prevWordEl && prevWordEl.querySelector('.incorrect, .extra')) {
        this.currentWordIndex--;
        const prevTarget = this.words[this.currentWordIndex];
        const extraCount = prevWordEl.querySelectorAll('.extra').length;
        this.currentLetterIndex = prevTarget.length + extraCount;
        this.lastTypedExpectedChar = null;
        this._updateActiveWordHighlight();
        this.adjustScroll();
        this.updateCaretPosition();
      }
    }
  }

  _backspaceSingleChar(wordEl) {
    const currentTargetWord = this.words[this.currentWordIndex];
    if (this.currentLetterIndex > currentTargetWord.length) {
      const extraSpan = wordEl.lastChild;
      if (extraSpan && extraSpan.classList.contains('extra')) {
        wordEl.removeChild(extraSpan);
      }
    } else {
      const info = this._findClusterAtCharIdx(this.currentWordIndex, this.currentLetterIndex - 1);
      if (info) {
        info.cluster.charResults[info.offset] = null;
        this._syncClusterVisual(info.cluster);
      }
    }
    this.currentLetterIndex--;
  }

  _getCaretTargetElement(wordIdx, charIdx) {
    const clusters = this.wordClusters[wordIdx];
    const wordEl = this.containerEl.querySelector(`[data-word-index="${wordIdx}"]`);
    if (!wordEl || !clusters || clusters.length === 0) return null;

    const targetWord = this.words[wordIdx];
    if (charIdx < targetWord.length) {
      const info = this._findClusterAtCharIdx(wordIdx, charIdx);
      if (info) return { el: info.cluster.el, isAfter: false };
    }
    return { el: wordEl.lastChild, isAfter: true };
  }

  _positionCaretEl(caretEl, targetEl, isAfter) {
    if (!caretEl || !targetEl || !this.containerEl) return;
    const isRtl = getComputedStyle(this.containerEl).direction === 'rtl';
    const parentRect = caretEl.parentElement.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    if (targetRect.width === 0 && targetRect.height === 0) return;

    const cStyle = caretEl.dataset.caretStyle || 'line';
    const charW = Math.max(10, targetRect.width);

    if (cStyle === 'block' || cStyle === 'underline') {
      const leftPos = isRtl
        ? (isAfter ? targetRect.left - parentRect.left - 12 : targetRect.left - parentRect.left)
        : (isAfter ? targetRect.right - parentRect.left + 1 : targetRect.left - parentRect.left);
      const width = isAfter ? 11 : charW;
      if (cStyle === 'block') {
        const topPos = targetRect.top - parentRect.top + (targetEl.offsetHeight * 0.08);
        const caretHeight = Math.max(22, targetEl.offsetHeight * 0.84);
        caretEl.style.width = `${width}px`;
        caretEl.style.height = `${caretHeight}px`;
        caretEl.style.transform = `translate(${leftPos}px, ${topPos}px)`;
      } else {
        const topPos = targetRect.bottom - parentRect.top - 3;
        caretEl.style.width = `${width}px`;
        caretEl.style.height = '3px';
        caretEl.style.transform = `translate(${leftPos}px, ${topPos}px)`;
      }
      return;
    }

    caretEl.style.width = '2.5px';
    const leftPos = isRtl
      ? (isAfter ? targetRect.left - parentRect.left - 3 : targetRect.right - parentRect.left - 1)
      : (isAfter ? targetRect.right - parentRect.left + 1 : targetRect.left - parentRect.left - 1);

    const topPos = targetRect.top - parentRect.top + (targetEl.offsetHeight * 0.08);
    const caretHeight = Math.max(24, targetEl.offsetHeight * 0.84);

    caretEl.style.transform = `translate(${leftPos}px, ${topPos}px)`;
    caretEl.style.height = `${caretHeight}px`;
  }

  updateCaretPosition() {
    if (!this.caretEl || !this.containerEl) return;
    const target = this._getCaretTargetElement(this.currentWordIndex, this.currentLetterIndex);
    if (target) {
      this._positionCaretEl(this.caretEl, target.el, target.isAfter);
    }
  }

  updateGhostCaret(elapsedSec) {
    if (!this.ghostCaretEl || !this.containerEl) return;
    const hasPbTimeline = Array.isArray(this.pbGhostTimeline) && this.pbGhostTimeline.length > 1;
    if ((!this.ghostWpm || this.ghostWpm <= 0) && !hasPbTimeline) {
      this.ghostCaretEl.style.opacity = '0';
      return;
    }
    if (!this.isTestRunning) {
      this.ghostCaretEl.style.opacity = '0';
      return;
    }

    let remainingChars = 0;
    if (hasPbTimeline) {
      const elapsedMs = elapsedSec * 1000;
      let foundChars = 0;
      for (let i = 0; i < this.pbGhostTimeline.length; i++) {
        if (this.pbGhostTimeline[i][0] <= elapsedMs) {
          foundChars = this.pbGhostTimeline[i][1];
        } else {
          break;
        }
      }
      remainingChars = foundChars;
    } else {
      const charsPerSec = (this.ghostWpm * 5) / 60;
      remainingChars = Math.floor(elapsedSec * charsPerSec);
    }

    let wIdx = 0;
    while (wIdx < this.words.length - 1 && remainingChars > this.words[wIdx].length) {
      remainingChars -= (this.words[wIdx].length + 1); // +1 for space
      wIdx++;
    }

    const cIdx = Math.min(remainingChars, this.words[wIdx] ? this.words[wIdx].length : 0);
    const target = this._getCaretTargetElement(wIdx, cIdx);
    if (target) {
      this.ghostCaretEl.style.opacity = '0.55';
      this._positionCaretEl(this.ghostCaretEl, target.el, target.isAfter);
    }
  }

  recalculateCaret() {
    this.updateCaretPosition();
    if (this.isTestRunning) {
      this.updateGhostCaret(this.timeElapsed);
    }
  }

  adjustScroll() {
    if (!this.containerEl) return;
    const wordEl = this.containerEl.querySelector(`[data-word-index="${this.currentWordIndex}"]`);
    if (!wordEl) return;

    const containerTop = this.containerEl.offsetTop;
    const wordTop = wordEl.offsetTop;

    if (wordTop - containerTop > 48) {
      this.containerEl.scrollTop = (wordTop - containerTop) - 42;
    }
  }

  getNextTargetInfo() {
    if (this.currentWordIndex >= this.words.length) return { char: null, nextPair: '' };
    const currentWord = this.words[this.currentWordIndex];
    if (this.currentLetterIndex < currentWord.length) {
      return {
        char: currentWord[this.currentLetterIndex],
        nextPair: currentWord.slice(this.currentLetterIndex, this.currentLetterIndex + 2)
      };
    }
    return { char: ' ', nextPair: '' };
  }

  getNextTargetChar() {
    return this.getNextTargetInfo().char;
  }

  getLiveMetrics() {
    const elapsedMinutes = Math.max(0.01, this.timeElapsed / 60);
    const wpm = Math.round((this.correctKeystrokes / 5) / elapsedMinutes);
    const rawWpm = Math.round((this.totalKeystrokes / 5) / elapsedMinutes);
    const accuracy = this.totalKeystrokes === 0
      ? 100
      : Math.max(0, Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100));
    const cpm = Math.round(this.correctKeystrokes / elapsedMinutes);

    return {
      wpm: Number.isFinite(wpm) ? wpm : 0,
      rawWpm: Number.isFinite(rawWpm) ? rawWpm : 0,
      accuracy: Number.isFinite(accuracy) ? accuracy : 100,
      cpm: Number.isFinite(cpm) ? cpm : 0,
      timeRemaining: this.timeRemaining,
      timeElapsed: Math.round(this.timeElapsed),
      totalKeystrokes: this.totalKeystrokes,
      correctKeystrokes: this.correctKeystrokes,
      errorKeystrokes: this.errorKeystrokes,
      extraKeystrokes: this.extraKeystrokes
    };
  }

  finishTest() {
    if (this.isTestFinished) return;
    this.isTestFinished = true;
    this.isTestRunning = false;
    this.endTime = performance.now();
    this.timeElapsed = Math.max(0.5, (this.endTime - this.startTime) / 1000);

    this.clearIntervals();
    if (this.ghostCaretEl) this.ghostCaretEl.style.opacity = '0';

    const summary = this.getLiveMetrics();

    // Consistency % via Coefficient of Variation of Raw/Net sample WPM
    let consistency = 100;
    if (this.timelineSamples.length > 2) {
      const wpms = this.timelineSamples.map(s => s.raw);
      const mean = wpms.reduce((a, b) => a + b, 0) / wpms.length;
      const variance = wpms.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / wpms.length;
      const stdDev = Math.sqrt(variance);
      const coeffVar = mean > 0 ? stdDev / mean : 0;
      consistency = Math.max(0, Math.round(100 * (1 - coeffVar)));
    }

    const postErrorAvgMs = this.postErrorRecoveries.length > 0
      ? Math.round(this.postErrorRecoveries.reduce((a, b) => a + b, 0) / this.postErrorRecoveries.length)
      : 0;

    summary.consistency = consistency;
    summary.postErrorAvgMs = postErrorAvgMs;
    summary.failedSuddenDeath = this.failedSuddenDeath;
    summary.timelineSamples = this.timelineSamples;
    summary.characterErrors = this.characterErrors;
    summary.characterLatencies = this.characterLatencies;
    summary.characterAttempts = this.characterAttempts;
    summary.bigramLatencies = this.bigramLatencies;
    summary.bigramErrors = this.bigramErrors;
    summary.confusionErrors = this.confusionErrors;
    summary.missedWords = this.missedWords;
    summary.replayData = {
      words: this.words.slice(0, Math.min(this.words.length, this.currentWordIndex + 4)),
      events: this.replayLog
    };

    if (this.onComplete) {
      this.onComplete(summary);
    }
  }

  clearIntervals() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    if (this.sampleInterval) clearInterval(this.sampleInterval);
    this.timerInterval = null;
    this.sampleInterval = null;
  }
}

window.TypingEngine = TypingEngine;
