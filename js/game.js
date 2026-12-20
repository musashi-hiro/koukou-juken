// =========================================================
// ゲーム要素・リワード（達成記録）・AI弱点診断エンジン (js/game.js)
// =========================================================

window.GameEngine = (function () {
  const LEVELS = [
    { level: 1, title: '基礎みならい', minXp: 0, icon: '🌱' },
    { level: 2, title: 'ステップチャレンジャー', minXp: 80, icon: '🌿' },
    { level: 3, title: 'コツコツ冒険者', minXp: 200, icon: '⭐' },
    { level: 4, title: '公式ハンター', minXp: 360, icon: '🔥' },
    { level: 5, title: '新潟入試ファイター', minXp: 560, icon: '🛡️' },
    { level: 6, title: '5教科バランサー', minXp: 820, icon: '⚔️' },
    { level: 7, title: '弱点ブレイカー', minXp: 1150, icon: '💎' },
    { level: 8, title: '合格マスター', minXp: 1550, icon: '👑' }
  ];

  const BADGES = [
    // 1-9: 単元クリア系
    { id: 'first_unit', icon: '🎯', name: 'はじめの一歩', desc: '最初の1単元をクリアした！', check: (st) => (st.completedUnits || []).length >= 1 },
    { id: 'three_units', icon: '🌱', name: '基礎3単元クリア', desc: '3つの単元をクリアした！', check: (st) => (st.completedUnits || []).length >= 3 },
    { id: 'five_units', icon: '🌟', name: '基礎5単元突破', desc: '5つの単元をクリアした！', check: (st) => (st.completedUnits || []).length >= 5 },
    { id: 'ten_units', icon: '🏆', name: '基礎10単元マスター', desc: '10単元クリア！実力がメキメキ上がってる！', check: (st) => (st.completedUnits || []).length >= 10 },
    { id: 'fifteen_units', icon: '🚀', name: '15単元チャレンジャー', desc: '15単元クリア！かなり基礎が固まってきた！', check: (st) => (st.completedUnits || []).length >= 15 },
    { id: 'twenty_units', icon: '💎', name: '20単元ブレイカー', desc: '20単元クリア！5教科の土台がバッチリ！', check: (st) => (st.completedUnits || []).length >= 20 },
    { id: 'thirty_units', icon: '🔥', name: '30単元ハイランナー', desc: '30単元クリア！半分以上を制覇！', check: (st) => (st.completedUnits || []).length >= 30 },
    { id: 'forty_units', icon: '⚔️', name: '40単元エキスパート', desc: '40単元クリア！入試の基礎はほぼ完璧！', check: (st) => (st.completedUnits || []).length >= 40 },
    { id: 'fifty_units', icon: '👑', name: '全50単元グランドマスター', desc: '全5教科50単元をすべてクリアした伝説の証！', check: (st) => (st.completedUnits || []).length >= 50 },

    // 10-19: 5教科別クリア系
    { id: 'math_starter', icon: '📐', name: '数学の芽', desc: '数学を3単元クリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('math-')).length >= 3 },
    { id: 'math_master', icon: '🔷', name: '数学基礎マスター', desc: '数学の全10単元をクリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('math-')).length >= 10 },
    { id: 'eng_starter', icon: '🔤', name: '英語の芽', desc: '英語を3単元クリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('eng-')).length >= 3 },
    { id: 'eng_master', icon: '🟣', name: '英語基礎マスター', desc: '英語の全10単元をクリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('eng-')).length >= 10 },
    { id: 'jpn_starter', icon: '📖', name: '国語の芽', desc: '国語を3単元クリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('jpn-')).length >= 3 },
    { id: 'jpn_master', icon: '🌸', name: '国語基礎マスター', desc: '国語の全10単元をクリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('jpn-')).length >= 10 },
    { id: 'sci_starter', icon: '🔬', name: '理科の芽', desc: '理科を3単元クリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('sci-')).length >= 3 },
    { id: 'sci_master', icon: '🧪', name: '理科基礎マスター', desc: '理科の全10単元をクリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('sci-')).length >= 10 },
    { id: 'soc_starter', icon: '🌍', name: '社会の芽', desc: '社会を3単元クリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('soc-')).length >= 3 },
    { id: 'soc_master', icon: '🗺️', name: '社会基礎マスター', desc: '社会の全10単元をクリアした！', check: (st) => (st.completedUnits || []).filter((id) => id.startsWith('soc-')).length >= 10 },

    // 20-25: コンボ・復習定着系
    { id: 'combo_3', icon: '⚡', name: '3連続コンボ！', desc: 'クイズで3問連続せいかいした！', check: (st) => (st.maxCombo || 0) >= 3 },
    { id: 'combo_5', icon: '💥', name: '5連続パーフェクト', desc: 'クイズで5問連続せいかいした！', check: (st) => (st.maxCombo || 0) >= 5 },
    { id: 'combo_10', icon: '🌈', name: '10連続無双！', desc: 'クイズで10問連続せいかいした！', check: (st) => (st.maxCombo || 0) >= 10 },
    { id: 'srs_master', icon: '🔁', name: '記憶の定着ワザ', desc: '自動ふくしゅうで5問以上を定着させた！', check: (st) => window.SRSEngine.getStats(st.srs || {}).mastered >= 5 },
    { id: 'srs_20', icon: '🧠', name: '忘却曲線クラッシャー', desc: '20問以上をしっかり定着させた！', check: (st) => window.SRSEngine.getStats(st.srs || {}).mastered >= 20 },
    { id: 'srs_50', icon: '🏛️', name: '基礎記憶50問達成', desc: '50問以上を長期記憶に定着させた！', check: (st) => window.SRSEngine.getStats(st.srs || {}).mastered >= 50 },

    // 26-30: 集中・継続・習慣・コイン系
    { id: 'focus_block', icon: '⏱️', name: '10分集中クリア', desc: '10分集中タイマーを1回やりきった！', check: (st) => Object.values(st.blocksByDate || {}).reduce((a, b) => a + b, 0) >= 1 },
    { id: 'focus_5', icon: '⌛', name: '集中ブロック5回達成', desc: '10分集中タイマーを合計5回クリアした！', check: (st) => Object.values(st.blocksByDate || {}).reduce((a, b) => a + b, 0) >= 5 },
    { id: 'habit_hero', icon: '🌿', name: '脳コンディション達人', desc: '1日の生活習慣を5つぜんぶ達成した！', check: (st) => Object.values(st.habitsByDate || {}).some((arr) => (arr || []).length >= 5) },
    { id: 'streak_3', icon: '📅', name: '3日連続チャレンジ', desc: '3日つづけてアプリを開いた！', check: (st) => (st.streakDays || 0) >= 3 },
    { id: 'streak_7', icon: '🏅', name: '1週間連続の英雄', desc: '7日つづけてコツコツ学習を続けた！', check: (st) => (st.streakDays || 0) >= 7 }
  ];

  const DEFAULT_REWARD_SHOP = [
    { id: 'r1', icon: '🎮', title: 'ゲーム・動画 15分ごほうび券', cost: 40 },
    { id: 'r2', icon: '🍫', title: '好きなおやつタイム券', cost: 30 },
    { id: 'r3', icon: '🛁', title: 'ゆっくりリラックス・休憩10分券', cost: 20 },
    { id: 'r4', icon: '🎵', title: '好きな音楽を聴きながら休憩券', cost: 25 }
  ];

  function getLevelInfo(xp) {
    let current = LEVELS[0];
    let next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (xp >= LEVELS[i].minXp) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    const progressPct = next
      ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
      : 100;
    const toNext = next ? Math.max(0, next.minXp - xp) : 0;
    return { current, next, progressPct, toNext };
  }

  function evaluateBadges(state) {
    const unlocked = state.unlockedBadges || [];
    const newlyUnlocked = [];
    BADGES.forEach((b) => {
      if (!unlocked.includes(b.id) && b.check(state)) {
        unlocked.push(b.id);
        newlyUnlocked.push(b);
      }
    });
    state.unlockedBadges = unlocked;
    return newlyUnlocked;
  }

  function addAchievementLog(state, text, icon) {
    const logs = state.achievementLogs || [];
    const now = new Date();
    const dateLabel = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    logs.unshift({ date: dateLabel, icon: icon || '✨', text });
    state.achievementLogs = logs.slice(0, 40);
  }

  // AI弱点診断 & 最短点数アップ処方箋
  function buildAiPrescription(state, allUnits, calcSubjectScoreFn) {
    const goals = state.subjectGoals || {};
    const subjGaps = [];
    const subjects = Object.values(window.CURRICULUM_DATA || {});

    subjects.forEach((subj) => {
      const g = goals[subj.id] || { current: 25, target: 55 };
      const { score, doneCount, totalCount } = calcSubjectScoreFn(subj.id);
      const remainingToTarget = Math.max(0, g.target - score);
      subjGaps.push({
        subj,
        score,
        target: g.target,
        gap: remainingToTarget,
        doneCount,
        totalCount
      });
    });

    subjGaps.sort((a, b) => b.gap - a.gap);
    const topPriority = subjGaps[0];

    // SRSで間違いが多い問題をピックアップ
    const weakQIds = Object.keys(state.srs || {}).filter((id) => {
      const item = state.srs[id];
      return item && item.wrongCount > 0 && item.level < 2;
    });

    // 最優先教科の未完了単元を探す
    let recommendedUnit = null;
    if (topPriority) {
      const uncompleted = (topPriority.subj.units || []).find((u) => !(state.completedUnits || []).includes(u.id));
      if (uncompleted) recommendedUnit = { subject: topPriority.subj, unit: uncompleted };
    }
    if (!recommendedUnit) {
      recommendedUnit = allUnits.find((e) => !(state.completedUnits || []).includes(e.unit.id)) || allUnits[0] || null;
    }

    let message = '';
    if (weakQIds.length >= 2) {
      message = `いま「まちがえた問題」が ${weakQIds.length} 問たまっているよ！新潟県公立入試は基礎の取りこぼしをなくすのが一番の近道。まずは【AI弱点特訓】でその ${Math.min(5, weakQIds.length)} 問をやっつけよう！`;
    } else if (topPriority && topPriority.gap > 0 && recommendedUnit) {
      message = `じぶんの目標点までいちばん伸びしろが大きいのは【${topPriority.subj.name}（あと+${topPriority.gap}点）】だよ！まずは「${recommendedUnit.unit.title}」の公式と解き方テクニックを10分だけ押さえよう！`;
    } else {
      message = 'すごい！目標ペースにしっかり乗っているよ！公式フラッシュカードと自動ふくしゅうで、本番でミスしない記憶に固めよう！';
    }

    return {
      message,
      weakCount: weakQIds.length,
      weakQIds,
      recommendedUnit,
      topPriority
    };
  }

  return {
    LEVELS,
    BADGES,
    DEFAULT_REWARD_SHOP,
    getLevelInfo,
    evaluateBadges,
    addAchievementLog,
    buildAiPrescription
  };
})();
