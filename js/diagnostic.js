// =========================================================
// 5教科 実力判断テスト ＆ 得意・苦手バランス診断 (js/diagnostic.js)
// - 全5教科の基礎問題から均等に出題（各教科4問＝計20問）
// - 5角形レーダーチャート＋色分けグラフで今の状況を可視化
// - 苦手教科を優先した「基礎バランス特訓」を自動生成
// =========================================================

window.DiagnosticModule = (function () {
  const SUBJECT_ORDER = ['math', 'english', 'japanese', 'science', 'social'];
  let session = null;
  let savedResult = null;
  let savedHandlers = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // 5教科から均等に4問ずつ（計20問）の基礎診断セットを作成
  function buildDiagnosticQuestions() {
    const curr = window.CURRICULUM_DATA || {};
    const items = [];

    SUBJECT_ORDER.forEach((subjId) => {
      const subj = curr[subjId];
      if (!subj || !subj.units || subj.units.length === 0) return;
      const units = subj.units;
      // 序盤・中盤・終盤から均等に4単元選んで1問ずつ抽出
      const pickIndices = [0, 3, 6, 9].filter((i) => i < units.length);
      while (pickIndices.length < Math.min(4, units.length)) {
        const nextIdx = pickIndices.length;
        if (!pickIndices.includes(nextIdx)) pickIndices.push(nextIdx);
      }

      pickIndices.forEach((uIdx) => {
        const unit = units[uIdx];
        const qs = unit.questions || [];
        if (qs.length > 0) {
          const q = qs[Math.floor(Math.random() * qs.length)];
          items.push({ subject: subj, unit, question: q });
        }
      });
    });

    return items;
  }

  function startTest() {
    const items = buildDiagnosticQuestions();
    if (items.length === 0) return;
    session = {
      items,
      index: 0,
      answered: false,
      selected: null,
      resultsBySubj: {
        math: { correct: 0, total: 0 },
        english: { correct: 0, total: 0 },
        japanese: { correct: 0, total: 0 },
        science: { correct: 0, total: 0 },
        social: { correct: 0, total: 0 }
      },
      wrongIds: [],
      wrongDetails: []
    };
    render(savedResult, savedHandlers);
  }

  function finishTest(saveCallback) {
    const scores = {};
    SUBJECT_ORDER.forEach((subjId) => {
      const r = session.resultsBySubj[subjId];
      scores[subjId] = r.total > 0 ? Math.round((r.correct / r.total) * 100) : 0;
    });

    const result = {
      date: new Date().toLocaleDateString('ja-JP'),
      scores,
      raw: JSON.parse(JSON.stringify(session.resultsBySubj)),
      wrongIds: [...session.wrongIds],
      wrongDetails: [...(session.wrongDetails || [])]
    };
    savedResult = result;
    session = null;
    if (typeof saveCallback === 'function') {
      saveCallback(result);
    } else {
      render(result, savedHandlers);
    }
  }

  // SVG 5角形レーダーチャート生成
  function renderRadarSvg(scores) {
    const cx = 140;
    const cy = 135;
    const maxR = 90;
    const labels = [
      { id: 'math', text: '📐 数学' },
      { id: 'english', text: '🔤 英語' },
      { id: 'japanese', text: '📖 国語' },
      { id: 'science', text: '🔬 理科' },
      { id: 'social', text: '🌍 社会' }
    ];

    function getPoint(idx, pct) {
      const angle = (-Math.PI / 2) + (idx * 2 * Math.PI / 5);
      const r = (pct / 100) * maxR;
      return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    }

    const rings = [25, 50, 75, 100].map((pct) => {
      const pts = [0, 1, 2, 3, 4].map((i) => getPoint(i, pct).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="#475569" stroke-width="${pct === 100 ? 2 : 1}" stroke-dasharray="${pct === 100 ? '' : '3,3'}" />`;
    }).join('');

    const axes = [0, 1, 2, 3, 4].map((i) => {
      const [x, y] = getPoint(i, 100);
      return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#475569" stroke-width="1" />`;
    }).join('');

    const dataPts = labels.map((l, i) => getPoint(i, Math.max(10, scores[l.id] || 0)).join(',')).join(' ');
    const dots = labels.map((l, i) => {
      const [x, y] = getPoint(i, Math.max(10, scores[l.id] || 0));
      return `<circle cx="${x}" cy="${y}" r="5" fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.5" />`;
    }).join('');

    const labelEls = labels.map((l, i) => {
      const [x, y] = getPoint(i, 126);
      const val = scores[l.id] ?? 0;
      return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11.5" font-weight="bold" fill="#F1F5F9">${l.text} (${val}%)</text>`;
    }).join('');

    return `
      <svg viewBox="0 0 280 270" class="radar-svg" role="img" aria-label="5教科実力バランスレーダーチャート">
        ${rings}
        ${axes}
        <polygon points="${dataPts}" fill="rgba(59, 130, 246, 0.35)" stroke="#60A5FA" stroke-width="3" />
        ${dots}
        ${labelEls}
      </svg>
    `;
  }

  // 得意・苦手を分析して、基礎問題を平均的に底上げする10問セットを作成
  function buildBalancedTrainingItems(diagnosticResult) {
    const curr = window.CURRICULUM_DATA || {};
    const scores = (diagnosticResult && diagnosticResult.scores) || {};
    const ranked = [...SUBJECT_ORDER].sort((a, b) => (scores[a] || 0) - (scores[b] || 0));

    // 一番苦手な教科から3問、2番目から3問、3番目から2問、残りから1問ずつ＝計10問
    const quotas = [3, 3, 2, 1, 1];
    const picked = [];

    ranked.forEach((subjId, idx) => {
      const subj = curr[subjId];
      if (!subj) return;
      const pool = [];
      (subj.units || []).forEach((u) => {
        (u.questions || []).forEach((q) => pool.push({ subject: subj, unit: u, question: q }));
      });
      // 診断で間違えた問題を優先
      const wrongSet = new Set((diagnosticResult && diagnosticResult.wrongIds) || []);
      pool.sort((a, b) => {
        const aWrong = wrongSet.has(a.question.id) ? 0 : 1;
        const bWrong = wrongSet.has(b.question.id) ? 0 : 1;
        if (aWrong !== bWrong) return aWrong - bWrong;
        return Math.random() - 0.5;
      });
      picked.push(...pool.slice(0, quotas[idx] || 1));
    });

    return picked;
  }

  function render(diagnosticResult, handlers) {
    if (diagnosticResult !== undefined) savedResult = diagnosticResult;
    if (handlers !== undefined) savedHandlers = handlers;
    const activeResult = diagnosticResult !== undefined ? diagnosticResult : savedResult;
    const activeHandlers = handlers !== undefined ? handlers : savedHandlers;

    const root = document.getElementById('diagnosticRoot');
    if (!root) return;

    // 1. テスト実行中の画面
    if (session) {
      const item = session.items[session.index];
      const q = item.question;
      const pct = Math.round(((session.index + 1) / session.items.length) * 100);
      const isOk = session.answered && session.selected === q.answerIndex;

      root.innerHTML = `
        <div class="diag-test-card" data-subject="${item.subject.id}">
          <div class="diag-progress-row">
            <span class="tag tag-impact">📊 実力判断テスト ${session.index + 1} / ${session.items.length}</span>
            <span class="tag" style="border-color:var(--subj-color); color:var(--subj-dark);">${item.subject.icon} ${escapeHtml(item.subject.name)}（${escapeHtml(item.unit.title)}）</span>
            <button id="diagCancelBtn" class="btn btn-ghost btn-sm">✕ 中断する</button>
          </div>
          <div class="progress-track" style="margin-bottom:14px;">
            <div class="progress-fill" style="width:${pct}%; background:var(--subj-color);"></div>
          </div>

          <p class="quiz-prompt">${escapeHtml(q.prompt)}</p>
          <div class="choices-list">
            ${q.choices.map((c, idx) => {
              let cls = 'choice-btn';
              if (session.answered) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === session.selected) cls += ' wrong';
              }
              return `<button class="${cls}" data-diag-idx="${idx}" ${session.answered ? 'disabled' : ''}>${idx + 1}. ${escapeHtml(c)}</button>`;
            }).join('')}
          </div>

          ${session.answered ? `
            <div class="feedback-box ${isOk ? 'ok' : 'ng'}" style="margin-top:12px;">
              <div><strong>${isOk ? '🎉 せいかい！' : '📝 チェック！'}</strong> ${escapeHtml(q.explanation)}</div>
            </div>
            <div style="margin-top:14px; text-align:right;">
              <button id="diagNextBtn" class="btn btn-primary">${session.index < session.items.length - 1 ? 'つぎの問題へ →' : '📊 診断結果を見る →'}</button>
            </div>
          ` : ''}
        </div>
      `;

      root.querySelector('#diagCancelBtn').addEventListener('click', () => {
        session = null;
        render(activeResult, activeHandlers);
      });

      root.querySelectorAll('[data-diag-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (session.answered) return;
          const idx = Number(btn.getAttribute('data-diag-idx'));
          session.selected = idx;
          session.answered = true;
          const subjId = item.subject.id;
          session.resultsBySubj[subjId].total++;
          if (idx === q.answerIndex) {
            session.resultsBySubj[subjId].correct++;
          } else {
            session.wrongIds.push(q.id);
            session.wrongDetails.push({
              subjName: item.subject.name,
              subjIcon: item.subject.icon,
              unitTitle: item.unit.title
            });
          }
          render(activeResult, activeHandlers);
        });
      });

      const nextBtn = root.querySelector('#diagNextBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          if (session.index < session.items.length - 1) {
            session.index++;
            session.answered = false;
            session.selected = null;
            render(activeResult, activeHandlers);
          } else {
            finishTest(activeHandlers && activeHandlers.onSaveResult);
          }
        });
      }
      return;
    }

    // 2. まだ診断を受けていない場合、または結果表示画面
    if (!activeResult) {
      root.innerHTML = `
        <div class="diag-intro-card">
          <h3>🎯 まずは「実力判断テスト（20問）」で今の状況をチェックしよう！</h3>
          <p class="section-sub" style="margin-bottom:14px;">
            5教科の全範囲から基礎問題を<strong>4問ずつ（合計20問）</strong>出題します。<br>
            テストが終わると「得意・苦手」がレーダーチャートで可視化され、<strong>5教科を平均的に取れる専用特訓メニュー</strong>が自動で作られます！
          </p>
          <button id="startDiagBtn" class="btn btn-primary">📊 実力判断テストを始める（約5分）</button>
        </div>
      `;
      root.querySelector('#startDiagBtn').addEventListener('click', () => startTest());
      return;
    }

    // 3. 診断結果の可視化＆バランス特訓メニュー
    const curr = window.CURRICULUM_DATA || {};
    const scores = activeResult.scores || {};
    const raw = activeResult.raw || {};
    const ranked = [...SUBJECT_ORDER].sort((a, b) => (scores[a] || 0) - (scores[b] || 0));
    const weakSubj = curr[ranked[0]];
    const strongSubj = curr[ranked[ranked.length - 1]];
    const avgPct = Math.round(SUBJECT_ORDER.reduce((s, id) => s + (scores[id] || 0), 0) / 5);

    const barsHtml = SUBJECT_ORDER.map((subjId) => {
      const subj = curr[subjId];
      if (!subj) return '';
      const val = scores[subjId] || 0;
      const r = raw[subjId] || { correct: 0, total: 4 };
      let statusBadge = '<span class="diag-badge mid">👍 ふつう</span>';
      if (val >= 75) statusBadge = '<span class="diag-badge good">🌟 得意！</span>';
      else if (val <= 50) statusBadge = '<span class="diag-badge weak">⚠️ 苦手（優先）</span>';

      return `
        <div class="diag-bar-row">
          <div class="diag-bar-label" style="color:${subj.color}">${subj.icon} ${escapeHtml(subj.name)}</div>
          <div class="chart-bar-track">
            <div class="chart-bar-fill" style="width:${val}%; background:${subj.color}"></div>
          </div>
          <div class="diag-bar-val">${r.correct}/${r.total} (${val}%)</div>
          <div>${statusBadge}</div>
        </div>
      `;
    }).join('');

    const wrongDetails = activeResult.wrongDetails || [];
    const wrongUnitsHtml = wrongDetails.length > 0
      ? `<div style="margin-top:10px; font-size:0.85rem;">
           <strong>📌 まちがえた単元（ここを復習すると伸びる！）：</strong>
           <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
             ${wrongDetails.map((w) => `<span class="tag">${w.subjIcon} ${escapeHtml(w.subjName)}：${escapeHtml(w.unitTitle)}</span>`).join('')}
           </div>
         </div>`
      : '<div style="margin-top:8px; font-size:0.88rem; color:#A7F3D0;">🎉 全問正解！どの単元も基礎バッチリです！</div>';

    root.innerHTML = `
      <div class="diag-result-grid">
        <div class="diag-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <h3 style="margin:0;">🕸️ 5教科 実力バランス（平均 ${avgPct}%）</h3>
            <span class="tag">診断日：${escapeHtml(activeResult.date)}</span>
          </div>
          <div class="radar-wrap">
            ${renderRadarSvg(scores)}
          </div>
        </div>

        <div class="diag-panel">
          <h3 style="margin:0 0 12px;">📊 得意・苦手 判定レポート</h3>
          <div class="diag-bars-list">${barsHtml}</div>

          <div class="diag-advice-box">
            <div>🌟 <strong>いまの強み：</strong>${strongSubj ? escapeHtml(strongSubj.name) : ''}（${scores[ranked[ranked.length - 1]] || 0}%）</div>
            <div>⚠️ <strong>優先して底上げ：</strong>${weakSubj ? escapeHtml(weakSubj.name) : ''}（${scores[ranked[0]] || 0}%）</div>
            ${wrongUnitsHtml}
            <p style="margin:8px 0 0; font-size:0.88rem;">
              基礎を平均的に取るために、苦手な教科を多めに（3問ずつ）・得意な教科を少なめに（1問ずつ）混ぜた<strong>「基礎バランス特訓10問」</strong>を用意したよ！
            </p>
          </div>

          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
            <button id="startBalancedBtn" class="btn btn-primary">⚡ 苦手中心・基礎バランス特訓(10問)を始める</button>
            <button id="retakeDiagBtn" class="btn btn-ghost">🔁 実力テストをやり直す</button>
          </div>
        </div>
      </div>
    `;

    root.querySelector('#retakeDiagBtn').addEventListener('click', () => startTest());
    root.querySelector('#startBalancedBtn').addEventListener('click', () => {
      const items = buildBalancedTrainingItems(activeResult);
      if (activeHandlers && typeof activeHandlers.onStartBalanced === 'function') {
        activeHandlers.onStartBalanced(items);
      }
    });
  }

  return { render, startTest };
})();
