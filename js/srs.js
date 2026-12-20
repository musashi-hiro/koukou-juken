// =========================================================
// 間隔反復（SRS: Spaced Repetition System）エンジン
// ワーキングメモリーが少ない学習者向けに、短い間隔で確実に定着させる
// 間隔: 間違い -> 0日(すぐ), Lv1 -> 1日後, Lv2 -> 3日後, Lv3 -> 7日後, Lv4 -> 14日後
// =========================================================

window.SRSEngine = (function () {
  const INTERVAL_DAYS = [0, 1, 3, 7, 14];

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function addDays(dateStr, days) {
    const parts = dateStr.split('-').map(Number);
    const d = new Date(parts[0], parts[1] - 1, parts[2]);
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function recordAnswer(srsMap, questionId, isCorrect) {
    const today = getTodayStr();
    const prev = srsMap[questionId] || { level: 0, wrongCount: 0, correctCount: 0, nextDue: today };

    if (isCorrect) {
      const nextLevel = Math.min(prev.level + 1, INTERVAL_DAYS.length - 1);
      const waitDays = INTERVAL_DAYS[nextLevel];
      srsMap[questionId] = {
        level: nextLevel,
        wrongCount: prev.wrongCount,
        correctCount: prev.correctCount + 1,
        lastReviewed: today,
        nextDue: addDays(today, waitDays)
      };
    } else {
      srsMap[questionId] = {
        level: 0,
        wrongCount: prev.wrongCount + 1,
        correctCount: prev.correctCount,
        lastReviewed: today,
        nextDue: today // 間違えた問題は今日すぐ再復習対象
      };
    }
    return srsMap[questionId];
  }

  function getDueQuestionIds(srsMap) {
    const today = getTodayStr();
    return Object.keys(srsMap).filter((qId) => {
      const item = srsMap[qId];
      return item && item.nextDue <= today;
    });
  }

  function getStats(srsMap) {
    const today = getTodayStr();
    let due = 0;
    let mastered = 0;
    let weak = 0;

    Object.keys(srsMap).forEach((qId) => {
      const item = srsMap[qId];
      if (!item) return;
      if (item.nextDue <= today) due++;
      if (item.level >= 2) mastered++;
      if (item.wrongCount > 0 && item.level < 2) weak++;
    });

    return { due, mastered, weak };
  }

  return {
    getTodayStr,
    addDays,
    recordAnswer,
    getDueQuestionIds,
    getStats
  };
})();
