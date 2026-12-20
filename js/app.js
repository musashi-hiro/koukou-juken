// =========================================================
// ステップクエスト（新潟・下越 高校受験）：メインアプリ (js/app.js)
// =========================================================

(function () {
  const STORAGE_KEY = 'juken_stepquest_state_v2';
  const SUBJECT_ORDER = ['math', 'english', 'japanese', 'science', 'social'];

  const DEFAULT_STATE = {
    examDate: '2027-03-04', // 新潟県公立高校一般選抜の目安
    subjectGoals: {
      math: { current: 25, target: 55 },
      english: { current: 25, target: 55 },
      japanese: { current: 30, target: 60 },
      science: { current: 25, target: 55 },
      social: { current: 25, target: 55 }
    },
    completedUnits: [],
    srs: {},
    habitsByDate: {},
    habitRewardedByDate: {},
    conditionByDate: {},
    blocksByDate: {},
    streakDays: 1,
    lastActiveDate: null,
    // ゲーム & リワード状態
    xp: 0,
    coins: 20,
    maxCombo: 0,
    unlockedBadges: [],
    achievementLogs: [],
    redeemedRewards: [],
    geminiApiKey: ''
  };

  let state = loadState();
  let activeSubjectId = 'math';
  let activeStudySession = null;
  let flashcardState = { list: [], index: 0, flipped: false };

  let timerState = {
    mode: 'focus',
    remainingSec: 600,
    running: false,
    intervalId: null
  };

  let routineIntervalId = null;
  let toastTimeoutId = null;

  // -------------------------------------------------------
  // 永続化・ユーティリティ
  // -------------------------------------------------------
  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('juken_step60_state_v1');
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      const merged = Object.assign(cloneDefault(), parsed);
      if (!merged.subjectGoals) merged.subjectGoals = cloneDefault().subjectGoals;
      return merged;
    } catch (e) {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('localStorage save failed:', e);
    }
  }

  function getToday() {
    return window.SRSEngine.getTodayStr();
  }

  function updateStreak() {
    const today = getToday();
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate) {
      const yesterday = window.SRSEngine.addDays(today, -1);
      state.streakDays = state.lastActiveDate === yesterday ? (state.streakDays || 0) + 1 : 1;
    } else {
      state.streakDays = 1;
    }
    state.lastActiveDate = today;
    saveState();
  }

  function getCurriculum() {
    return window.CURRICULUM_DATA || {};
  }

  function getAllUnits() {
    const curr = getCurriculum();
    const list = [];
    SUBJECT_ORDER.forEach((subjId) => {
      const subj = curr[subjId];
      if (!subj || !Array.isArray(subj.units)) return;
      subj.units.forEach((unit) => list.push({ subject: subj, unit }));
    });
    return list;
  }

  function findQuestionById(qId) {
    for (const entry of getAllUnits()) {
      for (const q of entry.unit.questions || []) {
        if (q.id === qId) return { subject: entry.subject, unit: entry.unit, question: q };
      }
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const el = document.getElementById('toastBanner');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    if (toastTimeoutId) clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function awardProgress(xpAdd, coinAdd, logText, logIcon) {
    const prevLv = window.GameEngine.getLevelInfo(state.xp || 0).current.level;
    state.xp = (state.xp || 0) + xpAdd;
    state.coins = (state.coins || 0) + coinAdd;

    if (logText) {
      window.GameEngine.addAchievementLog(state, logText, logIcon);
    }

    const nextLv = window.GameEngine.getLevelInfo(state.xp).current;
    const newBadges = window.GameEngine.evaluateBadges(state);
    saveState();

    if (nextLv.level > prevLv) {
      playChime();
      showToast(`🎉 レベルアップ！ Lv.${nextLv.level}「${nextLv.title}」になったよ！`);
    } else if (newBadges.length > 0) {
      playChime();
      showToast(`🏆 バッジ獲得！「${newBadges[0].name}」をアンロック！`);
    } else if (xpAdd > 0) {
      showToast(`✨ +${xpAdd} XP / +${coinAdd} コイン ゲット！`);
    }
  }

  function speakText(text) {
    if (!('speechSynthesis' in window)) {
      alert('このブラウザは音声読み上げに対応していません。');
      return;
    }
    window.speechSynthesis.cancel();
    const clean = String(text || '').replace(/[\n\r]+/g, '。');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'ja-JP';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.14 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.14);
        osc.stop(ctx.currentTime + idx * 0.14 + 0.37);
      });
    } catch (e) {
      // ignore
    }
  }

  // -------------------------------------------------------
  // じぶん目標ベースの予測スコア計算
  // -------------------------------------------------------
  function getSubjectGoal(subjId) {
    const g = (state.subjectGoals && state.subjectGoals[subjId]) || { current: 25, target: 55 };
    return {
      current: Number(g.current) || 0,
      target: Math.max(Number(g.target) || 50, Number(g.current) || 0)
    };
  }

  function calcSubjectScore(subjId) {
    const subj = getCurriculum()[subjId];
    const { current, target } = getSubjectGoal(subjId);
    if (!subj || !subj.units || subj.units.length === 0) {
      return { score: current, target, current, doneCount: 0, totalCount: 0 };
    }
    const totalCount = subj.units.length;
    const doneCount = subj.units.filter((u) => state.completedUnits.includes(u.id)).length;
    const gain = Math.max(0, target - current);
    const score = Math.min(100, Math.round(current + (doneCount / totalCount) * gain));
    return { score, target, current, doneCount, totalCount };
  }

  function getDaysUntilExam() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const parts = (state.examDate || '2027-03-04').split('-').map(Number);
    const exam = new Date(parts[0], parts[1] - 1, parts[2]);
    return Math.max(0, Math.ceil((exam.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)));
  }

  // -------------------------------------------------------
  // タブ切り替え & 全体レンダリング
  // -------------------------------------------------------
  function switchTab(tabName) {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-view').forEach((view) => {
      view.classList.toggle('active', view.id === `tab-${tabName}`);
    });
    renderAll();
  }

  function renderAll() {
    renderHeaderAndHud();
    renderHome();
    renderSubjects();
    renderReviewTab();
    renderRewardsTab();
    renderHabitsTab();
    renderRoadmapTimeline();
    if (window.TextbookModule) {
      window.TextbookModule.render({
        onStartExamMix: () => {
          const curr = getCurriculum();
          const mixItems = [];
          SUBJECT_ORDER.forEach((subjId) => {
            const subj = curr[subjId];
            if (!subj || !subj.units) return;
            const pool = [];
            subj.units.forEach((u) => {
              (u.questions || []).forEach((q) => pool.push({ subject: subj, unit: u, question: q }));
            });
            for (let i = pool.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [pool[i], pool[j]] = [pool[j], pool[i]];
            }
            mixItems.push(...pool.slice(0, 2));
          });
          if (mixItems.length === 0) return;
          activeStudySession = {
            type: 'review',
            subject: { id: 'social', name: '過去問分析セレクト', icon: '🏆', color: '#FBBF24' },
            unit: { id: 'exam-mix', title: '過去の入試でよく出る基礎10問', wmTip: '5教科からよく出る基礎を2問ずつ厳選！公式ボタンを見ながら確実に取ろう！' },
            phase: 'quiz',
            stepIndex: 0,
            showFormulaCheat: false,
            questions: mixItems,
            qIndex: 0,
            hintLevel: 0,
            answered: false,
            selectedChoice: null,
            wrongQueue: [],
            correctCount: 0,
            combo: 0
          };
          document.getElementById('studyModal').classList.remove('hidden');
          renderStudyModal();
        }
      });
    }
    if (window.DiagnosticModule) {
      window.DiagnosticModule.render(state.diagnosticResult || null, {
        onSaveResult: (result) => {
          state.diagnosticResult = result;
          awardProgress(30, 15, '5教科の実力判断テストを完了！', '📊');
          saveState();
          renderAll();
        },
        onStartBalanced: (items) => {
          if (!items || items.length === 0) return;
          activeStudySession = {
            type: 'review',
            subject: { id: 'math', name: '基礎バランス特訓', icon: '⚖️', color: '#60A5FA' },
            unit: { id: 'balanced', title: '苦手優先・5教科バランス特訓(10問)', wmTip: '苦手教科を多めに出しているよ！公式ボタンを見ながら1問ずつ確実に取ろう！' },
            phase: 'quiz',
            stepIndex: 0,
            showFormulaCheat: false,
            questions: items,
            qIndex: 0,
            hintLevel: 0,
            answered: false,
            selectedChoice: null,
            wrongQueue: [],
            correctCount: 0,
            combo: 0
          };
          document.getElementById('studyModal').classList.remove('hidden');
          renderStudyModal();
        }
      });
    }
  }

  function renderHeaderAndHud() {
    document.getElementById('countdownText').textContent = `入試まであと ${getDaysUntilExam()}日`;

    const lv = window.GameEngine.getLevelInfo(state.xp || 0);
    document.getElementById('hudLevelIcon').textContent = lv.current.icon;
    document.getElementById('hudLevelBadge').textContent = `Lv.${lv.current.level}`;
    document.getElementById('hudLevelTitle').textContent = lv.current.title;
    document.getElementById('hudXpBar').style.width = `${lv.progressPct}%`;
    document.getElementById('hudXpText').textContent = lv.next
      ? `${state.xp || 0} XP（次のLvまであと ${lv.toNext}）`
      : `${state.xp || 0} XP（MAXランク！）`;
    document.getElementById('hudCoins').textContent = state.coins || 0;
    document.getElementById('streakDays').textContent = state.streakDays || 1;

    const stats = window.SRSEngine.getStats(state.srs);
    const badge = document.getElementById('reviewBadge');
    if (stats.due > 0) {
      badge.textContent = stats.due;
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    document.getElementById('todayBlocksCount').textContent = state.blocksByDate[getToday()] || 0;
  }

  // -------------------------------------------------------
  // 1. ホーム（今日のクエスト & AI最短処方箋）
  // -------------------------------------------------------
  function renderHome() {
    const today = getToday();
    const cond = state.conditionByDate[today] || 'normal';
    const advice = window.HabitsModule.CONDITION_ADVICE[cond] || window.HabitsModule.CONDITION_ADVICE.normal;

    document.getElementById('dailyGreetingText').textContent = advice.greeting;
    document.getElementById('missionSubtitle').textContent = advice.missionNote;

    document.querySelectorAll('.cond-btn').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.cond === cond);
    });

    // AI処方箋
    const rx = window.GameEngine.buildAiPrescription(state, getAllUnits(), calcSubjectScore);
    document.getElementById('aiRxText').textContent = rx.message;

    // 今日の3クエスト
    const todayHabits = state.habitsByDate[today] || [];
    const habitDone = todayHabits.length >= 3;
    const dueIds = window.SRSEngine.getDueQuestionIds(state.srs);
    const nextRec = rx.recommendedUnit;

    const missions = [
      {
        num: '1',
        title: `🌿 生活習慣を3つ以上チェック（今 ${todayHabits.length}/5）`,
        desc: '1つチェックごとに +10 XP & +5 コイン！脳のメモリを守ろう。',
        done: habitDone,
        btnLabel: habitDone ? '確認する' : 'チェックへ',
        action: () => switchTab('habits')
      },
      {
        num: '2',
        title: dueIds.length > 0
          ? `🔁 自動ふくしゅう（あと ${Math.min(5, dueIds.length)} 問だけ！）`
          : '🃏 公式＆テクニック暗記カードを3枚めくる',
        desc: dueIds.length > 0
          ? '忘れそうな問題だけをAIが集めたよ。3分で記憶に固定！'
          : '図解と公式・解き方の手順をサクッと確認しよう！',
        done: dueIds.length === 0 && Object.keys(state.srs).length > 0,
        btnLabel: dueIds.length > 0 ? 'ふくしゅう開始' : 'カードを見る',
        action: () => {
          if (dueIds.length > 0) startReviewSession(dueIds);
          else openFlashcards();
        }
      },
      {
        num: '3',
        title: nextRec
          ? `${nextRec.subject.icon} ${cond === 'tired' ? '【省エネ】図解を見るだけOK：' : '10分クエスト：'}${nextRec.subject.name}「${nextRec.unit.title}」`
          : '🎉 全単元クリア！AI特訓で本番ミスゼロを目指そう',
        desc: nextRec
          ? `クリア報酬：+30 XP & +15 コイン（公式・過程＋解き方テクニックつき）`
          : '5教科の基礎をすべてクリアしたよ！',
        done: nextRec ? state.completedUnits.includes(nextRec.unit.id) : true,
        btnLabel: nextRec ? 'クエスト開始' : '復習へ',
        action: () => {
          if (nextRec) startUnitLesson(nextRec.subject.id, nextRec.unit.id, false);
          else switchTab('review');
        }
      }
    ];

    const listEl = document.getElementById('todayMissionsList');
    listEl.innerHTML = '';
    missions.forEach((m) => {
      const item = document.createElement('div');
      item.className = `mission-item ${m.done ? 'done' : ''}`;
      item.innerHTML = `
        <div class="mission-left">
          <div class="mission-num">${m.done ? '✓' : m.num}</div>
          <div>
            <div class="mission-title">${escapeHtml(m.title)}</div>
            <div class="mission-desc">${escapeHtml(m.desc)}</div>
          </div>
        </div>
        <button class="btn ${m.done ? 'btn-ghost' : 'btn-primary'} btn-sm">${escapeHtml(m.btnLabel)}</button>
      `;
      item.querySelector('button').addEventListener('click', m.action);
      listEl.appendChild(item);
    });

    // 5教科 じぶん目標到達メーター
    const grid = document.getElementById('scoreMetersGrid');
    grid.innerHTML = '';
    let scoreSum = 0;
    let targetSum = 0;
    let subjCount = 0;

    SUBJECT_ORDER.forEach((subjId) => {
      const subj = getCurriculum()[subjId];
      if (!subj) return;
      const { score, target, doneCount, totalCount } = calcSubjectScore(subjId);
      scoreSum += score;
      targetSum += target;
      subjCount++;

      const pct = target > 0 ? Math.min(100, Math.round((score / target) * 100)) : 0;
      const card = document.createElement('div');
      card.className = 'score-meter-card';
      card.innerHTML = `
        <div class="score-meter-top">
          <span>${subj.icon} ${escapeHtml(subj.name)}</span>
          <span class="score-val" style="color:${subj.color}">${score}点 <small style="font-size:0.75rem; color:#64748B;">/ 目標${target}</small></span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%; background:${subj.color}"></div>
        </div>
        <div class="score-meter-sub">基礎クリア ${doneCount} / ${totalCount} 単元（達成度 ${pct}%）</div>
      `;
      card.addEventListener('click', () => {
        activeSubjectId = subjId;
        switchTab('subjects');
      });
      grid.appendChild(card);
    });

    document.getElementById('avgScoreValue').textContent = subjCount > 0 ? Math.round(scoreSum / subjCount) : 0;
    document.getElementById('avgTargetValue').textContent = subjCount > 0 ? Math.round(targetSum / subjCount) : 0;

    // 教科別・基礎定着度カラーグラフ
    const chartEl = document.getElementById('subjectMasteryChart');
    if (chartEl) {
      const barsHtml = SUBJECT_ORDER.map((subjId) => {
        const subj = getCurriculum()[subjId];
        if (!subj) return '';
        let totalQ = 0;
        let practicedQ = 0;
        (subj.units || []).forEach((u) => {
          (u.questions || []).forEach((q) => {
            totalQ++;
            if (state.srs && state.srs[q.id]) practicedQ++;
          });
        });
        const qPct = totalQ > 0 ? Math.round((practicedQ / totalQ) * 100) : 0;
        return `
          <div class="chart-bar-row">
            <span style="color:${subj.color}">${subj.icon} ${escapeHtml(subj.name)}</span>
            <div class="chart-bar-track">
              <div class="chart-bar-fill" style="width:${qPct}%; background:${subj.color}"></div>
            </div>
            <span style="text-align:right; color:#475569;">${practicedQ}/${totalQ}問</span>
          </div>
        `;
      }).join('');
      const totalAllQ = SUBJECT_ORDER.reduce((sum, sId) => {
        const s = getCurriculum()[sId];
        return sum + (s ? (s.units || []).reduce((uSum, u) => uSum + (u.questions || []).length, 0) : 0);
      }, 0);
      chartEl.innerHTML = `
        <h3 class="subject-chart-title">📈 教科別・基礎問題チャレンジグラフ（全${totalAllQ}問・応用なし基礎特化！）</h3>
        <div class="chart-bars-list">${barsHtml}</div>
      `;
    }
  }

  // -------------------------------------------------------
  // 2. 5教科レッスンタブ & 10週間クエストマップ
  // -------------------------------------------------------
  function renderSubjects() {
    const curr = getCurriculum();
    const tabSubjects = document.getElementById('tab-subjects');
    if (tabSubjects) tabSubjects.setAttribute('data-subject', activeSubjectId);

    const selector = document.getElementById('subjectSelector');
    selector.innerHTML = '';

    SUBJECT_ORDER.forEach((subjId) => {
      const subj = curr[subjId];
      if (!subj) return;
      const btn = document.createElement('button');
      const isActive = subjId === activeSubjectId;
      btn.className = `subject-pill ${isActive ? 'active' : ''}`;
      btn.setAttribute('data-subj', subjId);
      if (isActive) btn.style.background = subj.color;
      btn.textContent = `${subj.icon} ${subj.name}`;
      btn.addEventListener('click', () => {
        activeSubjectId = subjId;
        renderSubjects();
      });
      selector.appendChild(btn);
    });

    const subj = curr[activeSubjectId];
    if (!subj) return;
    const goal = getSubjectGoal(subj.id);

    document.getElementById('subjectGoalBanner').textContent =
      `🏔️ 新潟県公立入試・${subj.name}攻略（目標 ${goal.target}点）：${subj.goalNote}`;

    const unitsList = document.getElementById('unitsList');
    unitsList.innerHTML = '';

    (subj.units || []).forEach((unit, idx) => {
      const isDone = state.completedUnits.includes(unit.id);
      const card = document.createElement('div');
      card.className = `unit-card ${isDone ? 'completed' : ''}`;
      card.innerHTML = `
        <div>
          <div class="unit-meta">
            <span class="tag">Week ${unit.targetWeek || idx + 1}</span>
            <span class="tag tag-impact">🔥 入試頻出・公式図解付</span>
            <span class="tag">⏱️ 約${unit.estimatedMinutes || 10}分</span>
            ${isDone ? '<span class="tag tag-done">✓ クリア済み</span>' : ''}
          </div>
          <h3 class="unit-title">${escapeHtml(unit.title)}</h3>
          <p class="unit-sub">${escapeHtml(unit.subtitle)}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm start-lesson-btn">${isDone ? 'もう1回クリア' : '図解＋公式から学ぶ'}</button>
          <button class="btn btn-secondary btn-sm quiz-only-btn">クイズ挑戦(${(unit.questions || []).length}問)</button>
        </div>
      `;
      card.querySelector('.start-lesson-btn').addEventListener('click', () => startUnitLesson(subj.id, unit.id, false));
      card.querySelector('.quiz-only-btn').addEventListener('click', () => startUnitLesson(subj.id, unit.id, true));
      unitsList.appendChild(card);
    });
  }

  function renderRoadmapTimeline() {
    const timeline = document.getElementById('roadmapTimeline');
    if (!timeline) return;
    timeline.innerHTML = '';
    const all = getAllUnits();
    const currentWeek = Math.min(10, Math.max(1, 11 - Math.ceil(getDaysUntilExam() / 7)));

    for (let w = 1; w <= 10; w++) {
      const weekUnits = all.filter((entry) => (entry.unit.targetWeek || 1) === w);
      const row = document.createElement('div');
      row.className = `week-row ${w === currentWeek ? 'current-week' : ''}`;
      const doneInWeek = weekUnits.filter((e) => state.completedUnits.includes(e.unit.id)).length;
      row.innerHTML = `
        <div class="week-header">
          <span>Week ${w} ${w === currentWeek ? '📍 いまここ！' : ''}</span>
          <span class="tag">${doneInWeek} / ${weekUnits.length} 完了</span>
        </div>
        <div class="week-units"></div>
      `;
      const container = row.querySelector('.week-units');
      weekUnits.forEach(({ subject, unit }) => {
        const isDone = state.completedUnits.includes(unit.id);
        const chip = document.createElement('button');
        chip.className = `week-unit-chip ${isDone ? 'done' : ''}`;
        chip.textContent = `${isDone ? '✓ ' : ''}${subject.icon} ${subject.name}：${unit.title}`;
        chip.addEventListener('click', () => startUnitLesson(subject.id, unit.id, false));
        container.appendChild(chip);
      });
      timeline.appendChild(row);
    }
  }

  // -------------------------------------------------------
  // 3. AI特訓＆自動ふくしゅうタブ
  // -------------------------------------------------------
  function renderReviewTab() {
    const stats = window.SRSEngine.getStats(state.srs);
    document.getElementById('srsDueCount').textContent = stats.due;
    document.getElementById('srsMasteredCount').textContent = stats.mastered;
    document.getElementById('srsWeakCount').textContent = stats.weak;

    const area = document.getElementById('reviewActionArea');
    const dueIds = window.SRSEngine.getDueQuestionIds(state.srs);

    if (stats.due > 0) {
      const batchSize = Math.min(5, stats.due);
      area.innerHTML = `
        <p style="font-weight:800; font-size:1.05rem; margin:0 0 12px;">
          今日は「${stats.due}問」が復習タイミングだよ！<br>
          頭がパンクしないよう、まずは<strong>${batchSize}問だけ</strong>ゲーム感覚でクリアしよう！
        </p>
        <button id="startSrsBtn" class="btn btn-primary">🔁 ${batchSize}問の自動ふくしゅうを始める</button>
      `;
      area.querySelector('#startSrsBtn').addEventListener('click', () => startReviewSession(dueIds));
    } else if (Object.keys(state.srs).length > 0) {
      area.innerHTML = `
        <p style="font-weight:800; font-size:1.05rem; margin:0 0 10px; color:#065F46;">
          🎉 今日の復習はすべて完了しているよ！バッチリ記憶に定着中！
        </p>
        <button id="goLessonsBtn" class="btn btn-secondary">📚 5教科レッスンで新クエストへ</button>
      `;
      area.querySelector('#goLessonsBtn').addEventListener('click', () => switchTab('subjects'));
    } else {
      area.innerHTML = `
        <p style="font-weight:800; font-size:1.05rem; margin:0 0 10px;">
          まだ復習データがないよ！
        </p>
        <p class="section-sub" style="margin-bottom:14px;">まずは「5教科レッスン」で1単元やってみよう。解いた問題が自動でここに登録されるよ！</p>
        <button id="goFirstLessonBtn" class="btn btn-primary">📚 最初のレッスンへ行く</button>
      `;
      area.querySelector('#goFirstLessonBtn').addEventListener('click', () => switchTab('subjects'));
    }

    // 教科別の基礎スピード復習ボタン（復習しやすくする）
    const quickArea = document.getElementById('subjectQuickReviewArea');
    if (quickArea) {
      const curr = getCurriculum();
      quickArea.innerHTML = `
        <h3 class="mini-title" style="margin-bottom:6px;">🎨 教科えらび基礎復習（5問スピードチェック）</h3>
        <p class="section-sub" style="margin-bottom:10px;">「今日はこの教科だけ復習しよう！」というときに、基礎問題を5問ピックアップして出題するよ。</p>
        <div class="subject-review-grid">
          ${SUBJECT_ORDER.map((subjId) => {
            const subj = curr[subjId];
            if (!subj) return '';
            const qCount = (subj.units || []).reduce((acc, u) => acc + (u.questions || []).length, 0);
            return `
              <button class="subj-review-btn" data-subject="${subjId}" data-subj-review="${subjId}">
                <span>${subj.icon} ${escapeHtml(subj.name)}を復習</span>
                <small>基礎全${qCount}問から5問出題</small>
              </button>
            `;
          }).join('')}
        </div>
      `;
      quickArea.querySelectorAll('[data-subj-review]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const subjId = btn.getAttribute('data-subj-review');
          const subj = curr[subjId];
          if (!subj) return;
          const pool = [];
          (subj.units || []).forEach((u) => {
            (u.questions || []).forEach((q) => pool.push(q.id));
          });
          // まだ解いていない問題や苦手問題を優先しつつシャッフル
          for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
          }
          startReviewSession(pool.slice(0, 5), `${subj.name}の基礎5問復習`, subj);
        });
      });
    }
  }

  // -------------------------------------------------------
  // 4. リワードタブ（バッジ・ごほうび券・できたことログ）
  // -------------------------------------------------------
  function renderRewardsTab() {
    document.getElementById('rewardCoinsCount').textContent = state.coins || 0;

    // バッジ一覧
    const badgesGrid = document.getElementById('badgesGrid');
    badgesGrid.innerHTML = '';
    const unlocked = state.unlockedBadges || [];

    window.GameEngine.BADGES.forEach((b) => {
      const isOk = unlocked.includes(b.id);
      const card = document.createElement('div');
      card.className = `badge-card ${isOk ? 'unlocked' : ''}`;
      card.innerHTML = `
        <div class="badge-icon">${isOk ? b.icon : '🔒'}</div>
        <div class="badge-name">${escapeHtml(b.name)}</div>
        <div class="badge-desc">${escapeHtml(b.desc)}</div>
      `;
      badgesGrid.appendChild(card);
    });

    // ごほうび券ショップ
    const shopGrid = document.getElementById('rewardShopGrid');
    shopGrid.innerHTML = '';
    window.GameEngine.DEFAULT_REWARD_SHOP.forEach((item) => {
      const canBuy = (state.coins || 0) >= item.cost;
      const card = document.createElement('div');
      card.className = 'reward-item-card';
      card.innerHTML = `
        <div>
          <div style="font-size:1.6rem;">${item.icon}</div>
          <div style="font-weight:800; margin-top:4px;">${escapeHtml(item.title)}</div>
          <div style="font-size:0.85rem; color:#92400E; font-weight:700;">必要コイン：🪙 ${item.cost}</div>
        </div>
        <button class="btn ${canBuy ? 'btn-primary' : 'btn-ghost'} btn-sm" ${canBuy ? '' : 'disabled'}>
          ${canBuy ? 'チケットと交換する！' : 'コインをためよう'}
        </button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        if ((state.coins || 0) < item.cost) return;
        state.coins -= item.cost;
        window.GameEngine.addAchievementLog(state, `ごほうび券「${item.title}」をゲットした！`, item.icon);
        saveState();
        playChime();
        showToast(`🎁 「${item.title}」をゲット！おつかれさま！`);
        renderAll();
      });
      shopGrid.appendChild(card);
    });

    // できたことログ
    const logList = document.getElementById('achievementLogList');
    logList.innerHTML = '';
    const logs = state.achievementLogs || [];
    if (logs.length === 0) {
      logList.innerHTML = '<div class="section-sub">まだ記録がないよ。生活習慣チェックや1単元クリアをすると自動でたまっていくよ！</div>';
    } else {
      logs.forEach((l) => {
        const row = document.createElement('div');
        row.className = 'log-row';
        row.innerHTML = `
          <span>${l.icon}</span>
          <span style="flex:1; font-weight:700;">${escapeHtml(l.text)}</span>
          <span class="log-date">${escapeHtml(l.date)}</span>
        `;
        logList.appendChild(row);
      });
    }
  }

  // -------------------------------------------------------
  // 5. 生活習慣タブ
  // -------------------------------------------------------
  function renderHabitsTab() {
    const today = getToday();
    const checked = state.habitsByDate[today] || [];
    const habits = window.HabitsModule.HABITS;
    const pct = Math.round((checked.length / habits.length) * 100);

    document.getElementById('brainPowerPercent').textContent = `${pct}%`;
    document.getElementById('brainPowerBar').style.width = `${pct}%`;

    const listEl = document.getElementById('habitsChecklist');
    listEl.innerHTML = '';

    habits.forEach((h) => {
      const isChecked = checked.includes(h.id);
      const el = document.createElement('div');
      el.className = `habit-item ${isChecked ? 'checked' : ''}`;
      el.innerHTML = `
        <div class="habit-check">${isChecked ? '✓' : ''}</div>
        <div>
          <div class="habit-title">${h.icon} ${escapeHtml(h.title)}</div>
          <div class="habit-why">${escapeHtml(h.why)}</div>
        </div>
      `;
      el.addEventListener('click', () => {
        const cur = state.habitsByDate[today] || [];
        const rewarded = state.habitRewardedByDate[today] || [];
        if (cur.includes(h.id)) {
          state.habitsByDate[today] = cur.filter((id) => id !== h.id);
        } else {
          state.habitsByDate[today] = [...cur, h.id];
          if (!rewarded.includes(h.id)) {
            state.habitRewardedByDate[today] = [...rewarded, h.id];
            awardProgress(10, 5, `生活習慣「${h.title}」を達成！`, h.icon);
          }
        }
        saveState();
        renderAll();
      });
      listEl.appendChild(el);
    });
  }

  // -------------------------------------------------------
  // 集中学習モーダル（図解＋公式と過程＋テクニック → 講義 → クイズ）
  // -------------------------------------------------------
  function startUnitLesson(subjectId, unitId, quizOnly) {
    const subj = getCurriculum()[subjectId];
    if (!subj) return;
    const unit = (subj.units || []).find((u) => u.id === unitId);
    if (!unit) return;

    activeStudySession = {
      type: 'unit',
      subject: subj,
      unit: unit,
      phase: quizOnly ? 'quiz' : 'overview', // overview(図解+公式+テクニック) -> steps -> quiz -> complete
      stepIndex: 0,
      showMicroAnswer: false,
      showFormulaCheat: false,
      questions: (unit.questions || []).map((q) => ({ subject: subj, unit, question: q })),
      qIndex: 0,
      hintLevel: 0,
      answered: false,
      selectedChoice: null,
      wrongQueue: [],
      correctCount: 0,
      combo: 0
    };

    document.getElementById('studyModal').classList.remove('hidden');
    renderStudyModal();
  }

  function startReviewSession(questionIds, customTitle, customSubject) {
    const items = (questionIds || []).slice(0, 5).map((id) => findQuestionById(id)).filter(Boolean);
    if (items.length === 0) {
      // 弱点問題がまだない場合は全単元からランダム基礎5問を出題
      const pool = [];
      getAllUnits().forEach(({ subject, unit }) => {
        (unit.questions || []).forEach((q) => pool.push({ subject, unit, question: q }));
      });
      if (pool.length === 0) return;
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      items.push(...pool.slice(0, 5));
    }

    activeStudySession = {
      type: 'review',
      subject: customSubject || { id: 'math', name: customTitle || 'AI特訓＆復習', icon: '⚡', color: '#2563EB' },
      unit: { id: 'review', title: customTitle || '5問スピード特訓', wmTip: '公式・過程ボタンを見ながら解いてもOK！思い出す回数が点数になるよ！' },
      phase: 'quiz',
      stepIndex: 0,
      showFormulaCheat: false,
      questions: items,
      qIndex: 0,
      hintLevel: 0,
      answered: false,
      selectedChoice: null,
      wrongQueue: [],
      correctCount: 0,
      combo: 0
    };

    document.getElementById('studyModal').classList.remove('hidden');
    renderStudyModal();
  }

  function closeStudyModal() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    document.getElementById('studyModal').classList.add('hidden');
    activeStudySession = null;
    renderAll();
  }

  function renderFormulaAndTechHtml(unit) {
    const diagramHtml = window.VisualsModule ? window.VisualsModule.getDiagramHtml(unit.id) : '';
    const formulaItems = Array.isArray(unit.formulaProcess) && unit.formulaProcess.length > 0
      ? unit.formulaProcess
      : ['1ステップずつ図や表に書き出して整理しよう！'];
    const techText = unit.examTechnique || '問題文のキーワードに印をつけて、1つずつ条件を確認しよう！';
    const niigataText = unit.niigataTip || '新潟県公立高校入試では、基礎の計算・語彙・資料読み取りで確実に得点することが合格のカギ！';

    return `
      ${diagramHtml ? `<div class="diagram-box">${diagramHtml}</div>` : ''}
      <div class="formula-card">
        <h4>📐 公式と過程（1行ずつこう解く！）</h4>
        <ol class="formula-steps">
          ${formulaItems.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}
        </ol>
      </div>
      <div class="tech-card">
        <h4>⚡ 問題を解くときのテクニック（入試ワザ）</h4>
        <div>${escapeHtml(techText)}</div>
      </div>
      <div class="niigata-card">
        <h4>🏔️ 新潟県公立高校入試のねらい目</h4>
        <div>${escapeHtml(niigataText)}</div>
      </div>
    `;
  }

  function renderStudyModal() {
    const s = activeStudySession;
    if (!s) return;

    const studySheet = document.querySelector('#studyModal .study-sheet');
    if (studySheet) {
      studySheet.setAttribute('data-subject', (s.subject && s.subject.id) || 'math');
    }

    const titleEl = document.getElementById('studyModalTitle');
    const progEl = document.getElementById('studyProgressBar');
    const wmTipEl = document.getElementById('studyWmTipBar');
    const comboEl = document.getElementById('studyComboBadge');
    const bodyEl = document.getElementById('studyBody');

    titleEl.textContent = `${s.subject.icon} ${s.subject.name}：${s.unit.title}`;

    if (s.combo >= 2) {
      comboEl.textContent = `🔥 ${s.combo}コンボ！`;
      comboEl.classList.remove('hidden');
    } else {
      comboEl.classList.add('hidden');
    }

    if (s.unit.wmTip) {
      wmTipEl.textContent = `🧠 脳をラクにするコツ：${s.unit.wmTip}`;
      wmTipEl.classList.remove('hidden');
    } else {
      wmTipEl.classList.add('hidden');
    }

    const totalSteps = (s.type === 'unit' ? 1 + (s.unit.steps || []).length : 0) + s.questions.length;

    // フェーズ0：図解＋公式と過程＋解き方テクニック（1目で全体イメージをつかむ）
    if (s.phase === 'overview') {
      progEl.style.width = `${Math.round((1 / Math.max(1, totalSteps)) * 100)}%`;
      bodyEl.innerHTML = `
        <div class="step-card">
          <span class="step-badge">まずは全体イメージ！図解・公式と過程・テクニック</span>
          ${renderFormulaAndTechHtml(s.unit)}
        </div>
        <div class="study-footer-nav">
          <span></span>
          <button id="goStepsBtn" class="btn btn-primary">かみくだき講義へ進む →</button>
        </div>
      `;
      bodyEl.querySelector('#goStepsBtn').addEventListener('click', () => {
        s.phase = 'steps';
        s.stepIndex = 0;
        renderStudyModal();
      });
      s.currentSpeakText = `${s.unit.title}。公式と過程。${(s.unit.formulaProcess || []).join('。')}。解き方テクニック。${s.unit.examTechnique || ''}`;
      return;
    }

    // フェーズ1：1ステップ1画面 かみくだき講義
    if (s.phase === 'steps') {
      const steps = s.unit.steps || [];
      const curStep = steps[s.stepIndex];
      const pct = Math.round(((2 + s.stepIndex) / Math.max(1, totalSteps)) * 100);
      progEl.style.width = `${pct}%`;

      bodyEl.innerHTML = `
        <div class="step-card">
          <span class="step-badge">かみくだき講義 ${s.stepIndex + 1} / ${steps.length}</span>
          <h3 class="step-title">${escapeHtml(curStep.title)}</h3>
          <p class="step-tutor-text">👩‍🏫 ${escapeHtml(curStep.tutorText)}</p>
          <div class="visual-box">${escapeHtml(curStep.visualBox)}</div>
          <div class="keypoint-box">📌 ここだけ覚える：${escapeHtml(curStep.keyPoint)}</div>
          ${curStep.checkQuestion ? `
            <div class="micro-check-box">
              <div><strong>⚡ 10秒チェック：</strong>${escapeHtml(curStep.checkQuestion)}</div>
              ${s.showMicroAnswer
                ? `<div class="micro-check-answer">💡 答え：${escapeHtml(curStep.checkAnswer)}</div>`
                : `<button id="revealMicroBtn" class="btn btn-secondary btn-sm" style="margin-top:8px;">答えを見る</button>`
              }
            </div>
          ` : ''}
        </div>
        <div class="study-footer-nav">
          <button id="prevStepBtn" class="btn btn-ghost">← まえへ</button>
          <button id="nextStepBtn" class="btn btn-primary">
            ${s.stepIndex < steps.length - 1 ? 'つぎのステップへ →' : '確認クイズへ進む →'}
          </button>
        </div>
      `;

      const revealBtn = bodyEl.querySelector('#revealMicroBtn');
      if (revealBtn) {
        revealBtn.addEventListener('click', () => {
          s.showMicroAnswer = true;
          renderStudyModal();
        });
      }

      bodyEl.querySelector('#prevStepBtn').addEventListener('click', () => {
        if (s.stepIndex > 0) {
          s.stepIndex--;
          s.showMicroAnswer = false;
        } else {
          s.phase = 'overview';
        }
        renderStudyModal();
      });

      bodyEl.querySelector('#nextStepBtn').addEventListener('click', () => {
        if (s.stepIndex < steps.length - 1) {
          s.stepIndex++;
          s.showMicroAnswer = false;
        } else {
          s.phase = 'quiz';
          s.showFormulaCheat = false;
        }
        renderStudyModal();
      });

      s.currentSpeakText = `${curStep.title}。${curStep.tutorText}。ここだけ覚える。${curStep.keyPoint}`;
      return;
    }

    // フェーズ2：1問1画面クイズ（公式・過程カンニング可＋コンボ＆XP）
    if (s.phase === 'quiz') {
      const qEntry = s.questions[s.qIndex];
      const q = qEntry.question;
      const offset = s.type === 'unit' ? 1 + (s.unit.steps || []).length : 0;
      const pct = Math.round(((offset + s.qIndex + 1) / Math.max(1, totalSteps)) * 100);
      progEl.style.width = `${pct}%`;

      const isCorrect = s.answered && s.selectedChoice === q.answerIndex;
      const explanationText = isCorrect
        ? q.explanation
        : String(q.explanation || '').replace(/^(大正解|正解|ばっちり|バッチリ|すごい|そのとおり|すばらしい|お見事|やったね|ナイス)[！!。、\s]*/g, '');

      bodyEl.innerHTML = `
        <div class="step-card">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="step-badge" style="margin:0;">クイズ ${s.qIndex + 1} / ${s.questions.length}（${escapeHtml(qEntry.subject.name)}）</span>
            <button id="toggleFormulaCheatBtn" class="btn btn-ghost btn-sm">
              📐 ${s.showFormulaCheat ? '図解・公式をとじる' : '図解・公式と過程を見る'}
            </button>
          </div>

          ${s.showFormulaCheat ? `<div style="margin-bottom:12px;">${renderFormulaAndTechHtml(qEntry.unit)}</div>` : ''}

          <p class="quiz-prompt">${escapeHtml(q.prompt)}</p>
          <div class="choices-list">
            ${q.choices.map((c, idx) => {
              let cls = 'choice-btn';
              if (s.answered) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === s.selectedChoice) cls += ' wrong';
              }
              return `<button class="${cls}" data-idx="${idx}" ${s.answered ? 'disabled' : ''}>${idx + 1}. ${escapeHtml(c)}</button>`;
            }).join('')}
          </div>

          ${!s.answered && s.hintLevel >= 1 ? `<div class="hint-box">💡 ヒント1：${escapeHtml(q.hint1)}</div>` : ''}
          ${!s.answered && s.hintLevel >= 2 ? `<div class="hint-box">✨ ヒント2（解き方の決め手）：${escapeHtml(q.hint2)}</div>` : ''}

          ${s.answered ? `
            <div class="feedback-box ${isCorrect ? 'ok' : 'ng'}">
              <div style="font-size:1.05rem; margin-bottom:4px;">
                ${isCorrect ? `🎉 せいかい！${s.combo >= 2 ? `（🔥 ${s.combo}コンボボーナス！）` : ''}` : '😊 おしい！ここで過程を見直せたから次は絶対とけるよ！'}
              </div>
              <div>👩‍🏫 ${escapeHtml(explanationText)}</div>
            </div>
          ` : ''}
        </div>

        <div class="study-footer-nav">
          ${!s.answered
            ? `<button id="showHintBtn" class="btn btn-secondary" ${s.hintLevel >= 2 ? 'disabled' : ''}>
                 💡 ${s.hintLevel === 0 ? 'ヒント1を見る' : s.hintLevel === 1 ? 'もっとやさしいヒント2' : 'ヒント表示済み'}
               </button>`
            : '<span></span>'
          }
          ${s.answered
            ? `<button id="nextQuizBtn" class="btn btn-primary">
                 ${s.qIndex < s.questions.length - 1 ? 'つぎの問題へ →' : '結果を見る →'}
               </button>`
            : ''
          }
        </div>
      `;

      bodyEl.querySelector('#toggleFormulaCheatBtn').addEventListener('click', () => {
        s.showFormulaCheat = !s.showFormulaCheat;
        renderStudyModal();
      });

      bodyEl.querySelectorAll('.choice-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const chosen = Number(btn.dataset.idx);
          s.selectedChoice = chosen;
          s.answered = true;
          const ok = chosen === q.answerIndex;
          if (ok) {
            s.correctCount++;
            s.combo++;
            if (s.combo > (state.maxCombo || 0)) state.maxCombo = s.combo;
            const bonusXp = s.combo >= 2 ? 3 : 0;
            awardProgress(12 + bonusXp, 5, null, null);
            playChime();
          } else {
            s.combo = 0;
            s.wrongQueue.push(qEntry);
          }
          window.SRSEngine.recordAnswer(state.srs, q.id, ok);
          saveState();
          renderHeaderAndHud();
          renderStudyModal();
        });
      });

      const hintBtn = bodyEl.querySelector('#showHintBtn');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          s.hintLevel = Math.min(2, s.hintLevel + 1);
          renderStudyModal();
        });
      }

      const nextQuizBtn = bodyEl.querySelector('#nextQuizBtn');
      if (nextQuizBtn) {
        nextQuizBtn.addEventListener('click', () => {
          if (s.qIndex < s.questions.length - 1) {
            s.qIndex++;
            s.answered = false;
            s.selectedChoice = null;
            s.hintLevel = 0;
            s.showFormulaCheat = false;
          } else {
            if (s.type === 'unit') {
              if (!state.completedUnits.includes(s.unit.id)) {
                state.completedUnits.push(s.unit.id);
              }
              awardProgress(30, 15, `${s.subject.name}「${s.unit.title}」をクリア！（${s.correctCount}/${s.questions.length}問正解）`, s.subject.icon);
            } else {
              awardProgress(20, 10, `AI特訓・自動ふくしゅうを完了！（${s.correctCount}/${s.questions.length}問正解）`, '🔁');
            }
            s.phase = 'complete';
            playChime();
          }
          renderStudyModal();
        });
      }

      s.currentSpeakText = q.prompt;
      return;
    }

    // フェーズ3：クリアリワード画面
    if (s.phase === 'complete') {
      progEl.style.width = '100%';
      const totalQ = s.questions.length;
      const hasWrong = s.wrongQueue.length > 0;

      bodyEl.innerHTML = `
        <div class="celebrate-box">
          <div class="celebrate-emoji">🏆</div>
          <h3 style="margin:0 0 8px; font-size:1.35rem;">クエストクリア！よくやりきったね！</h3>
          <p style="font-size:1.08rem; margin:0 0 10px;">
            正解数：<strong>${s.correctCount} / ${totalQ} 問</strong>　／　リワード記録に追加されたよ✨
          </p>
          <p class="section-sub" style="margin-bottom:18px;">
            解いた問題は「自動ふくしゅう」に登録されたよ。<br>
            頭を休めるために2分休憩して水を飲もう💧
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            ${hasWrong ? `<button id="retryWrongBtn" class="btn btn-secondary">🔁 まちがえた${s.wrongQueue.length}問だけリベンジ</button>` : ''}
            <button id="finishStudyBtn" class="btn btn-primary">🏠 クエスト画面へもどる</button>
          </div>
        </div>
      `;

      const retryBtn = bodyEl.querySelector('#retryWrongBtn');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          s.questions = [...s.wrongQueue];
          s.wrongQueue = [];
          s.qIndex = 0;
          s.correctCount = 0;
          s.answered = false;
          s.selectedChoice = null;
          s.hintLevel = 0;
          s.showFormulaCheat = false;
          s.phase = 'quiz';
          renderStudyModal();
        });
      }

      bodyEl.querySelector('#finishStudyBtn').addEventListener('click', closeStudyModal);
      s.currentSpeakText = `クエストクリア！${totalQ}問中${s.correctCount}問せいかいだよ。よくがんばったね！`;
    }
  }

  // -------------------------------------------------------
  // 公式＆テクニック暗記フラッシュカード
  // -------------------------------------------------------
  function openFlashcards() {
    flashcardState.list = getAllUnits();
    flashcardState.index = 0;
    flashcardState.flipped = false;
    document.getElementById('flashcardModal').classList.remove('hidden');
    renderFlashcard();
  }

  function renderFlashcard() {
    const { list, index, flipped } = flashcardState;
    if (list.length === 0) return;
    const entry = list[index];
    const { subject, unit } = entry;

    document.getElementById('flashcardCounter').textContent = `${index + 1} / ${list.length}`;
    const stage = document.getElementById('flashcardStage');

    if (!flipped) {
      stage.innerHTML = `
        <div class="flashcard-card">
          <div>
            <span class="tag">${subject.icon} ${escapeHtml(subject.name)}</span>
            <h3 style="font-size:1.3rem; margin:12px 0 8px;">${escapeHtml(unit.title)}</h3>
            <p class="section-sub">${escapeHtml(unit.subtitle)}</p>
          </div>
          <div style="text-align:center; padding:16px 0;">
            <p style="font-weight:800; color:#1E40AF;">この単元の「公式・解き方の過程・テクニック」を頭の中で1つ思い出してみよう！</p>
            <button id="flipCardBtn" class="btn btn-primary">🃏 カードをめくって答えを見る（+3 XP）</button>
          </div>
        </div>
      `;
      stage.querySelector('#flipCardBtn').addEventListener('click', () => {
        flashcardState.flipped = true;
        awardProgress(3, 1, null, null);
        renderHeaderAndHud();
        renderFlashcard();
      });
    } else {
      stage.innerHTML = `
        <div class="flashcard-card">
          <div>
            <span class="tag tag-done">${subject.icon} ${escapeHtml(subject.name)}：${escapeHtml(unit.title)}</span>
            <div style="margin-top:10px;">${renderFormulaAndTechHtml(unit)}</div>
          </div>
          <div class="study-footer-nav">
            <button id="prevCardBtn" class="btn btn-ghost">← まえのカード</button>
            <button id="nextCardBtn" class="btn btn-primary">つぎのカードへ →</button>
          </div>
        </div>
      `;
      stage.querySelector('#prevCardBtn').addEventListener('click', () => {
        flashcardState.index = (index - 1 + list.length) % list.length;
        flashcardState.flipped = false;
        renderFlashcard();
      });
      stage.querySelector('#nextCardBtn').addEventListener('click', () => {
        flashcardState.index = (index + 1) % list.length;
        flashcardState.flipped = false;
        renderFlashcard();
      });
    }
  }

  // -------------------------------------------------------
  // じぶん目標設定モーダル
  // -------------------------------------------------------
  function openGoalModal() {
    const list = document.getElementById('goalInputsList');
    list.innerHTML = '';
    const curr = getCurriculum();

    SUBJECT_ORDER.forEach((subjId) => {
      const subj = curr[subjId];
      if (!subj) return;
      const g = getSubjectGoal(subjId);
      const row = document.createElement('div');
      row.className = 'goal-row';
      row.innerHTML = `
        <div class="goal-row-head">
          <span>${subj.icon} ${escapeHtml(subj.name)}</span>
          <span id="goalPreview-${subjId}" style="color:${subj.color};">${g.current}点 → 目標 ${g.target}点</span>
        </div>
        <div class="goal-sliders">
          <label>
            いまの点数：<strong id="curVal-${subjId}">${g.current}</strong>点
            <input type="range" min="0" max="100" step="5" value="${g.current}" data-subj="${subjId}" data-kind="current">
          </label>
          <label>
            めざす目標：<strong id="tgtVal-${subjId}">${g.target}</strong>点
            <input type="range" min="10" max="100" step="5" value="${g.target}" data-subj="${subjId}" data-kind="target">
          </label>
        </div>
      `;
      row.querySelectorAll('input[type="range"]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const c = Number(row.querySelector('[data-kind="current"]').value);
          const t = Number(row.querySelector('[data-kind="target"]').value);
          row.querySelector(`#curVal-${subjId}`).textContent = c;
          row.querySelector(`#tgtVal-${subjId}`).textContent = t;
          row.querySelector(`#goalPreview-${subjId}`).textContent = `${c}点 → 目標 ${t}点`;
        });
      });
      list.appendChild(row);
    });

    document.getElementById('goalModal').classList.remove('hidden');
  }

  // -------------------------------------------------------
  // 10分集中タイマー
  // -------------------------------------------------------
  function formatTime(sec) {
    return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    const str = formatTime(timerState.remainingSec);
    document.getElementById('headerTimerText').textContent = str;
    document.getElementById('timerClock').textContent = str;
    document.getElementById('timerToggleBtn').classList.toggle('running', timerState.running);

    const badge = document.getElementById('timerModeBadge');
    const switchBtn = document.getElementById('timerSwitchModeBtn');
    if (timerState.mode === 'focus') {
      badge.textContent = '集中タイム（10分）';
      badge.className = 'timer-mode-badge focus';
      switchBtn.textContent = '休憩(2分)へ';
    } else {
      badge.textContent = '脳の休憩タイム（2分）';
      badge.className = 'timer-mode-badge break';
      switchBtn.textContent = '集中(10分)へ';
    }
    document.getElementById('timerStartPauseBtn').textContent = timerState.running ? '一時停止' : 'スタート';
  }

  function toggleTimer() {
    if (timerState.running) {
      clearInterval(timerState.intervalId);
      timerState.running = false;
    } else {
      timerState.running = true;
      timerState.intervalId = setInterval(() => {
        timerState.remainingSec--;
        if (timerState.remainingSec <= 0) {
          clearInterval(timerState.intervalId);
          timerState.running = false;
          playChime();
          if (timerState.mode === 'focus') {
            const today = getToday();
            state.blocksByDate[today] = (state.blocksByDate[today] || 0) + 1;
            awardProgress(25, 10, '10分集中タイマーをやりきった！', '⏱️');
            renderAll();
            alert('🎉 10分集中クリア！+25 XP & +10 コイン獲得！\n今から2分間、伸びをして水を飲んで脳を休ませよう！');
            timerState.mode = 'break';
            timerState.remainingSec = 120;
          } else {
            alert('🌿 2分休憩おわり！スッキリしたかな？\nまた10分だけいっしょにやってみよう！');
            timerState.mode = 'focus';
            timerState.remainingSec = 600;
          }
        }
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  }

  // -------------------------------------------------------
  // AI家庭教師チャット
  // -------------------------------------------------------
  function appendChatBubble(sender, text) {
    const box = document.getElementById('chatMessages');
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    bubble.textContent = text;
    box.appendChild(bubble);
    box.scrollTop = box.scrollHeight;
  }

  async function sendTutorMessage(text) {
    const msg = (text || '').trim();
    if (!msg) return;
    appendChatBubble('user', msg);
    document.getElementById('chatInput').value = '';

    const thinking = document.createElement('div');
    thinking.className = 'chat-bubble tutor';
    thinking.textContent = 'みらい先生がわかりやすくまとめているよ…';
    const box = document.getElementById('chatMessages');
    box.appendChild(thinking);
    box.scrollTop = box.scrollHeight;

    thinking.textContent = await window.TutorEngine.reply(msg, state.geminiApiKey);
    box.scrollTop = box.scrollHeight;
  }

  // -------------------------------------------------------
  // イベントリスナー初期化
  // -------------------------------------------------------
  function initEvents() {
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll('.cond-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.conditionByDate[getToday()] = btn.dataset.cond;
        saveState();
        renderHome();
      });
    });

    // じぶん目標設定
    document.getElementById('goalSettingBtn').addEventListener('click', openGoalModal);
    document.getElementById('editGoalsInlineBtn').addEventListener('click', openGoalModal);
    document.getElementById('cancelGoalBtn').addEventListener('click', () => {
      document.getElementById('goalModal').classList.add('hidden');
    });
    document.getElementById('saveGoalBtn').addEventListener('click', () => {
      const list = document.getElementById('goalInputsList');
      SUBJECT_ORDER.forEach((subjId) => {
        const curInp = list.querySelector(`input[data-subj="${subjId}"][data-kind="current"]`);
        const tgtInp = list.querySelector(`input[data-subj="${subjId}"][data-kind="target"]`);
        if (curInp && tgtInp) {
          state.subjectGoals[subjId] = {
            current: Number(curInp.value),
            target: Math.max(Number(curInp.value), Number(tgtInp.value))
          };
        }
      });
      window.GameEngine.addAchievementLog(state, 'じぶんの5教科目標スコアを設定した！', '🎯');
      saveState();
      document.getElementById('goalModal').classList.add('hidden');
      showToast('🎯 じぶん目標を保存したよ！この目標に向かって進もう！');
      renderAll();
    });

    // AI処方箋ボタン
    const diagHomeBtn = document.getElementById('openDiagnosticFromHomeBtn');
    if (diagHomeBtn) {
      diagHomeBtn.addEventListener('click', () => switchTab('diagnostic'));
    }
    document.getElementById('openFlashcardsBtn').addEventListener('click', openFlashcards);
    document.getElementById('openFlashcardsFromReviewBtn').addEventListener('click', openFlashcards);
    document.getElementById('closeFlashcardBtn').addEventListener('click', () => {
      document.getElementById('flashcardModal').classList.add('hidden');
    });
    document.getElementById('startWeakDrillBtn').addEventListener('click', () => {
      const rx = window.GameEngine.buildAiPrescription(state, getAllUnits(), calcSubjectScore);
      startReviewSession(rx.weakQIds, '⚡ AI弱点特訓ドリル');
    });

    // 読み上げ
    document.getElementById('speakGreetingBtn').addEventListener('click', () => {
      speakText(document.getElementById('dailyGreetingText').textContent);
    });
    document.getElementById('studySpeakBtn').addEventListener('click', () => {
      if (activeStudySession && activeStudySession.currentSpeakText) {
        speakText(activeStudySession.currentSpeakText);
      }
    });

    document.getElementById('exitStudyBtn').addEventListener('click', closeStudyModal);

    // 10分タイマー
    const timerPanel = document.getElementById('timerPanel');
    document.getElementById('timerToggleBtn').addEventListener('click', () => timerPanel.classList.toggle('hidden'));
    document.getElementById('closeTimerPanel').addEventListener('click', () => timerPanel.classList.add('hidden'));
    document.getElementById('timerStartPauseBtn').addEventListener('click', toggleTimer);
    document.getElementById('timerResetBtn').addEventListener('click', () => {
      clearInterval(timerState.intervalId);
      timerState.running = false;
      timerState.remainingSec = timerState.mode === 'focus' ? 600 : 120;
      updateTimerUI();
    });
    document.getElementById('timerSwitchModeBtn').addEventListener('click', () => {
      clearInterval(timerState.intervalId);
      timerState.running = false;
      timerState.mode = timerState.mode === 'focus' ? 'break' : 'focus';
      timerState.remainingSec = timerState.mode === 'focus' ? 600 : 120;
      updateTimerUI();
    });

    // 30秒脳スイッチONルーティン
    document.getElementById('startRoutineBtn').addEventListener('click', () => {
      if (routineIntervalId) clearInterval(routineIntervalId);
      const steps = window.HabitsModule.ROUTINE_STEPS;
      let idx = 0;
      let left = steps[0].sec;
      const textEl = document.getElementById('routineStepText');
      textEl.textContent = steps[0].text;

      routineIntervalId = setInterval(() => {
        left--;
        if (left <= 0) {
          idx++;
          if (idx >= steps.length) {
            clearInterval(routineIntervalId);
            routineIntervalId = null;
            playChime();
            awardProgress(5, 2, '勉強前の30秒脳スイッチONルーティンを完了！', '🧘');
            textEl.textContent = '✨ スイッチON完了！さあ10分だけクエストを始めよう！';
            renderHeaderAndHud();
            return;
          }
          left = steps[idx].sec;
          textEl.textContent = steps[idx].text;
        }
      }, 1000);
    });

    // 入試日設定モーダル
    const examModal = document.getElementById('examDateModal');
    const openExamModal = () => {
      document.getElementById('examDateInput').value = state.examDate || '2027-03-04';
      examModal.classList.remove('hidden');
    };
    document.getElementById('examDateBtn').addEventListener('click', openExamModal);
    document.getElementById('editExamDateInlineBtn').addEventListener('click', openExamModal);
    document.getElementById('cancelExamDateBtn').addEventListener('click', () => examModal.classList.add('hidden'));
    document.getElementById('saveExamDateBtn').addEventListener('click', () => {
      const val = document.getElementById('examDateInput').value;
      if (val) {
        state.examDate = val;
        saveState();
        renderAll();
      }
      examModal.classList.add('hidden');
    });

    // AI API設定
    const apiModal = document.getElementById('apiSettingsModal');
    document.getElementById('openApiSettingsBtn').addEventListener('click', () => {
      document.getElementById('geminiApiKeyInput').value = state.geminiApiKey || '';
      apiModal.classList.remove('hidden');
    });
    document.getElementById('cancelApiBtn').addEventListener('click', () => apiModal.classList.add('hidden'));
    document.getElementById('saveApiBtn').addEventListener('click', () => {
      state.geminiApiKey = document.getElementById('geminiApiKeyInput').value.trim();
      saveState();
      apiModal.classList.add('hidden');
      alert(state.geminiApiKey ? 'Gemini APIキーを保存しました！' : '内蔵AIモードに設定しました！');
    });

    // チャット
    document.getElementById('chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      sendTutorMessage(document.getElementById('chatInput').value);
    });
    document.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => sendTutorMessage(btn.dataset.q));
    });

    // データ管理
    document.getElementById('exportDataBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `stepquest-backup-${getToday()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = Object.assign(cloneDefault(), JSON.parse(reader.result));
          saveState();
          renderAll();
          alert('学習データを復元しました！');
        } catch (err) {
          alert('ファイルの読み込みに失敗しました。');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetDataBtn').addEventListener('click', () => {
      if (confirm('学習記録をすべて初期化しますか？（元に戻せません）')) {
        state = cloneDefault();
        saveState();
        renderAll();
      }
    });
  }

  function initPwa() {
    // Service Worker 登録（http/https 環境のみ安全に実行）
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('SW registration skipped:', err);
      });
    }

    const installBtn = document.getElementById('installAppBtn');
    if (!installBtn) return;

    let deferredPrompt = null;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);

    if (isIos && !isStandalone) {
      installBtn.classList.remove('hidden');
      installBtn.addEventListener('click', () => {
        alert('📲 iPhone / iPad でホーム画面に追加する方法：\n\n1. Safari画面の下（または右上）の「共有（□↑）」ボタンをタップ\n2.「ホーム画面に追加」を選ぶ\n3. 右上の「追加」を押すとアプリのように使えます！');
      });
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.classList.remove('hidden');
    });

    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.classList.add('hidden');
    });
  }

  function boot() {
    updateStreak();
    initEvents();
    initPwa();
    updateTimerUI();
    renderAll();

    appendChatBubble(
      'tutor',
      'こんにちは！新潟・下越地域の高校受験を応援するAI家庭教師「みらい先生」だよ👩‍🏫\n\nわからない公式や解き方の過程、新潟県公立入試のコツ、やる気の悩みまでなんでも送ってね！'
    );
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
