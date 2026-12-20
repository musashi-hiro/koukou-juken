// =========================================================
// かみくだきAI家庭教師「みらい先生」エンジン (js/tutor.js)
// ・新潟県（下越地域）公立高校入試の基礎対策に特化
// ・公式と過程、解き方テクニック、メンタル・生活習慣に対応
// ・任意で Gemini API キーを設定すればリアルタイムAI回答
// =========================================================

window.TutorEngine = (function () {
  const KNOWLEDGE_BASE = [
    {
      keywords: ['新潟', '下越', '公立', '傾向', '入試'],
      answer:
        '【新潟県（下越地域）公立高校入試・基礎攻略のコツ】\n\n新潟県の公立入試は、どの教科も「大問1〜2の基礎問題」や「資料・グラフの読み取り」の配点がとても大きいよ！\n\n・数学：大問1の計算・小問集合をミスゼロにするだけで大きく得点アップ！\n・英語：全部訳さず、質問のキーワード（5W1H）を本文から探す「宝探しワザ」が効くよ。\n・理科・社会：実験の図やグラフ、日本海側（新潟）の気候・資料の読み取りが超頻出！\n\nむずかしい応用問題は後回しにして、基礎の公式と解き方テクニックを固めよう🎯'
    },
    {
      keywords: ['移項', 'いこう', '方程式'],
      answer:
        '【公式と過程：移項（いこう）のかんたんルール】\n\n「＝（イコール）」を【川にかかる橋】だと思ってみて！\n橋をわたって反対側に引っ越すと、符号がチェンジするよ。\n\n① 文字（x）を左、数字だけを右に集める\n② 橋をわたった項だけ ＋↔− を変える\n③ 最後に x の前の数字でわる！\n\n例：2x ＋ 3 ＝ 11\n→ 2x ＝ 11 − 3\n→ 2x ＝ 8\n→ x ＝ 4\n途中式を1行ずつタテに書くとミスが激減するよ📐'
    },
    {
      keywords: ['be動詞', '一般動詞', 'am', 'is', 'are', '動詞'],
      answer:
        '【見分けテクニック：be動詞 と 一般動詞】\n\nたった1つだけチェック！\n・be動詞（am / is / are）＝「＝（イコール）」の意味！\n　例：I am Ken.（わたし ＝ ケン）\n・一般動詞（play / like / go など）＝「動き（アクション）」！\n　例：I play tennis.（テニスをする）\n\n★テストの裏ワザ：選択肢に am/is/are と一般動詞が混ざっていたら、「動きがあるか？」だけを見れば1秒で選べるよ！'
    },
    {
      keywords: ['オーム', '電流', '電圧', '抵抗', '理科'],
      answer:
        '【公式と過程：オームの法則「Vのテント」】\n\n三角形をかいて、上に「V（電圧）」、下に「I（電流）」と「R（抵抗）」を並べよう！\n\n   [  V  ]\n  [ I | R ]\n\n★解き方テクニック：\n問題文の数字に「V」「A（＝I）」「Ω（＝R）」と書き込んで、求めたい文字を指でかくすだけ！\n・V ＝ I × R\n・I ＝ V ÷ R\n・R ＝ V ÷ I'
    },
    {
      keywords: ['やる気', 'つかれ', '眠い', 'いや', 'しんどい', 'むり', '無理'],
      answer:
        'ここまでがんばろうと思っているだけで、本当にえらいよ！\n\n頭に入らないのは「才能がないから」じゃなくて、脳のメモリーが少しつかれているだけ。\n\n今日はこれだけやってコインをゲットしよう🪙\n① まずは「公式フラッシュカード」を3枚だけめくる\n② できたら「リワード」タブで自分の達成ログを見る\n③ 終わったら今日はゆっくり寝てOK！\n\n小さな1歩を毎日つづける人が、3月に一番伸びるよ🌱'
    },
    {
      keywords: ['ワーキングメモリ', '暗記', '覚え', '忘れる', '頭に入らない', 'コツ', 'テクニック'],
      answer:
        '【ワーキングメモリーが少なくても点数が上がる3つのワザ】\n\n① 頭の中で計算しない（必ず途中式を1行ずつ書く）\n② 「読む」より「めくる・解く」（公式フラッシュカードや自動ふくしゅうを使う）\n③ 10分で強制ストップ＋睡眠8時間（寝る直前の5分復習が最強！）\n\n「できたこと」はリワード画面に自動でたまるから、自分の成長を見て自信をつけよう✨'
    },
    {
      keywords: ['連立', '加減法'],
      answer:
        '【公式と過程：連立方程式（加減法）】\n\n① x か y の前の数字をそろえる\n② 同じ符号なら「ひき算」、ちがう符号なら「たし算」で文字を1つ消す！\n③ 出た答えをカンタンな式に入れて、もう1つを出す\n\n★テクニック：出た x と y を元の式に入れて右辺と一致するか3秒チェックすれば確実に得点できるよ📐'
    },
    {
      keywords: ['指示語', 'これ', 'それ', '国語', '接続語'],
      answer:
        '【国語の解き方テクニック】\n\n①「これ・それ・その」の答えは、9割が【すぐ前の1〜2文】にあるよ！\n②「しかし・だが」の【うしろ】に、筆者が本当に言いたいことが書いてあるよ！\n③ 抜き出し問題は「文字数」と「文末の形（〜こと／〜から）」を先に確認するとミスが防げるよ📖'
    },
    {
      keywords: ['歴史', '時代', '三権分立', '公民', '社会'],
      answer:
        '【社会の解き方テクニック】\n\n・時代順のゴロ：\n「じょう(縄文) や(弥生) こ(古墳) あ(飛鳥) な(奈良) へ(平安) か(鎌倉) む(室町) あ(安土桃山) え(江戸) め(明治) た(大正) しょ(昭和) へ(平成) れ(令和)」\n\n・新潟関連も押さえよう：日本海側気候（冬に雪が多い）、信濃川、開港5港の1つ「新潟港」！\n・三権分立は「国会＝つくる」「内閣＝おこなう」「裁判所＝さばく」の3点セット🌍'
    }
  ];

  function searchCurriculum(query) {
    const q = query.toLowerCase();
    const subjects = Object.values(window.CURRICULUM_DATA || {});
    for (const subj of subjects) {
      for (const unit of subj.units || []) {
        const haystack = `${unit.title} ${unit.subtitle} ${unit.wmTip} ${unit.examTechnique || ''}`.toLowerCase();
        if (q.length >= 2 && (haystack.includes(q) || q.includes(unit.title.slice(0, 3).toLowerCase()))) {
          const formula = Array.isArray(unit.formulaProcess) ? `\n\n📐 公式と過程：\n${unit.formulaProcess.join('\n')}` : '';
          const tech = unit.examTechnique ? `\n\n⚡ 解き方テクニック：\n${unit.examTechnique}` : '';
          return `【${subj.name}：${unit.title}】のポイントだよ！${formula}${tech}\n\nくわしくは「5教科クエスト」で図解を見ながら10分チャレンジしてみよう！`;
        }
      }
    }
    return null;
  }

  async function askGemini(apiKey, userMessage) {
    const systemPrompt =
      'あなたは新潟県下越地域の中学3年生の高校受験をサポートする、とても優しいAI家庭教師「みらい先生」です。' +
      '生徒は全体的に基礎問題が苦手でワーキングメモリーが少ないため、長い説明や難しい専門用語は頭に入りません。' +
      'ルール：(1) 1文を短く、箇条書きと改行を使って3〜6行以内で答える。(2) 必ず「公式・過程（1行ずつ）」と「テストで解くときのテクニック」をわかりやすく入れる。(3) 難しい漢字には読み仮名をつける。(4) 必ず優しく励ます一言を添える。';

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemPrompt}\n\n生徒の質問：${userMessage}` }]
          }
        ]
      })
    });

    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error('Empty response');
    return text.trim();
  }

  async function reply(userMessage, apiKey) {
    const trimmed = (userMessage || '').trim();
    if (!trimmed) return 'なにか気になることを短く書いて送ってね！';

    if (apiKey && apiKey.trim()) {
      try {
        return await askGemini(apiKey.trim(), trimmed);
      } catch (err) {
        console.warn('Gemini API fallback to local tutor:', err);
      }
    }

    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some((kw) => trimmed.includes(kw))) {
        return item.answer;
      }
    }

    const currMatch = searchCurriculum(trimmed);
    if (currMatch) return currMatch;

    return (
      `「${trimmed}」について聞いてくれてありがとう！\n\n` +
      'わからないことを質問できるのは、点数が伸びる人の一番の特徴だよ✨\n' +
      '「新潟入試」「移項」「be動詞」「オームの法則」「指示語」「歴史」「暗記のコツ」のようにキーワードを送ってみてね。\n' +
      '「5教科クエスト」では図解・公式と過程・解き方テクニックも見られるよ！'
    );
  }

  return { reply };
})();
