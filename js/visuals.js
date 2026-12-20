// =========================================================
// 図解・グラフ・イラスト・表 ビジュアルレンダラー (js/visuals.js)
// ワーキングメモリーが少ない生徒が「1秒でイメージできる」SVG・表を提供
// =========================================================

window.VisualsModule = (function () {
  const DIAGRAMS = {
    // --- 数学 ---
    'math-01': `
      <div class="svg-caption">🎨 図解：プラス・マイナスを「数直線」でイメージしよう</div>
      <svg viewBox="0 0 460 110" class="diagram-svg" role="img" aria-label="数直線の図解">
        <line x1="20" y1="68" x2="440" y2="68" stroke="#334155" stroke-width="3" />
        <polygon points="440,68 430,62 430,74" fill="#334155" />
        <polygon points="20,68 30,62 30,74" fill="#334155" />
        <line x1="230" y1="56" x2="230" y2="80" stroke="#2563EB" stroke-width="3" />
        <text x="230" y="98" text-anchor="middle" font-size="14" font-weight="bold" fill="#2563EB">0</text>
        <text x="110" y="98" text-anchor="middle" font-size="13" fill="#DC2626" font-weight="bold">← マイナス（ひく・左へ）</text>
        <text x="350" y="98" text-anchor="middle" font-size="13" fill="#059669" font-weight="bold">プラス（たす・右へ）→</text>
        <path d="M 150 56 Q 230 14 310 56" fill="none" stroke="#059669" stroke-width="3" stroke-dasharray="5,3" />
        <polygon points="310,56 300,48 304,60" fill="#059669" />
        <rect x="172" y="8" width="116" height="24" rx="8" fill="#D1FAE5" stroke="#059669" />
        <text x="230" y="25" text-anchor="middle" font-size="12" font-weight="bold" fill="#065F46">−3 ＋ 7 ＝ ＋4</text>
      </svg>`,

    'math-02': `
      <div class="svg-caption">🎨 図解：文字式の「仲間わけ（同類項）」ボックス</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>式</th><th>x の仲間 🟦</th><th>数字だけ 🟨</th><th>合体した答え</th></tr></thead>
          <tbody>
            <tr><td>3x + 2 + 5x − 1</td><td>3x + 5x = <strong>8x</strong></td><td>+2 − 1 = <strong>+1</strong></td><td><strong>8x + 1</strong></td></tr>
            <tr><td>a × 4</td><td colspan="2">× を消して数字を前に！</td><td><strong>4a</strong></td></tr>
          </tbody>
        </table>
      </div>`,

    'math-03': `
      <div class="svg-caption">🎨 図解：一次方程式の「移項（橋をわたると符号チェンジ！）」</div>
      <svg viewBox="0 0 460 120" class="diagram-svg" role="img" aria-label="移項の図解">
        <rect x="20" y="42" width="165" height="48" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2" />
        <rect x="275" y="42" width="165" height="48" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2" />
        <text x="230" y="74" text-anchor="middle" font-size="26" font-weight="900" fill="#1E293B">＝</text>
        <text x="102" y="72" text-anchor="middle" font-size="18" font-weight="bold" fill="#1E40AF">x   ＋3</text>
        <text x="357" y="72" text-anchor="middle" font-size="18" font-weight="bold" fill="#065F46">10   −3</text>
        <path d="M 135 42 Q 230 -4 385 42" fill="none" stroke="#EA580C" stroke-width="3" />
        <polygon points="385,42 374,33 378,46" fill="#EA580C" />
        <rect x="165" y="6" width="130" height="24" rx="8" fill="#FFEDD5" stroke="#EA580C" />
        <text x="230" y="23" text-anchor="middle" font-size="12" font-weight="bold" fill="#9A3412">橋をわたると ＋→−！</text>
        <text x="230" y="112" text-anchor="middle" font-size="13" font-weight="bold" fill="#334155">結果：x ＝ 10 − 3 ＝ 7</text>
      </svg>`,

    'math-04': `
      <div class="svg-caption">🎨 表でスッキリ：連立方程式「加減法」の消しかた</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>ステップ</th><th>式①と式②</th><th>やること</th></tr></thead>
          <tbody>
            <tr><td>① ならべる</td><td>x + y = 7<br>x − y = 3</td><td>y の符号が ＋ と − でちがう！</td></tr>
            <tr><td>② たし算</td><td>2x = 10</td><td>y が消えた！ → <strong>x = 5</strong></td></tr>
            <tr><td>③ 代入</td><td>5 + y = 7</td><td>カンタンな式に入れる → <strong>y = 2</strong></td></tr>
          </tbody>
        </table>
      </div>`,

    'math-05': `
      <div class="svg-caption">🎨 グラフ図解：一次関数 y = ax + b の「傾き a」と「切片 b」</div>
      <svg viewBox="0 0 460 150" class="diagram-svg" role="img" aria-label="一次関数グラフ">
        <line x1="60" y1="120" x2="260" y2="120" stroke="#64748B" stroke-width="2" />
        <line x1="120" y1="15" x2="120" y2="140" stroke="#64748B" stroke-width="2" />
        <text x="266" y="124" font-size="13" font-weight="bold" fill="#475569">x</text>
        <text x="115" y="14" font-size="13" font-weight="bold" fill="#475569">y</text>
        <line x1="80" y1="120" x2="230" y2="20" stroke="#2563EB" stroke-width="3.5" />
        <circle cx="120" cy="93" r="6" fill="#EF4444" />
        <text x="28" y="96" font-size="12" font-weight="bold" fill="#DC2626">切片 b (y軸とぶつかる)</text>
        <path d="M 120 93 L 165 93 L 165 63" fill="none" stroke="#059669" stroke-width="2.5" stroke-dasharray="4,2" />
        <text x="142" y="108" font-size="11" font-weight="bold" fill="#059669">右に1</text>
        <text x="172" y="82" font-size="11" font-weight="bold" fill="#059669">上にa(傾き)</text>
        <rect x="285" y="28" width="160" height="86" rx="10" fill="#EFF6FF" stroke="#93C5FD" />
        <text x="365" y="54" text-anchor="middle" font-size="15" font-weight="bold" fill="#1E3A8A">y ＝ ax ＋ b</text>
        <text x="365" y="78" text-anchor="middle" font-size="12" fill="#059669" font-weight="bold">a ＝ 右に1で上がる量</text>
        <text x="365" y="100" text-anchor="middle" font-size="12" fill="#DC2626" font-weight="bold">b ＝ スタートの高さ</text>
      </svg>`,

    'math-06': `
      <div class="svg-caption">🎨 図解：平行線の「錯角（Zの角）」と「同位角（Fの角）」</div>
      <svg viewBox="0 0 460 130" class="diagram-svg" role="img" aria-label="錯角と同位角の図">
        <line x1="30" y1="35" x2="230" y2="35" stroke="#1E293B" stroke-width="3" />
        <line x1="30" y1="95" x2="230" y2="95" stroke="#1E293B" stroke-width="3" />
        <line x1="175" y1="12" x2="85" y2="118" stroke="#2563EB" stroke-width="3" />
        <circle cx="145" cy="48" r="10" fill="#FEF08A" stroke="#CA8A04" stroke-width="2" />
        <text x="145" y="52" text-anchor="middle" font-size="11" font-weight="bold">a</text>
        <circle cx="115" cy="82" r="10" fill="#FEF08A" stroke="#CA8A04" stroke-width="2" />
        <text x="115" y="86" text-anchor="middle" font-size="11" font-weight="bold">a</text>
        <rect x="255" y="20" width="185" height="90" rx="10" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="347" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">平行なら角度が同じ！</text>
        <text x="347" y="70" text-anchor="middle" font-size="12" fill="#334155">・Zの字 ＝ 錯角（さっかく）</text>
        <text x="347" y="92" text-anchor="middle" font-size="12" fill="#334155">・確率 ＝ あてはまる ÷ ぜんぶ</text>
      </svg>`,

    // --- 英語 ---
    'eng-01': `
      <div class="svg-caption">🎨 ブロック図解：英語は「主語 → 動詞」のパズル！</div>
      <svg viewBox="0 0 460 115" class="diagram-svg" role="img" aria-label="英語語順ブロック">
        <rect x="18" y="18" width="110" height="40" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="73" y="43" text-anchor="middle" font-size="14" font-weight="bold" fill="#1E40AF">だれが (I)</text>
        <rect x="140" y="18" width="130" height="40" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="2" />
        <text x="205" y="43" text-anchor="middle" font-size="14" font-weight="bold" fill="#9D174D">＝ (am) / 動き (play)</text>
        <rect x="282" y="18" width="155" height="40" rx="10" fill="#D1FAE5" stroke="#059669" stroke-width="2" />
        <text x="359" y="43" text-anchor="middle" font-size="14" font-weight="bold" fill="#065F46">なにを (a student / soccer)</text>
        <text x="230" y="88" text-anchor="middle" font-size="13" font-weight="bold" fill="#DC2626">⚠ be動詞(am/is/are) と 一般動詞(play等) は1つの文に両方入れない！</text>
      </svg>`,

    'eng-02': `
      <div class="svg-caption">🎨 比較表：疑問文（？）と否定文（not）のつくり方</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>タイプ</th><th>疑問文（？）</th><th>否定文（〜ではない）</th></tr></thead>
          <tbody>
            <tr><td><strong>be動詞</strong> (am/is/are)</td><td>be動詞を先頭へ<br><strong>Are</strong> you happy?</td><td>後ろに not<br>You are <strong>not</strong> happy.</td></tr>
            <tr><td><strong>一般動詞</strong> (play等)</td><td>頭に Do / Does<br><strong>Do</strong> you play?</td><td>前に don't / doesn't<br>You <strong>don't</strong> play.</td></tr>
          </tbody>
        </table>
      </div>`,

    'eng-03': `
      <div class="svg-caption">🎨 時間軸イラスト：過去・現在・未来のサイン</div>
      <svg viewBox="0 0 460 115" class="diagram-svg" role="img" aria-label="時制タイムライン">
        <line x1="30" y1="60" x2="430" y2="60" stroke="#475569" stroke-width="3" />
        <polygon points="430,60 418,53 418,67" fill="#475569" />
        <circle cx="95" cy="60" r="10" fill="#8B5CF6" />
        <text x="95" y="34" text-anchor="middle" font-size="13" font-weight="bold" fill="#5B21B6">過去 (yesterday)</text>
        <text x="95" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">played / went / did</text>
        <circle cx="230" cy="60" r="10" fill="#2563EB" />
        <text x="230" y="34" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">現在 (every day)</text>
        <text x="230" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">play / go</text>
        <circle cx="365" cy="60" r="10" fill="#059669" />
        <text x="365" y="34" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">未来 (tomorrow)</text>
        <text x="365" y="92" text-anchor="middle" font-size="12" font-weight="bold" fill="#334155">will + 原形</text>
      </svg>`,

    'eng-04': `
      <div class="svg-caption">🎨 5W1H 疑問詞スピード早見表</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>疑問詞</th><th>意味</th><th>答えのヒント</th></tr></thead>
          <tbody>
            <tr><td><strong>What</strong></td><td>何</td><td>モノ・名前</td></tr>
            <tr><td><strong>Where</strong></td><td>どこ</td><td>場所（in / at / to）</td></tr>
            <tr><td><strong>When</strong></td><td>いつ</td><td>時間・曜日・月</td></tr>
            <tr><td><strong>Who / How</strong></td><td>だれ / どうやって</td><td>人の名前 / 方法・数</td></tr>
          </tbody>
        </table>
      </div>`,

    'eng-05': `
      <div class="svg-caption">🎨 図解：to＋動詞（不定詞）の3つの変身</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>形</th><th>意味</th><th>例文</th></tr></thead>
          <tbody>
            <tr><td>want <strong>to + 動詞</strong></td><td>〜すること</td><td>I want <strong>to visit</strong> Sado.</td></tr>
            <tr><td>go ... <strong>to + 動詞</strong></td><td>〜するために</td><td>I went there <strong>to play</strong>.</td></tr>
            <tr><td><strong>動詞-ing</strong> / <strong>can</strong></td><td>〜すること / できる</td><td><strong>Swimming</strong> is fun. / I <strong>can</strong> swim.</td></tr>
          </tbody>
        </table>
      </div>`,

    'eng-06': `
      <div class="svg-caption">🎨 図解：英語長文「宝探し」3ステップ</div>
      <svg viewBox="0 0 460 100" class="diagram-svg" role="img" aria-label="長文宝探し手順">
        <rect x="12" y="20" width="132" height="58" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
        <text x="78" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">① 質問を先に見る</text>
        <text x="78" y="65" text-anchor="middle" font-size="11" fill="#78350F">What/Whereに○</text>
        <text x="157" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="#64748B">→</text>
        <rect x="170" y="20" width="132" height="58" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="236" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">② 同じ単語を探す</text>
        <text x="236" y="65" text-anchor="middle" font-size="11" fill="#1E3A8A">本文をスキャン！</text>
        <text x="315" y="54" text-anchor="middle" font-size="18" font-weight="bold" fill="#64748B">→</text>
        <rect x="328" y="20" width="120" height="58" rx="12" fill="#D1FAE5" stroke="#059669" stroke-width="2" />
        <text x="388" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">③ 前後1文を読む</text>
        <text x="388" y="65" text-anchor="middle" font-size="11" fill="#064E3B">そこに答えがある！</text>
      </svg>`,

    // --- 国語 ---
    'jpn-01': `
      <div class="svg-caption">🎨 信号機マップ：接続語は文章のカーナビ！</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>マーク</th><th>接続語</th><th>うしろに来るもの</th></tr></thead>
          <tbody>
            <tr><td>➡️ そのまま</td><td><strong>だから・したがって</strong></td><td>結果・まとめ</td></tr>
            <tr><td>↩️ Uターン</td><td><strong>しかし・だが・ところが</strong></td><td><strong>★筆者が本当に言いたいこと！</strong></td></tr>
            <tr><td>🟰 イコール</td><td><strong>つまり・すなわち</strong></td><td>わかりやすい言いかえ</td></tr>
          </tbody>
        </table>
      </div>`,

    'jpn-02': `
      <div class="svg-caption">🎨 図解：指示語（これ・それ）は「すぐ前」をさす矢印！</div>
      <svg viewBox="0 0 460 100" class="diagram-svg" role="img" aria-label="指示語の矢印図解">
        <rect x="20" y="34" width="195" height="44" rx="10" fill="#D1FAE5" stroke="#059669" stroke-width="2" />
        <text x="117" y="61" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">【答え】すぐ前の1〜2文</text>
        <rect x="260" y="34" width="175" height="44" rx="10" fill="#FCE7F3" stroke="#DB2777" stroke-width="2" />
        <text x="347" y="61" text-anchor="middle" font-size="13" font-weight="bold" fill="#9D174D">「これ」「そのこと」</text>
        <path d="M 300 34 Q 210 2 140 34" fill="none" stroke="#DB2777" stroke-width="3" />
        <polygon points="140,34 152,26 148,38" fill="#DB2777" />
        <text x="225" y="16" text-anchor="middle" font-size="12" font-weight="bold" fill="#9D174D">当てはめて意味が通れば正解！</text>
      </svg>`,

    'jpn-03': `
      <div class="svg-caption">🎨 地図イラスト：説明文の「お宝」は最初と最後！</div>
      <svg viewBox="0 0 460 110" class="diagram-svg" role="img" aria-label="説明文の構造">
        <rect x="20" y="18" width="120" height="72" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="80" y="46" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">はじめ（問い）</text>
        <text x="80" y="68" text-anchor="middle" font-size="11" fill="#1E3A8A">〜だろうか？</text>
        <rect x="160" y="28" width="140" height="52" rx="10" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2" />
        <text x="230" y="58" text-anchor="middle" font-size="12" fill="#475569">なか（具体例・データ）</text>
        <rect x="320" y="18" width="120" height="72" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5" />
        <text x="380" y="46" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">★おわり（結論）</text>
        <text x="380" y="68" text-anchor="middle" font-size="11" fill="#78350F">〜なのだ / 重要だ</text>
      </svg>`,

    'jpn-04': `
      <div class="svg-caption">🎨 気持ちレーダー：物語文の心は3つのサインから読む</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>サイン</th><th>本文の例</th><th>心の気持ち</th></tr></thead>
          <tbody>
            <tr><td>🏃 行動・しぐさ</td><td>うつむいた / 手をにぎりしめた</td><td>悲しい・くやしい・緊張</td></tr>
            <tr><td>💬 セリフ</td><td>「……そうか」</td><td>驚き・あきらめ</td></tr>
            <tr><td>🌤️ 情景（天気）</td><td>夕日がまぶしい / 雨がやんだ</td><td>晴れやか・希望</td></tr>
          </tbody>
        </table>
      </div>`,

    'jpn-05': `
      <div class="svg-caption">🎨 古文変換ルール：これだけ覚えれば読める！</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>古文の書き方</th><th>現代の読み方</th><th>例</th></tr></thead>
          <tbody>
            <tr><td>語中・語尾の <strong>はひふへほ</strong></td><td><strong>わいうえお</strong></td><td>思<strong>ふ</strong> → おも<strong>う</strong></td></tr>
            <tr><td><strong>ゐ / ゑ / を</strong></td><td><strong>い / え / お</strong></td><td>をかし → おかし</td></tr>
            <tr><td>主語がないとき</td><td>「だれが？」を補う</td><td>「〜。」の前後の人を確認</td></tr>
          </tbody>
        </table>
      </div>`,

    // --- 理科 ---
    'sci-01': `
      <div class="svg-caption">🎨 イラスト図解：光合成（昼）と呼吸（1日中）</div>
      <svg viewBox="0 0 460 120" class="diagram-svg" role="img" aria-label="光合成の図解">
        <rect x="18" y="20" width="145" height="78" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2" />
        <text x="90" y="45" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">☀️ 光 ＋ 水</text>
        <text x="90" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">＋ 二酸化炭素</text>
        <text x="185" y="65" text-anchor="middle" font-size="20" font-weight="bold" fill="#059669">➔</text>
        <ellipse cx="245" cy="58" rx="44" ry="26" fill="#A7F3D0" stroke="#059669" stroke-width="2.5" />
        <text x="245" y="63" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">葉緑体</text>
        <text x="310" y="65" text-anchor="middle" font-size="20" font-weight="bold" fill="#059669">➔</text>
        <rect x="330" y="20" width="115" height="78" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="387" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">デンプン</text>
        <text x="387" y="72" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">＋ 酸素(O₂)</text>
      </svg>`,

    'sci-02': `
      <div class="svg-caption">🎨 実験まとめ表：入試にでる3大気体＆酸性・アルカリ性</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>気体</th><th>見分け方</th><th>集め方</th></tr></thead>
          <tbody>
            <tr><td><strong>酸素</strong></td><td>線香が激しく燃える</td><td>水上置換法</td></tr>
            <tr><td><strong>二酸化炭素</strong></td><td>石灰水が白くにごる</td><td>水上 / 下方置換</td></tr>
            <tr><td><strong>アンモニア</strong></td><td>におい・赤リトマス紙が<strong>青</strong></td><td>上方置換（水に溶けやすい）</td></tr>
          </tbody>
        </table>
      </div>`,

    'sci-03': `
      <div class="svg-caption">🎨 テント図解：オームの法則（Vがテントのてっぺん！）</div>
      <svg viewBox="0 0 460 135" class="diagram-svg" role="img" aria-label="オームの法則テント図">
        <polygon points="120,16 35,120 205,120" fill="#EFF6FF" stroke="#2563EB" stroke-width="3" />
        <line x1="72" y1="74" x2="168" y2="74" stroke="#2563EB" stroke-width="2.5" />
        <line x1="120" y1="74" x2="120" y2="120" stroke="#2563EB" stroke-width="2.5" />
        <text x="120" y="60" text-anchor="middle" font-size="22" font-weight="900" fill="#DC2626">V (電圧)</text>
        <text x="92" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="#1E40AF">I</text>
        <text x="148" y="106" text-anchor="middle" font-size="18" font-weight="900" fill="#059669">R</text>
        <rect x="235" y="18" width="205" height="98" rx="12" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="337" y="44" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">求めたい文字を指でかくす！</text>
        <text x="337" y="68" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E293B">・V ＝ I × R</text>
        <text x="337" y="90" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E293B">・I ＝ V ÷ R ／ R ＝ V ÷ I</text>
      </svg>`,

    'sci-04': `
      <div class="svg-caption">🎨 波形グラフ：地震のP波（先・小）とS波（後・大）</div>
      <svg viewBox="0 0 460 115" class="diagram-svg" role="img" aria-label="地震波グラフ">
        <line x1="20" y1="60" x2="440" y2="60" stroke="#94A3B8" stroke-width="1.5" />
        <polyline points="20,60 70,60 80,52 90,68 100,53 110,67 120,54 130,66 140,55 150,60 175,60 185,20 198,100 212,18 226,102 240,26 254,94 268,38 282,82 300,55 330,62 430,60" fill="none" stroke="#2563EB" stroke-width="2.5" />
        <text x="115" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">P波（初期微動）</text>
        <text x="225" y="14" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">S波（主要動・大きい！）</text>
        <line x1="75" y1="92" x2="175" y2="92" stroke="#D97706" stroke-width="2.5" />
        <text x="125" y="108" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400E">初期微動継続時間（遠いほど長い）</text>
      </svg>`,

    'sci-05': `
      <div class="svg-caption">🎨 遺伝の表（Aa × Aa）：顕性：潜性 ＝ 3：1</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>かけあわせ</th><th>A (丸)</th><th>a (しわ)</th></tr></thead>
          <tbody>
            <tr><td><strong>A (丸)</strong></td><td><strong>AA</strong>（丸）</td><td><strong>Aa</strong>（丸）</td></tr>
            <tr><td><strong>a (しわ)</strong></td><td><strong>Aa</strong>（丸）</td><td><strong>aa</strong>（しわ）</td></tr>
          </tbody>
        </table>
      </div>`,

    // --- 社会 ---
    'soc-01': `
      <div class="svg-caption">🎨 地域データ表：日本海側（新潟）と太平洋側の気候のちがい</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>気候</th><th>雨・雪が多い季節</th><th>特徴</th></tr></thead>
          <tbody>
            <tr><td><strong>日本海側（新潟など）</strong></td><td><strong>冬</strong>（北西の季節風）</td><td>冬に大雪、信濃川など豊かな水と稲作</td></tr>
            <tr><td><strong>太平洋側</strong></td><td><strong>夏</strong>（南東の季節風）</td><td>夏に雨が多く、冬は晴れが多い</td></tr>
            <tr><td><strong>時差の公式</strong></td><td colspan="2"><strong>経度の差 ÷ 15度 ＝ 時差（時間）</strong></td></tr>
          </tbody>
        </table>
      </div>`,

    'soc-02': `
      <div class="svg-caption">🎨 年表図解：縄文〜江戸「時代のながれ」1本道</div>
      <svg viewBox="0 0 460 100" class="diagram-svg" role="img" aria-label="日本史年表前半">
        <line x1="20" y1="50" x2="440" y2="50" stroke="#D97706" stroke-width="4" />
        <polygon points="440,50 428,43 428,57" fill="#D97706" />
        <g font-size="11" font-weight="bold" text-anchor="middle">
          <circle cx="48" cy="50" r="6" fill="#F59E0B" /><text x="48" y="34">縄文・弥生</text><text x="48" y="74" fill="#64748B">稲作</text>
          <circle cx="132" cy="50" r="6" fill="#F59E0B" /><text x="132" y="34">飛鳥・奈良</text><text x="132" y="74" fill="#64748B">大仏</text>
          <circle cx="216" cy="50" r="6" fill="#F59E0B" /><text x="216" y="34">平安</text><text x="216" y="74" fill="#64748B">国風文化</text>
          <circle cx="300" cy="50" r="6" fill="#F59E0B" /><text x="300" y="34">鎌倉・室町</text><text x="300" y="74" fill="#64748B">武士の世</text>
          <circle cx="388" cy="50" r="6" fill="#EA580C" /><text x="388" y="34">安土・江戸</text><text x="388" y="74" fill="#64748B">鎖国・260年</text>
        </g>
      </svg>`,

    'soc-03': `
      <div class="svg-caption">🎨 年表図解：明治〜現代の重要ターニングポイント</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>時代</th><th>キーワード</th><th>テストのねらい目</th></tr></thead>
          <tbody>
            <tr><td><strong>明治</strong></td><td>明治維新・富国強兵・新潟開港</td><td>廃藩置県・大日本帝国憲法</td></tr>
            <tr><td><strong>大正・昭和前半</strong></td><td>大正デモクラシー・世界恐慌</td><td>普通選挙法・第二次世界大戦</td></tr>
            <tr><td><strong>戦後〜現代</strong></td><td>日本国憲法・高度経済成長</td><td>1946年公布・東京五輪(1964)</td></tr>
          </tbody>
        </table>
      </div>`,

    'soc-04': `
      <div class="svg-caption">🎨 図解：日本国憲法の「三大原則」</div>
      <svg viewBox="0 0 460 105" class="diagram-svg" role="img" aria-label="憲法三大原則">
        <rect x="14" y="20" width="136" height="66" rx="12" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="82" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">① 国民主権</text>
        <text x="82" y="70" text-anchor="middle" font-size="11" fill="#1E3A8A">国の主役は国民</text>
        <rect x="162" y="20" width="136" height="66" rx="12" fill="#D1FAE5" stroke="#059669" stroke-width="2" />
        <text x="230" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">② 基本的人権</text>
        <text x="230" y="70" text-anchor="middle" font-size="11" fill="#064E3B">だれもが平等・自由</text>
        <rect x="310" y="20" width="136" height="66" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
        <text x="378" y="48" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">③ 平和主義</text>
        <text x="378" y="70" text-anchor="middle" font-size="11" fill="#78350F">戦争をしない(9条)</text>
      </svg>`,

    'soc-05': `
      <div class="svg-caption">🎨 三角形図解：三権分立（権力のバランス）</div>
      <svg viewBox="0 0 460 140" class="diagram-svg" role="img" aria-label="三権分立図解">
        <rect x="155" y="10" width="150" height="44" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2" />
        <text x="230" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">国会（立法権）</text>
        <text x="230" y="46" text-anchor="middle" font-size="11" fill="#1E3A8A">法律をつくる</text>
        <rect x="24" y="86" width="160" height="44" rx="10" fill="#D1FAE5" stroke="#059669" stroke-width="2" />
        <text x="104" y="106" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">内閣（行政権）</text>
        <text x="104" y="122" text-anchor="middle" font-size="11" fill="#064E3B">政治・予算をおこなう</text>
        <rect x="276" y="86" width="160" height="44" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2" />
        <text x="356" y="106" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">裁判所（司法権）</text>
        <text x="356" y="122" text-anchor="middle" font-size="11" fill="#78350F">ルール違反をさばく</text>
        <line x1="175" y1="54" x2="120" y2="86" stroke="#64748B" stroke-width="2" stroke-dasharray="4,2" />
        <line x1="285" y1="54" x2="340" y2="86" stroke="#64748B" stroke-width="2" stroke-dasharray="4,2" />
        <line x1="184" y1="108" x2="276" y2="108" stroke="#64748B" stroke-width="2" stroke-dasharray="4,2" />
      </svg>`,

    'jpn-06': `
      <div class="svg-caption">🎨 色分け早見表：3つの「敬語（けいご）」はだれを上げるかで決まる！</div>
      <div class="visual-table-wrap">
        <table class="visual-table">
          <thead><tr><th>敬語のタイプ</th><th>だれを上げる？</th><th>よく出る言葉</th></tr></thead>
          <tbody>
            <tr><td>👑 <strong>尊敬語</strong>（そんけいご）</td><td><strong>相手（先生・お客さん）</strong>の行動</td><td>いらっしゃる・おっしゃる・ご覧になる</td></tr>
            <tr><td>🙇 <strong>謙譲語</strong>（けんじょうご）</td><td><strong>自分</strong>を下げて相手を立てる</td><td>まいる・申す・うかがう・拝見する</td></tr>
            <tr><td>✨ <strong>丁寧語</strong>（ていねいご）</td><td>聞き手へのていねいな話し方</td><td>〜です・〜ます・〜ございます</td></tr>
          </tbody>
        </table>
      </div>`,

    'sci-06': `
      <div class="svg-caption">🎨 テント図解：密度（みつど）と圧力（あつりょく）のカンタン公式！</div>
      <svg viewBox="0 0 460 135" class="diagram-svg" role="img" aria-label="密度のテント図解">
        <polygon points="115,16 30,120 200,120" fill="#ECFDF5" stroke="#059669" stroke-width="3" />
        <line x1="68" y1="74" x2="162" y2="74" stroke="#059669" stroke-width="2.5" />
        <line x1="115" y1="74" x2="115" y2="120" stroke="#059669" stroke-width="2.5" />
        <text x="115" y="60" text-anchor="middle" font-size="16" font-weight="900" fill="#DC2626">質量 (g)</text>
        <text x="86" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#065F46">密度</text>
        <text x="144" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#2563EB">体積</text>
        <rect x="225" y="16" width="220" height="104" rx="12" fill="#FFFBEB" stroke="#F59E0B" />
        <text x="335" y="42" text-anchor="middle" font-size="13" font-weight="bold" fill="#92400E">1cm³あたりの重さ＝密度</text>
        <text x="335" y="66" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E293B">・密度 ＝ 質量(g) ÷ 体積(cm³)</text>
        <text x="335" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E293B">・濃度(%) ＝ 溶質 ÷ 溶液 × 100</text>
        <text x="335" y="108" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">・圧力(Pa) ＝ 力(N) ÷ 面積(m²)</text>
      </svg>`,

    'soc-06': `
      <div class="svg-caption">🎨 カラーグラフ図解：世界の気候帯と日本の食料・資源のポイント</div>
      <svg viewBox="0 0 460 130" class="diagram-svg" role="img" aria-label="気候帯と自給率グラフ">
        <rect x="14" y="16" width="210" height="98" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2" />
        <text x="119" y="38" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400E">赤道からの距離で気候が変わる！</text>
        <rect x="28" y="48" width="182" height="16" rx="4" fill="#FCA5A5" />
        <text x="119" y="60" text-anchor="middle" font-size="11" font-weight="bold" fill="#7F1D1D">熱帯（赤道ちかく・1年中あつい）</text>
        <rect x="28" y="68" width="182" height="16" rx="4" fill="#93C5FD" />
        <text x="119" y="80" text-anchor="middle" font-size="11" font-weight="bold" fill="#1E3A8A">温帯（日本・四季がある）</text>
        <rect x="28" y="88" width="182" height="16" rx="4" fill="#CBD5E1" />
        <text x="119" y="100" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">寒帯（北極南極・1年中さむい）</text>

        <rect x="236" y="16" width="210" height="98" rx="10" fill="#EFF6FF" stroke="#2563EB" stroke-width="2" />
        <text x="341" y="38" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E40AF">日本の食料自給率（カロリー）</text>
        <rect x="252" y="54" width="178" height="20" rx="6" fill="#E2E8F0" />
        <rect x="252" y="54" width="68" height="20" rx="6" fill="#10B981" />
        <text x="341" y="68" text-anchor="middle" font-size="11" font-weight="bold" fill="#0F172A">日本 約38%（米はほぼ100%）</text>
        <text x="341" y="98" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">石油・石炭などはほとんど輸入！</text>
      </svg>`
  };

  function getDiagramHtml(unitId) {
    return DIAGRAMS[unitId] || '';
  }

  return { getDiagramHtml };
})();
