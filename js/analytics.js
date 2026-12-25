/**
 * Antigravity Typing Trainer - Analytics, Confusion Matrix, 10-Finger Telemetry,
 * Real PB Ghost Storage, Book Progress, JSON Backup & Interactive Canvas Charts
 */

class AnalyticsManager {
  constructor() {
    this.historyKey = 'antigravity_typing_history_v2';
    this.legacyHistoryKey = 'antigravity_typing_history_v1';
    this.profilesKey = 'antigravity_typing_profiles_v2';
    this.settingsKey = 'antigravity_typing_settings_v2';
    this.pbGhostsKey = 'antigravity_typing_pb_ghosts_v1';
    this.bookStateKey = 'antigravity_typing_book_v1';
    this._chartHoverCleanup = null;
  }

  // -------------------------------------------------------------
  // Settings & Book State Persistence
  // -------------------------------------------------------------
  getSettings() {
    try {
      const raw = localStorage.getItem(this.settingsKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  saveSettings(settings) {
    try {
      localStorage.setItem(this.settingsKey, JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save settings:', e);
    }
  }

  getBookState() {
    try {
      const raw = localStorage.getItem(this.bookStateKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  saveBookState(bookObj) {
    try {
      localStorage.setItem(this.bookStateKey, JSON.stringify(bookObj));
    } catch (e) {
      console.warn('Could not save book state:', e);
    }
  }

  // -------------------------------------------------------------
  // Real Personal Best Ghost Replay Storage
  // -------------------------------------------------------------
  getPbGhosts() {
    try {
      const raw = localStorage.getItem(this.pbGhostsKey);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  getPbGhostTimeline(lang = 'ar', mode = 'time') {
    const ghosts = this.getPbGhosts();
    const entry = ghosts[`${lang}_${mode}`];
    return entry && Array.isArray(entry.timeline) ? entry.timeline : null;
  }

  maybeSavePbGhost(lang, mode, summary) {
    try {
      if (!summary || summary.wpm <= 0 || summary.accuracy < 90) return false;
      if (!summary.replayData || !Array.isArray(summary.replayData.events)) return false;

      const ghosts = this.getPbGhosts();
      const key = `${lang}_${mode}`;
      if (ghosts[key] && ghosts[key].wpm >= summary.wpm) return false;

      // Build compact [[ms, cumulativeChars], ...] timeline
      const timeline = [];
      let chars = 0;
      for (const ev of summary.replayData.events) {
        const [ms, type, val] = ev;
        if (type === 'i') {
          chars += String(val || '').length;
        } else if (type === 'b') {
          chars = Math.max(0, chars - (val === 2 ? 4 : 1));
        }
        timeline.push([ms, chars]);
      }

      if (timeline.length >= 2) {
        ghosts[key] = { wpm: summary.wpm, date: new Date().toISOString(), timeline };
        localStorage.setItem(this.pbGhostsKey, JSON.stringify(ghosts));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  // -------------------------------------------------------------
  // Session History Persistence
  // -------------------------------------------------------------
  getHistory() {
    try {
      const raw = localStorage.getItem(this.historyKey) || localStorage.getItem(this.legacyHistoryKey);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  clearHistory() {
    try {
      localStorage.removeItem(this.historyKey);
      localStorage.removeItem(this.legacyHistoryKey);
    } catch {}
  }

  saveSession(sessionData) {
    try {
      const history = this.getHistory();
      const record = {
        id: Date.now(),
        date: new Date().toISOString(),
        lang: sessionData.lang,
        mode: sessionData.mode,
        subConfig: sessionData.subConfig || null,
        wpm: sessionData.wpm,
        rawWpm: sessionData.rawWpm,
        accuracy: sessionData.accuracy,
        consistency: sessionData.consistency,
        postErrorAvgMs: sessionData.postErrorAvgMs || 0,
        timeElapsed: Math.round(sessionData.timeElapsed || 0),
        weakKeys: sessionData.weakKeys || [],
        weakBigrams: sessionData.weakBigrams || []
      };
      history.unshift(record);
      if (history.length > 150) history.pop();
      localStorage.setItem(this.historyKey, JSON.stringify(history));
      return record;
    } catch (e) {
      console.warn('Could not save session:', e);
      return null;
    }
  }

  getBestWpm(lang = 'ar') {
    const langHistory = this.getHistory().filter(h => h.lang === lang);
    if (langHistory.length === 0) return 0;
    return Math.max(...langHistory.map(h => h.wpm || 0));
  }

  getSummaryStats(lang = 'all') {
    const all = this.getHistory();
    const list = lang === 'all' ? all : all.filter(h => h.lang === lang);
    if (list.length === 0) {
      return { count: 0, bestWpm: 0, avgWpm: 0, avgAcc: 0 };
    }
    const bestWpm = Math.max(...list.map(h => h.wpm || 0));
    const avgWpm = Math.round(list.reduce((s, h) => s + (h.wpm || 0), 0) / list.length);
    const avgAcc = Math.round(list.reduce((s, h) => s + (h.accuracy || 0), 0) / list.length);
    return { count: list.length, bestWpm, avgWpm, avgAcc };
  }

  // -------------------------------------------------------------
  // Keybr Confidence, Confusion Matrix, Bigrams & Daily Practice
  // -------------------------------------------------------------
  _getLocalDateKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  _defaultStore() {
    const buildLangStore = (lang) => {
      const curriculum = (window.LETTER_CURRICULUM && window.LETTER_CURRICULUM[lang]) || [];
      const initialCount = (window.INITIAL_UNLOCKED_COUNT && window.INITIAL_UNLOCKED_COUNT[lang]) || 8;
      const letters = {};
      curriculum.forEach((ch, idx) => {
        letters[ch] = {
          emaLatency: 420,
          emaErrorRate: 0.05,
          samples: 0,
          confidence: 0,
          unlocked: idx < initialCount
        };
      });
      return {
        letters,
        bigrams: {},
        confusions: {},
        unlockedCount: initialCount
      };
    };

    return {
      ar: buildLangStore('ar'),
      en: buildLangStore('en'),
      daily: {
        todayDate: this._getLocalDateKey(),
        todaySeconds: 0,
        todaySessions: 0,
        streakDays: 0,
        lastActiveDate: null,
        goalSeconds: 900
      }
    };
  }

  getProfilesStore() {
    try {
      const raw = localStorage.getItem(this.profilesKey);
      const store = raw ? JSON.parse(raw) : this._defaultStore();
      if (store.ar && !store.ar.confusions) store.ar.confusions = {};
      if (store.en && !store.en.confusions) store.en.confusions = {};
      const today = this._getLocalDateKey();
      if (!store.daily) store.daily = this._defaultStore().daily;
      if (store.daily.todayDate !== today) {
        const prevDate = store.daily.lastActiveDate;
        if (prevDate) {
          const diffDays = Math.round(
            (new Date(today) - new Date(prevDate)) / (1000 * 60 * 60 * 24)
          );
          if (diffDays > 1) {
            store.daily.streakDays = 0;
          }
        }
        store.daily.todayDate = today;
        store.daily.todaySeconds = 0;
        store.daily.todaySessions = 0;
        localStorage.setItem(this.profilesKey, JSON.stringify(store));
      }
      return store;
    } catch {
      return this._defaultStore();
    }
  }

  saveProfilesStore(store) {
    try {
      localStorage.setItem(this.profilesKey, JSON.stringify(store));
    } catch (e) {
      console.warn('Could not save profiles store:', e);
    }
  }

  getLanguageProfile(lang = 'ar') {
    const store = this.getProfilesStore();
    return store[lang] || this._defaultStore()[lang];
  }

  getUnlockedLetters(lang = 'ar') {
    const profile = this.getLanguageProfile(lang);
    const curriculum = (window.LETTER_CURRICULUM && window.LETTER_CURRICULUM[lang]) || [];
    return curriculum.filter(ch => profile.letters[ch] && profile.letters[ch].unlocked);
  }

  getDailyStats() {
    return this.getProfilesStore().daily;
  }

  _computeConfidence(emaLatency, emaErrorRate, samples, targetWpm = 45) {
    if (!samples || samples <= 0) return 0;
    const targetCharMs = 60000 / Math.max(15, targetWpm * 5);
    const speedScore = Math.min(1.12, targetCharMs / Math.max(85, emaLatency));
    const accuracyScore = Math.max(0, Math.min(1, 1 - emaErrorRate * 5));
    const sampleFactor = Math.min(1, Math.max(0.18, samples / 16));
    return Math.round(Math.max(0, Math.min(100, speedScore * accuracyScore * sampleFactor * 100)));
  }

  recomputeAllConfidences(lang, targetWpm = 45) {
    const store = this.getProfilesStore();
    const langStore = store[lang];
    if (!langStore) return;
    Object.values(langStore.letters).forEach(entry => {
      entry.confidence = this._computeConfidence(
        entry.emaLatency,
        entry.emaErrorRate,
        entry.samples,
        targetWpm
      );
    });
    this.saveProfilesStore(store);
  }

  recordSessionTelemetry(lang, summary, targetWpm = 45, progressiveUnlock = true) {
    const store = this.getProfilesStore();
    const langStore = store[lang] || this._defaultStore()[lang];
    if (!langStore.confusions) langStore.confusions = {};
    const curriculum = (window.LETTER_CURRICULUM && window.LETTER_CURRICULUM[lang]) || [];

    const alpha = 0.28;
    const charAttempts = summary.characterAttempts || {};
    const charErrors = summary.characterErrors || {};
    const charLatencies = summary.characterLatencies || {};

    for (const [ch, attempts] of Object.entries(charAttempts)) {
      if (!ch || ch === ' ' || attempts <= 0) continue;
      if (!langStore.letters[ch]) {
        langStore.letters[ch] = {
          emaLatency: 400,
          emaErrorRate: 0.05,
          samples: 0,
          confidence: 0,
          unlocked: true
        };
      }
      const entry = langStore.letters[ch];
      const lats = charLatencies[ch] || [];
      const sessionAvgLat = lats.length > 0
        ? lats.reduce((a, b) => a + b, 0) / lats.length
        : entry.emaLatency;
      const errCount = charErrors[ch] || 0;
      const sessionErrRate = Math.min(1, errCount / attempts);

      if (entry.samples === 0) {
        entry.emaLatency = sessionAvgLat;
        entry.emaErrorRate = sessionErrRate;
      } else {
        entry.emaLatency = (1 - alpha) * entry.emaLatency + alpha * sessionAvgLat;
        entry.emaErrorRate = (1 - alpha) * entry.emaErrorRate + alpha * sessionErrRate;
      }
      entry.samples += attempts;
      entry.confidence = this._computeConfidence(
        entry.emaLatency,
        entry.emaErrorRate,
        entry.samples,
        targetWpm
      );
    }

    // Update bigram IKI transitions
    const bigramLatencies = summary.bigramLatencies || {};
    const bigramErrors = summary.bigramErrors || {};
    for (const [bg, lats] of Object.entries(bigramLatencies)) {
      if (!bg || bg.includes(' ') || lats.length === 0) continue;
      const avgLat = lats.reduce((a, b) => a + b, 0) / lats.length;
      const err = bigramErrors[bg] || 0;
      if (!langStore.bigrams[bg]) {
        langStore.bigrams[bg] = { emaLatency: avgLat, errors: err, count: lats.length };
      } else {
        const b = langStore.bigrams[bg];
        b.emaLatency = (1 - alpha) * b.emaLatency + alpha * avgLat;
        b.errors += err;
        b.count += lats.length;
      }
    }

    // Update Confusion Matrix pairs ("expected->actual")
    const confusionErrors = summary.confusionErrors || {};
    for (const [pairKey, cnt] of Object.entries(confusionErrors)) {
      langStore.confusions[pairKey] = (langStore.confusions[pairKey] || 0) + cnt;
    }

    // Check Progressive Unlocking threshold
    let newlyUnlocked = null;
    if (progressiveUnlock) {
      const unlockedList = curriculum.filter(ch => langStore.letters[ch] && langStore.letters[ch].unlocked);
      const lockedNext = curriculum.find(ch => langStore.letters[ch] && !langStore.letters[ch].unlocked);

      if (lockedNext && unlockedList.length > 0) {
        const allReady = unlockedList.every(ch => {
          const e = langStore.letters[ch];
          return e.samples >= 8 && e.confidence >= 78;
        });
        if (allReady) {
          langStore.letters[lockedNext].unlocked = true;
          langStore.unlockedCount = unlockedList.length + 1;
          newlyUnlocked = lockedNext;
        }
      }
    }

    // Update daily spaced-practice goal & streak
    const today = this._getLocalDateKey();
    const daily = store.daily;
    if (daily.lastActiveDate !== today) {
      if (daily.lastActiveDate) {
        const diff = Math.round((new Date(today) - new Date(daily.lastActiveDate)) / (1000 * 60 * 60 * 24));
        daily.streakDays = diff === 1 ? daily.streakDays + 1 : 1;
      } else {
        daily.streakDays = 1;
      }
      daily.lastActiveDate = today;
    }
    daily.todaySeconds += Math.max(1, Math.round(summary.timeElapsed || 0));
    daily.todaySessions += 1;

    store[lang] = langStore;
    this.saveProfilesStore(store);

    return { newlyUnlocked, daily };
  }

  getTopConfusions(lang = 'ar', sessionConfusions = {}) {
    const langStore = this.getLanguageProfile(lang);
    const stored = langStore.confusions || {};
    return Object.entries(stored)
      .map(([key, count]) => {
        const [expected, actual] = key.split('->');
        const recentWeight = (sessionConfusions && sessionConfusions[key]) ? 1000 : 0;
        return { expected, actual, count, sortScore: count + recentWeight };
      })
      .filter(x => x.expected && x.actual && x.count > 0)
      .sort((a, b) => b.sortScore - a.sortScore)
      .slice(0, 6);
  }

  /**
   * Computes 10-Finger & Left/Right Hand ergonomic performance breakdown
   */
  computeFingerAnalytics(lang = 'ar', getFingerForCharFn) {
    const langStore = this.getLanguageProfile(lang);
    const fingerOrder = [
      'l-pinky', 'l-ring', 'l-middle', 'l-index',
      'r-index', 'r-middle', 'r-ring', 'r-pinky'
    ];
    const buckets = {};
    fingerOrder.forEach(f => {
      buckets[f] = { totalSamples: 0, weightedLat: 0, weightedErr: 0 };
    });

    for (const [ch, st] of Object.entries(langStore.letters || {})) {
      if (!st || !st.samples || st.samples <= 0) continue;
      const f = getFingerForCharFn ? getFingerForCharFn(ch) : null;
      if (f && buckets[f]) {
        buckets[f].totalSamples += st.samples;
        buckets[f].weightedLat += st.emaLatency * st.samples;
        buckets[f].weightedErr += st.emaErrorRate * st.samples;
      }
    }

    const fingers = fingerOrder.map(f => {
      const b = buckets[f];
      if (b.totalSamples === 0) {
        return { finger: f, wpm: 0, accuracy: 100, samples: 0 };
      }
      const avgLat = b.weightedLat / b.totalSamples;
      const avgErr = b.weightedErr / b.totalSamples;
      const wpm = Math.round(60000 / Math.max(80, avgLat) / 5);
      const accuracy = Math.max(0, Math.round((1 - avgErr) * 100));
      return { finger: f, wpm, accuracy, samples: b.totalSamples };
    });

    const leftSamples = ['l-pinky', 'l-ring', 'l-middle', 'l-index']
      .reduce((s, f) => s + buckets[f].totalSamples, 0);
    const rightSamples = ['r-index', 'r-middle', 'r-ring', 'r-pinky']
      .reduce((s, f) => s + buckets[f].totalSamples, 0);
    const totalHandSamples = leftSamples + rightSamples;

    const leftShare = totalHandSamples > 0 ? Math.round((leftSamples / totalHandSamples) * 100) : 50;
    const rightShare = 100 - leftShare;

    return { fingers, leftShare, rightShare };
  }

  getWeakKeys(characterErrors = {}, characterLatencies = {}, characterAttempts = {}) {
    const keys = new Set([
      ...Object.keys(characterErrors || {}),
      ...Object.keys(characterLatencies || {})
    ]);
    const combined = [];

    for (const char of keys) {
      if (!char || char.trim() === '') continue;
      const errCount = characterErrors[char] || 0;
      const lats = characterLatencies[char] || [];
      const avgLatency = lats.length > 0
        ? Math.round(lats.reduce((a, b) => a + b, 0) / lats.length)
        : 0;
      const attempts = characterAttempts[char] || lats.length || 1;
      const score = errCount * 240 + avgLatency;

      if (errCount > 0 || avgLatency > 320) {
        combined.push({ char, errors: errCount, attempts, avgLatency, score });
      }
    }

    combined.sort((a, b) => b.errors - a.errors || b.avgLatency - a.avgLatency);
    return combined.slice(0, 6);
  }

  getWeakBigrams(bigramLatencies = {}, bigramErrors = {}) {
    const list = [];
    const keys = new Set([
      ...Object.keys(bigramLatencies || {}),
      ...Object.keys(bigramErrors || {})
    ]);
    for (const bg of keys) {
      if (!bg || bg.includes(' ') || bg.length < 2) continue;
      const lats = bigramLatencies[bg] || [];
      const err = bigramErrors[bg] || 0;
      const avgLatency = lats.length > 0
        ? Math.round(lats.reduce((a, b) => a + b, 0) / lats.length)
        : 0;
      if (avgLatency > 220 || err > 0) {
        list.push({ bigram: bg, avgLatency, errors: err, score: err * 250 + avgLatency });
      }
    }
    list.sort((a, b) => b.score - a.score);
    return list.slice(0, 6);
  }

  // -------------------------------------------------------------
  // Full Backup Export & Import (JSON)
  // -------------------------------------------------------------
  exportBackupJson() {
    const payload = {
      app: 'AntigravityType',
      version: 2,
      exportedAt: new Date().toISOString(),
      settings: this.getSettings(),
      history: this.getHistory(),
      profiles: this.getProfilesStore(),
      pbGhosts: this.getPbGhosts(),
      bookState: this.getBookState()
    };
    return JSON.stringify(payload, null, 2);
  }

  importBackupJson(jsonString) {
    const parsed = JSON.parse(jsonString);
    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Invalid backup file');
    }
    if (parsed.settings) localStorage.setItem(this.settingsKey, JSON.stringify(parsed.settings));
    if (Array.isArray(parsed.history)) localStorage.setItem(this.historyKey, JSON.stringify(parsed.history));
    if (parsed.profiles) localStorage.setItem(this.profilesKey, JSON.stringify(parsed.profiles));
    if (parsed.pbGhosts) localStorage.setItem(this.pbGhostsKey, JSON.stringify(parsed.pbGhosts));
    if (parsed.bookState) localStorage.setItem(this.bookStateKey, JSON.stringify(parsed.bookState));
    return true;
  }

  // -------------------------------------------------------------
  // Historical Progression Chart (Inside History Modal)
  // -------------------------------------------------------------
  renderHistoryTrendChart(canvasEl, records = [], lang = 'ar') {
    if (!canvasEl) return;
    const ctx = canvasEl.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    canvasEl.width = rect.width * dpr;
    canvasEl.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const styles = getComputedStyle(document.documentElement);
    const mainColor = styles.getPropertyValue('--main-color').trim() || '#e2b714';
    const subColor = styles.getPropertyValue('--sub-color').trim() || '#7c8087';
    const borderColor = styles.getPropertyValue('--border-color').trim() || '#2e333a';

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const chronological = [...records].slice(0, 30).reverse();
    if (chronological.length < 2) {
      ctx.fillStyle = subColor;
      ctx.font = '12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        lang === 'ar' ? 'أكمل اختبارين على الأقل لعرض منحنى التطور التاريخي' : 'Complete 2+ sessions to view historical trend',
        w / 2,
        h / 2
      );
      return;
    }

    const pad = { top: 14, right: 18, bottom: 18, left: 34 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;
    const maxWpm = Math.ceil(Math.max(40, ...chronological.map(r => r.wpm || 0)) / 10) * 10;

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1;
    ctx.fillStyle = subColor;
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    [0, 0.5, 1].forEach(f => {
      const y = pad.top + ch - f * ch;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + cw, y);
      ctx.stroke();
      ctx.fillText(String(Math.round(maxWpm * f)), pad.left - 6, y + 3);
    });

    const getX = (i) => pad.left + (i / (chronological.length - 1)) * cw;
    const getY = (val) => pad.top + ch - (Math.min(maxWpm, Math.max(0, val)) / maxWpm) * ch;

    ctx.beginPath();
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 2.2;
    chronological.forEach((r, i) => {
      const x = getX(i);
      const y = getY(r.wpm || 0);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    chronological.forEach((r, i) => {
      ctx.fillStyle = mainColor;
      ctx.beginPath();
      ctx.arc(getX(i), getY(r.wpm || 0), 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  // -------------------------------------------------------------
  // Session Canvas Performance Chart
  // -------------------------------------------------------------
  renderChart(canvasEl, samples = [], options = {}) {
    if (!canvasEl) return;

    if (this._chartHoverCleanup) {
      this._chartHoverCleanup();
      this._chartHoverCleanup = null;
    }

    const styles = getComputedStyle(document.documentElement);
    const mainColor = styles.getPropertyValue('--main-color').trim() || '#e2b714';
    const subColor = styles.getPropertyValue('--sub-color').trim() || '#646669';
    const errorColor = styles.getPropertyValue('--error-color').trim() || '#ca4754';
    const borderColor = styles.getPropertyValue('--border-color').trim() || '#2e333a';
    const textColor = styles.getPropertyValue('--text-color').trim() || '#d1d0c5';
    const cardBg = styles.getPropertyValue('--bg-card').trim() || '#1f2328';

    const targetWpm = options.targetWpm || 0;
    const lang = options.lang || 'ar';

    const drawFrame = (hoverIdx = -1) => {
      const ctx = canvasEl.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      canvasEl.width = rect.width * dpr;
      canvasEl.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      if (samples.length < 2) {
        ctx.fillStyle = subColor;
        ctx.font = '13px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          lang === 'ar'
            ? 'اختبار سريع جداً — أكمل 3 ثوانٍ على الأقل لرؤية المنحنى'
            : 'Session too short — type for 3+ seconds to view chart',
          w / 2,
          h / 2
        );
        return;
      }

      const padding = { top: 24, right: 24, bottom: 26, left: 40 };
      const chartW = w - padding.left - padding.right;
      const chartH = h - padding.top - padding.bottom;

      const maxVal = Math.max(
        40,
        targetWpm || 0,
        ...samples.map(s => Math.max(s.wpm || 0, s.raw || 0))
      );
      const ceilMax = Math.ceil(maxVal / 10) * 10;

      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1;
      ctx.fillStyle = subColor;
      ctx.font = '11px monospace';
      ctx.textAlign = 'right';

      const gridSteps = 4;
      for (let i = 0; i <= gridSteps; i++) {
        const val = Math.round((ceilMax / gridSteps) * i);
        const y = padding.top + chartH - (i / gridSteps) * chartH;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(padding.left + chartW, y);
        ctx.stroke();
        ctx.fillText(val.toString(), padding.left - 8, y + 4);
      }

      const getX = (idx) => padding.left + (idx / (samples.length - 1)) * chartW;
      const getY = (val) => padding.top + chartH - (Math.min(ceilMax, Math.max(0, val)) / ceilMax) * chartH;

      ctx.textAlign = 'center';
      ctx.fillStyle = subColor;
      const stepX = Math.max(1, Math.floor(samples.length / 6));
      for (let i = 0; i < samples.length; i += stepX) {
        ctx.fillText(`${samples[i].second}s`, getX(i), padding.top + chartH + 16);
      }
      if ((samples.length - 1) % stepX !== 0) {
        ctx.fillText(`${samples[samples.length - 1].second}s`, getX(samples.length - 1), padding.top + chartH + 16);
      }

      if (targetWpm > 0 && targetWpm <= ceilMax) {
        const ty = getY(targetWpm);
        ctx.save();
        ctx.strokeStyle = subColor;
        ctx.globalAlpha = 0.55;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(padding.left, ty);
        ctx.lineTo(padding.left + chartW, ty);
        ctx.stroke();
        ctx.fillStyle = subColor;
        ctx.font = '10px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`Goal ${targetWpm}`, padding.left + 6, ty - 4);
        ctx.restore();
      }

      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = subColor;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      samples.forEach((s, idx) => {
        const x = getX(idx);
        const y = getY(s.raw);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      ctx.save();
      const grad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
      grad.addColorStop(0, mainColor);
      grad.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.22;
      ctx.beginPath();
      samples.forEach((s, idx) => {
        const x = getX(idx);
        const y = getY(s.wpm);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineTo(padding.left + chartW, padding.top + chartH);
      ctx.lineTo(padding.left, padding.top + chartH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.strokeStyle = mainColor;
      ctx.lineWidth = 2.6;
      ctx.lineJoin = 'round';
      samples.forEach((s, idx) => {
        const x = getX(idx);
        const y = getY(s.wpm);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      samples.forEach((s, idx) => {
        if (s.errors > 0) {
          const x = getX(idx);
          const y = getY(s.wpm);
          ctx.fillStyle = errorColor;
          ctx.beginPath();
          ctx.arc(x, y, 4.2, 0, Math.PI * 2);
          ctx.fill();
          if (s.errors > 1) {
            ctx.fillStyle = textColor;
            ctx.font = 'bold 10px monospace';
            ctx.textAlign = 'center';
            ctx.fillText(`×${s.errors}`, x, y - 8);
          }
        }
      });

      ctx.font = '11px monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = mainColor;
      ctx.fillText('● WPM', w - padding.right, 14);
      ctx.fillStyle = subColor;
      ctx.fillText('┄ Raw', w - padding.right - 65, 14);
      ctx.fillStyle = errorColor;
      ctx.fillText('● Err', w - padding.right - 125, 14);

      if (hoverIdx >= 0 && hoverIdx < samples.length) {
        const s = samples[hoverIdx];
        const hx = getX(hoverIdx);
        const hy = getY(s.wpm);

        ctx.save();
        ctx.strokeStyle = mainColor;
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hx, padding.top);
        ctx.lineTo(hx, padding.top + chartH);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = mainColor;
        ctx.beginPath();
        ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
        ctx.fill();

        const label = `${s.second}s | WPM: ${s.wpm} | Raw: ${s.raw} | Err: ${s.errors}`;
        ctx.font = '11px monospace';
        const tw = ctx.measureText(label).width + 16;
        const bx = Math.min(w - tw - 8, Math.max(padding.left + 4, hx - tw / 2));
        const by = Math.max(padding.top + 4, hy - 34);

        ctx.fillStyle = cardBg;
        ctx.strokeStyle = mainColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(bx, by, tw, 24, 5) : ctx.rect(bx, by, tw, 24);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = textColor;
        ctx.textAlign = 'left';
        ctx.fillText(label, bx + 8, by + 15);
      }
    };

    drawFrame(-1);

    const onMouseMove = (e) => {
      if (samples.length < 2) return;
      const rect = canvasEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const paddingLeft = 40;
      const paddingRight = 24;
      const chartW = rect.width - paddingLeft - paddingRight;
      if (chartW <= 0) return;
      const ratio = Math.max(0, Math.min(1, (x - paddingLeft) / chartW));
      const idx = Math.round(ratio * (samples.length - 1));
      drawFrame(idx);
    };

    const onMouseLeave = () => drawFrame(-1);

    canvasEl.addEventListener('mousemove', onMouseMove);
    canvasEl.addEventListener('mouseleave', onMouseLeave);
    this._chartHoverCleanup = () => {
      canvasEl.removeEventListener('mousemove', onMouseMove);
      canvasEl.removeEventListener('mouseleave', onMouseLeave);
    };
  }
}

window.analyticsManager = new AnalyticsManager();
