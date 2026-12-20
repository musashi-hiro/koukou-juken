// =========================================================
// 5教科 まるわかり教科書＆辞典モジュール (js/textbook.js)
// - 国語：漢字辞典＋四字熟語・慣用句・ことわざ辞典（赤シート＆テスト）
// - 英語：基本英単語辞典＋全範囲文法早見表（赤シート＆テスト）
// - 数学・理科：全範囲の定理・公式・実験イラスト図鑑
// - 社会：日本地図・世界気候・歴史年表・公民図解
// =========================================================

window.TextbookModule = (function () {
  // 1. 漢字・語彙辞典データ（基礎30語）
  const KANJI_DICT = [
    { kanji: '努力', yomi: 'どりょく', mean: '目標にむかって力を出しきること', ex: '毎日の努力が実る。', cat: '漢字' },
    { kanji: '感謝', yomi: 'かんしゃ', mean: '「ありがとう」と心から思うこと', ex: '家族に感謝する。', cat: '漢字' },
    { kanji: '経験', yomi: 'けいけん', mean: 'じっさいに見たり聞いたりやったりすること', ex: 'いい経験になった。', cat: '漢字' },
    { kanji: '解決', yomi: 'かいけつ', mean: 'こまった問題がスッキリ片づくこと', ex: 'なぞを解決する。', cat: '漢字' },
    { kanji: '想像', yomi: 'そうぞう', mean: '頭の中で「こんな感じかな」と思いうかべること', ex: '未来を想像する。', cat: '漢字' },
    { kanji: '観察', yomi: 'かんさつ', mean: 'よく見て変化やようすを調べること', ex: '植物を観察する。', cat: '漢字' },
    { kanji: '実験', yomi: 'じっけん', mean: 'ほんとうか試して確かめること', ex: '理科室で実験する。', cat: '漢字' },
    { kanji: '伝統', yomi: 'でんとう', mean: '昔からずっと受けつがれてきたもの', ex: '日本の伝統文化。', cat: '漢字' },
    { kanji: '環境', yomi: 'かんきょう', mean: 'まわりの自然や生活のようす', ex: '地球の環境を守る。', cat: '漢字' },
    { kanji: '影響', yomi: 'えいきょう', mean: 'ほかのものに変化をあたえること', ex: '天気が予定に影響する。', cat: '漢字' },
    { kanji: '貴重', yomi: 'きちょう', mean: 'めったになくて、とても大切なこと', ex: '貴重な時間を過ごす。', cat: '漢字' },
    { kanji: '正確', yomi: 'せいかく', mean: 'まちがいがなくて正しいこと', ex: '正確に計算する。', cat: '漢字' },
    { kanji: '工夫', yomi: 'くふう', mean: 'よりよくなるように考えだすこと', ex: '解き方を工夫する。', cat: '漢字' },
    { kanji: '目標', yomi: 'もくひょう', mean: 'ここまでいくぞ！と決めた目じるし', ex: '目標に向かって進む。', cat: '漢字' },
    { kanji: '協力', yomi: 'きょうりょく', mean: 'みんなで力を合わせること', ex: '友だちと協力する。', cat: '漢字' },
    { kanji: '準備', yomi: 'じゅんび', mean: 'はじめる前にそろえておくこと', ex: 'テストの準備をする。', cat: '漢字' },
    { kanji: '練習', yomi: 'れんしゅう', mean: 'うまくなるためにくり返しやること', ex: '漢字の練習をする。', cat: '漢字' },
    { kanji: '復習', yomi: 'ふくしゅう', mean: '習ったことをもう1回やり直すこと', ex: '家に帰って復習する。', cat: '漢字' },
    { kanji: '意味', yomi: 'いみ', mean: '言葉や行動が表している内容', ex: '言葉の意味を調べる。', cat: '漢字' },
    { kanji: '理由', yomi: 'りゆう', mean: 'そうなった「なぜ？」の答え', ex: '遅れた理由を話す。', cat: '漢字' },
    { kanji: '結果', yomi: 'けっか', mean: 'やったあとにどうなったか', ex: 'テストの結果を見る。', cat: '漢字' },
    { kanji: '原因', yomi: 'げんいん', mean: 'あることが起きたもと・きっかけ', ex: '失敗の原因をさがす。', cat: '漢字' },
    { kanji: '判断', yomi: 'はんだん', mean: 'よいか悪いか、どれにするか決めること', ex: '自分で判断する。', cat: '漢字' },
    { kanji: '理解', yomi: 'りかい', mean: 'なるほど！としっかりわかること', ex: '公式を理解する。', cat: '漢字' },
    { kanji: '説明', yomi: 'せつめい', mean: '相手がわかるように話して教えること', ex: 'ルールを説明する。', cat: '漢字' },
    { kanji: '比較', yomi: 'ひかく', mean: '2つ以上をくらべてちがいを見ること', ex: '去年と比較する。', cat: '漢字' },
    { kanji: '特徴', yomi: 'とくちょう', mean: 'ほかとちがって目立つところ', ex: '新潟の気候の特徴。', cat: '漢字' },
    { kanji: '制度', yomi: 'せいど', mean: '国や社会できめられた仕組み・ルール', ex: '選挙の制度を学ぶ。', cat: '漢字' },
    { kanji: '権利', yomi: 'けんり', mean: '人が堂々と主張したり求めたりできること', ex: '基本的人権という権利。', cat: '漢字' },
    { kanji: '義務', yomi: 'ぎむ', mean: 'かならずやらなければならないこと', ex: '教育を受けさせる義務。', cat: '漢字' }
  ];

  // 2. 四字熟語・慣用句・ことわざ辞典データ（30語）
  const IDIOM_DICT = [
    // 四字熟語
    { kanji: '一期一会', yomi: 'いちごいちえ', mean: '一生に一度だけの大切な出会い', ex: '一期一会の気持ちを大事にする。', cat: '四字熟語' },
    { kanji: '以心伝心', yomi: 'いしんでんしん', mean: '言葉に出さなくても心と心が通じ合うこと', ex: '長年いっしょで以心伝心だ。', cat: '四字熟語' },
    { kanji: '一石二鳥', yomi: 'いっせきにちょう', mean: '1つのことをして2つの利益を得ること', ex: '歩いて通学すれば運動にもなり一石二鳥。', cat: '四字熟語' },
    { kanji: '十人十色', yomi: 'じゅうにんといろ', mean: '人それぞれ好みや考え方がちがうこと', ex: '好きな食べ物は十人十色だ。', cat: '四字熟語' },
    { kanji: '温故知新', yomi: 'おんこちしん', mean: '昔の知恵を学んで新しいアイデアを見つけること', ex: '温故知新の精神で工夫する。', cat: '四字熟語' },
    { kanji: '自画自賛', yomi: 'じがじさん', mean: '自分で自分のしたことをほめること', ex: 'テストの点を自画自賛する。', cat: '四字熟語' },
    { kanji: '弱肉強食', yomi: 'じゃくにくきょうしょく', mean: '強いものが弱いものを食べて生き残る自然のきびしさ', ex: '野生の世界は弱肉強食だ。', cat: '四字熟語' },
    { kanji: '大器晩成', yomi: 'たいきばんせい', mean: 'すぐれた才能の人は時間をかけて大きく成長すること', ex: 'あせらず大器晩成をめざそう。', cat: '四字熟語' },
    { kanji: '四面楚歌', yomi: 'しめんそか', mean: 'まわりが敵ばかりで助けてくれる人がいないこと', ex: 'みんなに反対されて四面楚歌だ。', cat: '四字熟語' },
    { kanji: '起死回生', yomi: 'きしかいせい', mean: 'ピンチの状態から一気に逆転して立て直すこと', ex: '9回裏に起死回生のホームラン！', cat: '四字熟語' },
    // 慣用句
    { kanji: '耳をかたむける', yomi: 'みみをかたむける', mean: '相手の話を真剣にしっかり聞くこと', ex: '先生のアドバイスに耳をかたむける。', cat: '慣用句' },
    { kanji: '手をやく', yomi: 'てをやく', mean: 'あつかいにくくて困り果てること', ex: 'いたずらな子犬に手をやく。', cat: '慣用句' },
    { kanji: '腹をたてる', yomi: 'はらをたてる', mean: '怒ること（カッとなること）', ex: '小さなことで腹をたてない。', cat: '慣用句' },
    { kanji: '首をながくする', yomi: 'くびをながくする', mean: '今か今かと待ちわびること', ex: '夏休みを首をながくして待つ。', cat: '慣用句' },
    { kanji: '目がまわる', yomi: 'めがまわる', mean: 'とても忙しくてたいへんなこと', ex: '目がまわるほどの忙しさだ。', cat: '慣用句' },
    { kanji: '肩をならべる', yomi: 'かたをならべる', mean: '力や成績などが同じくらいになること', ex: '先輩と肩をならべる実力がついた。', cat: '慣用句' },
    { kanji: '口が堅い', yomi: 'くちがかたい', mean: '秘密をぜったいに人にしゃべらないこと', ex: '彼は口が堅いから安心だ。', cat: '慣用句' },
    { kanji: '胸をなでおろす', yomi: 'むねをなでおろす', mean: '心配していたことが解決してホッとすること', ex: '合格を知って胸をなでおろした。', cat: '慣用句' },
    { kanji: '頭がさがる', yomi: 'あたまがさがる', mean: '相手のすごい努力に心から感心すること', ex: '毎日のボランティアに頭がさがる。', cat: '慣用句' },
    { kanji: '足が出る', yomi: 'あしがでる', mean: '予定していたお金（予算）をオーバーすること', ex: '買いすぎて予算から足が出た。', cat: '慣用句' },
    // ことわざ
    { kanji: '石の上にも三年', yomi: 'いしのうえにもさんねん', mean: 'つらくても我慢して続ければ、いつか必ず成功すること', ex: '石の上にも三年、毎日10分続けよう。', cat: 'ことわざ' },
    { kanji: '猿も木から落ちる', yomi: 'さるもきからおちる', mean: 'どんな名人でも、うっかりミスをすることがある', ex: '計算ミスは猿も木から落ちるだ。', cat: 'ことわざ' },
    { kanji: '急がば回れ', yomi: 'いそがばまわれ', mean: '急ぐときこそ、安全で確実な方法をとる方が早い', ex: '見直しをするのは急がば回れだね。', cat: 'ことわざ' },
    { kanji: '塵も積もれば山となる', yomi: 'ちりもつもればやまとなる', mean: '小さな努力も毎日積み上げれば大きな力になる', ex: '1日5問でも塵も積もれば山となる。', cat: 'ことわざ' },
    { kanji: '二兎を追う者は一兎をも得ず', yomi: 'にとをおうものはいっとをもえず', mean: '2つのことを同時に欲ばると両方失敗する', ex: '1つずつ集中しよう、二兎を追う者は一兎をも得ずだ。', cat: 'ことわざ' },
    { kanji: '七転び八起き', yomi: 'ななころびやおき', mean: '何度失敗してもあきらめずに立ち上がること', ex: 'まちがえても七転び八起きで再挑戦！', cat: 'ことわざ' },
    { kanji: '百聞は一見にしかず', yomi: 'ひゃくぶんはいっけんにしかず', mean: '100回聞くより、1回じっさいに自分の目で見る方がよくわかる', ex: '図解で見れば百聞は一見にしかずだね。', cat: 'ことわざ' },
    { kanji: '笑う門には福来る', yomi: 'わらうかどにはふくきたる', mean: 'いつも明るく笑顔でいる人には幸せがやってくる', ex: '笑顔を大事に、笑う門には福来る。', cat: 'ことわざ' },
    { kanji: '豚に真珠', yomi: 'ぶたにしんじゅ', mean: '価値がわからない人にすごいものを与えても無駄になること', ex: '使いこなせない道具は豚に真珠だ。', cat: 'ことわざ' },
    { kanji: '情けは人の為ならず', yomi: 'なさけはひとのためならず', mean: '人に親切にすると、めぐりめぐって自分にも良いことが返ってくる', ex: '友だちに教えるのは情けは人の為ならずだよ。', cat: 'ことわざ' }
  ];

  // 3. 英単語辞典データ（基礎45語）
  const ENGLISH_DICT = [
    { word: 'play', kata: 'プレイ', pos: '動詞', mean: '（スポーツを）する・（楽器を）ひく', ex: 'I play soccer.' },
    { word: 'like', kata: 'ライク', pos: '動詞', mean: '〜が好きだ', ex: 'I like apples.' },
    { word: 'have', kata: 'ハヴ', pos: '動詞', mean: '持っている・食べる（過去形: had）', ex: 'I have a pen.' },
    { word: 'study', kata: 'スタディ', pos: '動詞', mean: '勉強する（過去形: studied）', ex: 'We study math.' },
    { word: 'go', kata: 'ゴー', pos: '動詞', mean: '行く（過去形: went）', ex: 'I go to school.' },
    { word: 'come', kata: 'カム', pos: '動詞', mean: '来る（過去形: came）', ex: 'He came home.' },
    { word: 'see', kata: 'スィー', pos: '動詞', mean: '見る・会う（過去形: saw）', ex: 'I saw Tom yesterday.' },
    { word: 'eat', kata: 'イート', pos: '動詞', mean: '食べる（過去形: ate）', ex: 'Let\'s eat lunch.' },
    { word: 'make', kata: 'メイク', pos: '動詞', mean: '作る（過去形: made）', ex: 'She made a cake.' },
    { word: 'take', kata: 'テイク', pos: '動詞', mean: '取る・（写真を）撮る・（時間が）かかる', ex: 'Take a picture.' },
    { word: 'visit', kata: 'ヴィジット', pos: '動詞', mean: '訪れる・たずねる', ex: 'I want to visit Sado.' },
    { word: 'help', kata: 'ヘルプ', pos: '動詞', mean: '助ける・手伝う', ex: 'Help me, please.' },
    { word: 'speak', kata: 'スピーク', pos: '動詞', mean: '（言語を）話す', ex: 'Do you speak English?' },
    { word: 'read', kata: 'リード', pos: '動詞', mean: '読む', ex: 'I read a book.' },
    { word: 'write', kata: 'ライト', pos: '動詞', mean: '書く（過去形: wrote）', ex: 'Write your name.' },
    { word: 'know', kata: 'ノウ', pos: '動詞', mean: '知っている', ex: 'I know him.' },
    { word: 'want', kata: 'ウォント', pos: '動詞', mean: 'ほしい・〜したい（want to）', ex: 'I want to go.' },
    { word: 'use', kata: 'ユーズ', pos: '動詞', mean: '使う', ex: 'Use this pen.' },
    { word: 'think', kata: 'シンク', pos: '動詞', mean: '思う・考える（過去形: thought）', ex: 'I think so.' },
    { word: 'give', kata: 'ギヴ', pos: '動詞', mean: 'あげる・わたす（過去形: gave）', ex: 'Give me a pen.' },
    { word: 'friend', kata: 'フレンド', pos: '名詞', mean: '友だち', ex: 'He is my friend.' },
    { word: 'school', kata: 'スクール', pos: '名詞', mean: '学校', ex: 'Go to school.' },
    { word: 'student', kata: 'スチューデント', pos: '名詞', mean: '生徒・学生', ex: 'I am a student.' },
    { word: 'teacher', kata: 'ティーチャー', pos: '名詞', mean: '先生', ex: 'She is a teacher.' },
    { word: 'book', kata: 'ブック', pos: '名詞', mean: '本', ex: 'This is my book.' },
    { word: 'time', kata: 'タイム', pos: '名詞', mean: '時間・〜回', ex: 'What time is it?' },
    { word: 'today', kata: 'トゥデイ', pos: '名詞/副詞', mean: '今日', ex: 'Today is sunny.' },
    { word: 'tomorrow', kata: 'トゥモロー', pos: '名詞/副詞', mean: '明日（未来形といっしょ！）', ex: 'See you tomorrow.' },
    { word: 'yesterday', kata: 'イエスタデイ', pos: '名詞/副詞', mean: 'きのう（過去形といっしょ！）', ex: 'I played tennis yesterday.' },
    { word: 'music', kata: 'ミュージック', pos: '名詞', mean: '音楽', ex: 'Listen to music.' },
    { word: 'good', kata: 'グッド', pos: '形容詞', mean: 'よい・じょうずな（比較級: better）', ex: 'Good morning!' },
    { word: 'happy', kata: 'ハッピー', pos: '形容詞', mean: 'うれしい・幸せな', ex: 'I am happy.' },
    { word: 'big', kata: 'ビッグ', pos: '形容詞', mean: '大きい', ex: 'A big dog.' },
    { word: 'small', kata: 'スモール', pos: '形容詞', mean: '小さい', ex: 'A small cat.' },
    { word: 'new', kata: 'ニュー', pos: '形容詞', mean: '新しい', ex: 'A new bike.' },
    { word: 'old', kata: 'オールド', pos: '形容詞', mean: '古い・年をとった', ex: 'How old are you?' },
    { word: 'fast', kata: 'ファスト', pos: '形容詞/副詞', mean: '速い・速く', ex: 'Run fast!' },
    { word: 'important', kata: 'インポータント', pos: '形容詞', mean: '大切な・重要な', ex: 'It is important.' },
    { word: 'what', kata: 'ワット', pos: '疑問詞', mean: '何（モノ・名前を聞く）', ex: 'What is this?' },
    { word: 'where', kata: 'ウェア', pos: '疑問詞', mean: 'どこ（場所を聞く）', ex: 'Where do you live?' },
    { word: 'when', kata: 'ウェン', pos: '疑問詞', mean: 'いつ（時間・日を聞く）', ex: 'When is your birthday?' },
    { word: 'who', kata: 'フー', pos: '疑問詞', mean: 'だれ（人を聞く）', ex: 'Who is that boy?' },
    { word: 'because', kata: 'ビコーズ', pos: '接続詞', mean: 'なぜなら〜だから', ex: 'Because I like math.' },
    { word: 'if', kata: 'イフ', pos: '接続詞', mean: 'もし〜なら', ex: 'If it is sunny tomorrow...' },
    { word: 'always', kata: 'オールウェイズ', pos: '副詞', mean: 'いつも（100%）', ex: 'I always study math.' }
  ];

  let activeSection = 'exam_analysis'; // exam_analysis | kanji | idioms | english | math | science | social
  let searchQuery = '';
  let hideAnswers = false;
  let miniQuiz = null;
  let savedHandlers = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function startDictQuiz(type) {
    const source = type === 'kanji' ? KANJI_DICT : (type === 'idioms' ? IDIOM_DICT : ENGLISH_DICT);
    const shuffled = [...source].sort(() => Math.random() - 0.5).slice(0, 10);
    const questions = shuffled.map((item) => {
      if (type === 'kanji') {
        const wrongPool = KANJI_DICT.filter((x) => x.kanji !== item.kanji).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.yomi);
        const choices = [item.yomi, ...wrongPool].sort(() => Math.random() - 0.5);
        return {
          prompt: `漢字「${item.kanji}」の読み方はどれ？\n（ヒント：${item.mean}）`,
          choices,
          answerIndex: choices.indexOf(item.yomi),
          explain: `「${item.kanji}（${item.yomi}）」＝ ${item.mean}（例：${item.ex}）`
        };
      } else if (type === 'idioms') {
        const wrongPool = IDIOM_DICT.filter((x) => x.kanji !== item.kanji).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.mean);
        const choices = [item.mean, ...wrongPool].sort(() => Math.random() - 0.5);
        return {
          prompt: `${item.cat}「${item.kanji}（${item.yomi}）」の意味はどれ？`,
          choices,
          answerIndex: choices.indexOf(item.mean),
          explain: `「${item.kanji}」＝ ${item.mean}（例：${item.ex}）`
        };
      } else {
        const wrongPool = ENGLISH_DICT.filter((x) => x.word !== item.word).sort(() => Math.random() - 0.5).slice(0, 3).map((x) => x.mean);
        const choices = [item.mean, ...wrongPool].sort(() => Math.random() - 0.5);
        return {
          prompt: `英単語「${item.word}」（${item.kata}）の意味はどれ？`,
          choices,
          answerIndex: choices.indexOf(item.mean),
          explain: `${item.word} ＝「${item.mean}」（例文：${item.ex}）`
        };
      }
    });

    const titles = {
      kanji: '📖 漢字読み方10問チャレンジ',
      idioms: '🏮 四字熟語・慣用句・ことわざ10問チャレンジ',
      english: '🔤 英単語10問チャレンジ'
    };

    miniQuiz = { type, title: titles[type], questions, index: 0, score: 0, answered: false, selected: null };
    render();
  }

  function renderEnglishGrammarTable() {
    return `
      <div class="tb-card" style="border-left: 6px solid #A78BFA; margin-top:16px;">
        <h3>📚 中学3年間の重要文法 まるわかり早見表</h3>
        <div class="visual-table-wrap">
          <table class="visual-table">
            <thead><tr><th>文法の名前</th><th>かたち（公式）</th><th>例文とポイント</th></tr></thead>
            <tbody>
              <tr><td><strong>比較（ひかく）</strong></td><td>〜er than ... ／ the 〜est</td><td>Ken is <strong>taller than</strong> Tom.（より〜）／ the <strong>tallest</strong>（いちばん）</td></tr>
              <tr><td><strong>受け身（受動態）</strong></td><td>be動詞 ＋ 過去分詞 (by〜)</td><td>This book <strong>is read</strong> by many people.（〜される）</td></tr>
              <tr><td><strong>現在完了</strong></td><td>have / has ＋ 過去分詞</td><td>ずっと（since/for）・したことがある（ever）・もう（already）</td></tr>
              <tr><td><strong>関係代名詞（修飾）</strong></td><td>人 ＋ who 〜 ／ モノ ＋ which(that) 〜</td><td>後ろから前の名詞をくわしく説明する！（例：the boy who plays soccer）</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderMathTextbook() {
    return `
      <div class="tb-section-grid">
        <div class="tb-card tb-math">
          <h3>📐 1. 正負の数・文字式・移項（いこう）の基本</h3>
          <svg viewBox="0 0 460 110" class="diagram-svg" role="img" aria-label="数直線と移項">
            <rect x="8" y="8" width="215" height="94" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2" />
            <text x="115" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">正負の符号ルール</text>
            <text x="115" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">−(−5) ＝ ＋5 にへんしん！</text>
            <text x="115" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">(−)が2こで ＋、1こで −</text>
            <text x="115" y="94" text-anchor="middle" font-size="11" fill="#475569">例：(−3)×(−4)＝＋12</text>

            <rect x="237" y="8" width="215" height="94" rx="12" fill="#ECFDF5" stroke="#10B981" stroke-width="2" />
            <text x="344" y="30" text-anchor="middle" font-size="13" font-weight="bold" fill="#065F46">分配法則と移項</text>
            <text x="344" y="54" text-anchor="middle" font-size="12" font-weight="bold" fill="#1E293B">a(b＋c) ＝ ab ＋ ac</text>
            <text x="344" y="76" text-anchor="middle" font-size="12" font-weight="bold" fill="#EA580C">＝の橋をわたると符号チェンジ</text>
            <text x="344" y="94" text-anchor="middle" font-size="11" fill="#475569">例：x − 5 ＝ 9 → x ＝ 9 ＋ 5</text>
          </svg>
        </div>

        <div class="tb-card tb-math">
          <h3>📈 2. 一次関数 y ＝ ax ＋ b のグラフと意味</h3>
          <svg viewBox="0 0 460 140" class="diagram-svg" role="img" aria-label="一次関数グラフ">
            <line x1="40" y1="115" x2="220" y2="115" stroke="#64748B" stroke-width="2" />
            <line x1="100" y1="15" x2="100" y2="130" stroke="#64748B" stroke-width="2" />
            <line x1="55" y1="120" x2="205" y2="20" stroke="#2563EB" stroke-width="3.5" />
            <circle cx="100" cy="90" r="6" fill="#EF4444" />
            <text x="20" y="92" font-size="11" font-weight="bold" fill="#DC2626">切片 b</text>
            <path d="M 100 90 L 145 90 L 145 60" fill="none" stroke="#059669" stroke-width="2.5" stroke-dasharray="4,2" />
            <text x="122" y="106" font-size="11" font-weight="bold" fill="#059669">右に1</text>
            <text x="150" y="78" font-size="11" font-weight="bold" fill="#059669">上にa</text>
            <rect x="240" y="18" width="208" height="106" rx="12" fill="#EFF6FF" stroke="#93C5FD" />
            <text x="344" y="42" text-anchor="middle" font-size="14" font-weight="bold" fill="#1E40AF">y ＝ ax ＋ b</text>
            <text x="344" y="66" text-anchor="middle" font-size="12" font-weight="bold" fill="#059669">a（傾き）＝ 右に1で上がる量</text>
            <text x="344" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#DC2626">b（切片）＝ y軸とぶつかる高さ</text>
            <text x="344" y="110" text-anchor="middle" font-size="11" fill="#475569">※比例は b＝0（原点を通る！）</text>
          </svg>
        </div>

        <div class="tb-card tb-math">
          <h3>🧮 3. 展開・因数分解・平方根・二次方程式（中3基礎）</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>単元</th><th>基本公式</th><th>カンタン覚え方</th></tr></thead>
              <tbody>
                <tr><td><strong>展開（乗法公式）</strong></td><td>(x＋a)(x＋b) ＝ x² ＋ (a＋b)x ＋ ab</td><td>真ん中は「<strong>たし算</strong>」、おしりは「<strong>かけ算</strong>」！</td></tr>
                <tr><td><strong>2乗の公式</strong></td><td>(x＋a)² ＝ x² ＋ 2ax ＋ a² ／ (x＋a)(x−a) ＝ x² − a²</td><td>プラマイのペアは「<strong>2乗 ひく 2乗</strong>」！</td></tr>
                <tr><td><strong>平方根（ルート）</strong></td><td>√a × √a ＝ a ／ √4 ＝ 2, √9 ＝ 3, √16 ＝ 4</td><td>同じルートが2つそろうと「<strong>屋根がとれる</strong>」！</td></tr>
                <tr><td><strong>二次方程式</strong></td><td>(x − 2)(x − 3) ＝ 0 → <strong>x ＝ 2, 3</strong></td><td>かけて0になるから「<strong>符号を逆にする</strong>」だけ！</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="tb-card tb-math">
          <h3>🔺 4. 図形の定理・面積・体積・確率の公式まとめ表</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>図形・定理</th><th>公式・ルール</th><th>小学生でもわかるイメージ</th></tr></thead>
              <tbody>
                <tr><td><strong>三角形の角度</strong></td><td>3つの角の合計 ＝ <strong>180°</strong></td><td>どんな三角形も角をちぎって並べると一直線(180°)！</td></tr>
                <tr><td><strong>平行線の角</strong></td><td><strong>錯角（Z）</strong>・<strong>同位角（F）</strong>は同じ</td><td>平行な線ならZの字・Fの字の角がぴったり同じ！</td></tr>
                <tr><td><strong>円の面積・円周</strong></td><td>面積＝半径×半径×π ／ 円周＝直径×π</td><td>中学では 3.14 を「π（パイ）」と書くだけ！</td></tr>
                <tr><td><strong>柱と錐（すい）の体積</strong></td><td>柱＝底面積×高さ ／ 錐＝底面積×高さ<strong>÷3</strong></td><td>とんがり帽子（錐）は、同じ高さの柱の <strong>1/3</strong>！</td></tr>
                <tr><td><strong>三平方の定理</strong></td><td>a² ＋ b² ＝ c²（直角三角形）</td><td>辺の比「<strong>3：4：5</strong>」は暗記しておくと1秒で解ける！</td></tr>
                <tr><td><strong>確率の基本</strong></td><td>確率 ＝ あてはまる数 ÷ ぜんぶの数</td><td>サイコロ1つなら分母はいつでも <strong>6</strong>！</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderScienceTextbook() {
    return `
      <div class="tb-section-grid">
        <div class="tb-card tb-science">
          <h3>⚡ 1. 理科の計算「テント図解」3点セット</h3>
          <svg viewBox="0 0 460 125" class="diagram-svg" role="img" aria-label="理科の公式テント3つ">
            <polygon points="75,14 15,108 135,108" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5" />
            <line x1="42" y1="64" x2="108" y2="64" stroke="#2563EB" stroke-width="2" />
            <line x1="75" y1="64" x2="75" y2="108" stroke="#2563EB" stroke-width="2" />
            <text x="75" y="52" text-anchor="middle" font-size="14" font-weight="bold" fill="#DC2626">V (電圧)</text>
            <text x="54" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="#1E40AF">I</text>
            <text x="96" y="96" text-anchor="middle" font-size="13" font-weight="bold" fill="#059669">R</text>
            <text x="75" y="122" text-anchor="middle" font-size="11" font-weight="bold" fill="#1E40AF">オームの法則</text>

            <polygon points="230,14 170,108 290,108" fill="#ECFDF5" stroke="#059669" stroke-width="2.5" />
            <line x1="197" y1="64" x2="263" y2="64" stroke="#059669" stroke-width="2" />
            <line x1="230" y1="64" x2="230" y2="108" stroke="#059669" stroke-width="2" />
            <text x="230" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="#DC2626">質量(g)</text>
            <text x="208" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#065F46">密度</text>
            <text x="252" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">体積</text>
            <text x="230" y="122" text-anchor="middle" font-size="11" font-weight="bold" fill="#065F46">密度の公式</text>

            <polygon points="385,14 325,108 445,108" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" />
            <line x1="352" y1="64" x2="418" y2="64" stroke="#D97706" stroke-width="2" />
            <line x1="385" y1="64" x2="385" y2="108" stroke="#D97706" stroke-width="2" />
            <text x="385" y="52" text-anchor="middle" font-size="13" font-weight="bold" fill="#DC2626">力(N)</text>
            <text x="363" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400E">圧力</text>
            <text x="407" y="96" text-anchor="middle" font-size="12" font-weight="bold" fill="#2563EB">面積</text>
            <text x="385" y="122" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400E">圧力(Pa)</text>
          </svg>
        </div>

        <div class="tb-card tb-science">
          <h3>🧪 2. 実験の指示薬＆気体 カラー早見表</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>調べるもの</th><th>薬品・道具</th><th>サイン（色の変化など）</th></tr></thead>
              <tbody>
                <tr><td><strong>デンプン</strong></td><td>ヨウ素液</td><td>茶色 → <strong>青紫色</strong>になる</td></tr>
                <tr><td><strong>酸性・中性・アルカリ</strong></td><td>BTB液（き・み・あ）</td><td>酸性＝<strong>黄</strong> ／ 中性＝<strong>緑</strong> ／ アルカリ＝<strong>青</strong></td></tr>
                <tr><td><strong>酸性・アルカリ性</strong></td><td>リトマス紙</td><td>酸性＝青→<strong>赤</strong> ／ アルカリ＝赤→<strong>青</strong></td></tr>
                <tr><td><strong>二酸化炭素</strong></td><td>石灰水</td><td>透明 → <strong>白くにごる</strong></td></tr>
                <tr><td><strong>酸素 / 水素</strong></td><td>線香 / マッチ</td><td>酸素＝<strong>激しく燃える</strong> ／ 水素＝<strong>ポンと音をたてて燃える</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="tb-card tb-science">
          <h3>🌱 3. 生物・化学・物理・地学の全範囲まとめ</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>分野</th><th>公式・ルール</th><th>テストの決まり文句</th></tr></thead>
              <tbody>
                <tr><td><strong>生物（消化・遺伝）</strong></td><td>デンプン→アミラーゼ / Aa×Aa → 3:1</td><td>消化酵素は「<strong>だ・い・す・か（唾液・胃液・すい液・脂肪）</strong>」</td></tr>
                <tr><td><strong>化学（酸化・還元）</strong></td><td>酸化＝酸素がくっつく / 還元＝酸素がとれる</td><td>水素イオン(H⁺)＝<strong>酸性</strong>、水酸化物イオン(OH⁻)＝<strong>アルカリ性</strong></td></tr>
                <tr><td><strong>物理（仕事）</strong></td><td>仕事(J) ＝ 力(N) × 動いた距離(m)</td><td>電力(W) ＝ 電圧(V) × 電流(A)！</td></tr>
                <tr><td><strong>地学（天気・地震）</strong></td><td>高気圧＝晴れ / P波＝先(小)・S波＝後(大)</td><td>地球の自転＝1時間に<strong>15度</strong>、星は東から西へ動く</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderSocialTextbook() {
    return `
      <div class="tb-section-grid">
        <div class="tb-card tb-social">
          <h3>🗺️ 1. イラスト日本地図（7地方区分と気候のポイント）</h3>
          <svg viewBox="0 0 460 210" class="diagram-svg" role="img" aria-label="日本地図イラスト">
            <rect x="0" y="0" width="460" height="210" rx="14" fill="#F0F9FF" />
            <rect x="330" y="14" width="95" height="44" rx="10" fill="#A5F3FC" stroke="#0891B2" stroke-width="2" />
            <text x="377" y="34" text-anchor="middle" font-size="12" font-weight="bold" fill="#164E63">北海道地方</text>
            <text x="377" y="50" text-anchor="middle" font-size="10" fill="#155E75">冷帯・酪農がさかん</text>
            <rect x="315" y="64" width="76" height="54" rx="8" fill="#BBF7D0" stroke="#16A34A" stroke-width="2" />
            <text x="353" y="88" text-anchor="middle" font-size="12" font-weight="bold" fill="#14532D">東北</text>
            <text x="353" y="105" text-anchor="middle" font-size="10" fill="#166534">米どころ</text>
            <rect x="315" y="122" width="76" height="44" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2" />
            <text x="353" y="143" text-anchor="middle" font-size="12" font-weight="bold" fill="#78350F">関東</text>
            <text x="353" y="158" text-anchor="middle" font-size="10" fill="#92400E">京浜工業地帯</text>
            <rect x="235" y="92" width="76" height="74" rx="8" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5" />
            <text x="273" y="114" text-anchor="middle" font-size="12" font-weight="bold" fill="#831843">中部</text>
            <text x="273" y="132" text-anchor="middle" font-size="10" font-weight="bold" fill="#9D174D">★新潟県ここ！</text>
            <text x="273" y="148" text-anchor="middle" font-size="9" fill="#831843">冬に北西の風で大雪</text>
            <rect x="172" y="118" width="58" height="48" rx="8" fill="#DDD6FE" stroke="#7C3AED" stroke-width="2" />
            <text x="201" y="140" text-anchor="middle" font-size="12" font-weight="bold" fill="#4C1D95">近畿</text>
            <text x="201" y="155" text-anchor="middle" font-size="9" fill="#5B21B6">阪神工業</text>
            <rect x="104" y="118" width="64" height="30" rx="6" fill="#FED7AA" stroke="#EA580C" stroke-width="2" />
            <text x="136" y="137" text-anchor="middle" font-size="11" font-weight="bold" fill="#7C2D12">中国</text>
            <rect x="110" y="154" width="54" height="26" rx="6" fill="#FED7AA" stroke="#EA580C" stroke-width="2" />
            <text x="137" y="171" text-anchor="middle" font-size="11" font-weight="bold" fill="#7C2D12">四国</text>
            <rect x="34" y="128" width="62" height="58" rx="8" fill="#FECACA" stroke="#DC2626" stroke-width="2" />
            <text x="65" y="154" text-anchor="middle" font-size="12" font-weight="bold" fill="#7F1D1D">九州</text>
            <text x="65" y="170" text-anchor="middle" font-size="9" fill="#991B1B">あたたかい・火山</text>
            <rect x="18" y="16" width="200" height="72" rx="10" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5" />
            <text x="118" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#1E293B">🌬️ 日本の2つの季節風</text>
            <text x="118" y="56" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563EB">冬：北西の風 → 日本海側に大雪</text>
            <text x="118" y="75" text-anchor="middle" font-size="11" font-weight="bold" fill="#D97706">夏：南東の風 → 太平洋側に雨</text>
          </svg>
        </div>

        <div class="tb-card tb-social">
          <h3>📜 2. 教科書カラー歴史年表（縄文〜現代）</h3>
          <div class="tb-timeline">
            <div class="tb-era" style="border-left-color:#92400E; background:#FEF3C7;">
              <div class="tb-era-title">🏺 縄文・弥生・古墳時代</div>
              <div>土器・稲作の始まり・邪馬台国（卑弥呼）・大きな古墳</div>
            </div>
            <div class="tb-era" style="border-left-color:#B45309; background:#FFEDD5;">
              <div class="tb-era-title">🏯 飛鳥・奈良時代（600〜794）</div>
              <div>聖徳太子・大化の改新・平城京・東大寺の大仏・万葉集</div>
            </div>
            <div class="tb-era" style="border-left-color:#DB2777; background:#FCE7F3;">
              <div class="tb-era-title">👘 平安時代（794〜1185）</div>
              <div>平安京（京都）・国風文化（ひらがな・源氏物語・枕草子）</div>
            </div>
            <div class="tb-era" style="border-left-color:#059669; background:#D1FAE5;">
              <div class="tb-era-title">⚔️ 鎌倉・室町時代（1185〜1573）</div>
              <div>源頼朝（鎌倉幕府）・元寇・足利尊氏（室町幕府）・金閣/銀閣</div>
            </div>
            <div class="tb-era" style="border-left-color:#2563EB; background:#DBEAFE;">
              <div class="tb-era-title">🎎 安土桃山・江戸時代（1573〜1867）</div>
              <div>織田信長・豊臣秀吉・徳川家康（江戸幕府・鎖国・260年の平和）</div>
            </div>
            <div class="tb-era" style="border-left-color:#7C3AED; background:#EDE9FE;">
              <div class="tb-era-title">🚂 明治・大正・昭和・平成・令和（1868〜）</div>
              <div>明治維新・大日本帝国憲法・第二次世界大戦・日本国憲法(1946)・高度経済成長</div>
            </div>
          </div>
        </div>

        <div class="tb-card tb-social">
          <h3>⚖️ 3. 公民（憲法・三権分立・経済）の重要まとめ</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>テーマ</th><th>ルール・仕組み</th><th>テストのねらい目</th></tr></thead>
              <tbody>
                <tr><td><strong>日本国憲法 三大原則</strong></td><td>国民主権・基本的人権の尊重・平和主義</td><td>ゴロ合わせ「<strong>く・き・へ</strong>」で覚える！</td></tr>
                <tr><td><strong>三権分立</strong></td><td>国会（つくる）・内閣（やる）・裁判所（さばく）</td><td><strong>衆議院の優越</strong>（予算・条約・首相指名）</td></tr>
                <tr><td><strong>選挙・地方自治</strong></td><td>満18歳から選挙権 / 住民投票・リコール</td><td>1人1票の「普通選挙」「秘密選挙」</td></tr>
                <tr><td><strong>経済の基本</strong></td><td>需要と供給 / インフレとデフレ</td><td>物価が上がる＝<strong>インフレ</strong>、下がる＝<strong>デフレ</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderExamAnalysis() {
    return `
      <div class="tb-section-grid">
        <div class="tb-card" style="border-left: 6px solid #F59E0B;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
            <h3 style="margin:0;">🏆 過去の公立高校入試を分析！5教科「よく出る基礎・公式・定理」マップ</h3>
            <button id="tbStartExamMixBtn" class="btn btn-primary btn-sm">⚡ 入試よく出る基礎10問に挑戦！</button>
          </div>
          <p class="section-sub" style="margin-bottom:12px;">
            中学1年〜3年の全範囲から、過去の公立高校入試（新潟県公立入試を含む）で「毎年のようにくり返し出る基礎・公式・定理」だけを分析してまとめたよ！
          </p>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>教科</th><th>過去問で「ほぼ毎年出る」超頻出テーマ</th><th>必ず覚える公式・定理・ルール</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong style="color:#60A5FA;">📐 数学</strong></td>
                  <td>① 正負・文字式・平方根の計算（大問1）<br>② 一次・連立・二次方程式<br>③ 一次関数の式と交点・角度・確率・データ</td>
                  <td>・<strong>y ＝ ax ＋ b</strong>（傾きa・切片b）<br>・<strong>三角形＝180° / 錯角(Z) / 円周角＝中心角の半分</strong><br>・<strong>三平方の定理（3:4:5）</strong>・錐の体積は<strong>1/3</strong></td>
                </tr>
                <tr>
                  <td><strong style="color:#A78BFA;">🔤 英語</strong></td>
                  <td>① 時制（過去形・未来・現在完了）<br>② 不定詞(to)・動名詞(-ing)・助動詞<br>③ 比較・受け身(be+過去分詞)・関係代名詞</td>
                  <td>・<strong>Does/Did の後ろは元の形</strong><br>・<strong>be ＋ 過去分詞</strong>（〜される）<br>・<strong>have/has ＋ 過去分詞</strong>（for/since/ever）<br>・人→<strong>who</strong>、モノ→<strong>which</strong></td>
                </tr>
                <tr>
                  <td><strong style="color:#FB7185;">📖 国語</strong></td>
                  <td>① 漢字の読み書き・敬語・四字熟語<br>② 接続語・指示語・説明文の要旨<br>③ 物語の心情・古文仮名遣い・短歌俳句</td>
                  <td>・<strong>しかし(逆接)の後ろが本音</strong>、指示語は<strong>直前</strong><br>・<strong>相手＝尊敬語 / 自分＝謙譲語</strong><br>・古文：語中語尾の<strong>はひふへほ→わいうえお</strong><br>・俳句＝<strong>5・7・5＋季語</strong></td>
                </tr>
                <tr>
                  <td><strong style="color:#34D399;">🔬 理科</strong></td>
                  <td>① 気体の性質・BTB/ヨウ素/石灰水<br>② オームの法則・仕事・密度・濃度<br>③ 地震(P波/S波)・天気前線・光合成・遺伝</td>
                  <td>・<strong>V ＝ I × R</strong>（オームの法則テント）<br>・<strong>密度＝質量÷体積</strong> ／ <strong>仕事＝力×距離</strong><br>・BTB液「<strong>き・み・あ</strong>（酸黄・中緑・ア青）」<br>・遺伝 <strong>Aa×Aa → 3：1</strong></td>
                </tr>
                <tr>
                  <td><strong style="color:#FBBF24;">🌍 社会</strong></td>
                  <td>① 雨温図（日本海側/太平洋側）・時差・工業地帯<br>② 時代順並べ替え・江戸の鎖国/明治維新/戦後<br>③ 憲法三大原則・三権分立・選挙・インフレ/デフレ</td>
                  <td>・<strong>時差＝経度の差 ÷ 15度</strong>（日本＝東経135°）<br>・憲法三大原則「<strong>く・き・へ</strong>」<br>・三権分立（国会・内閣・裁判所）＋<strong>衆議院の優越</strong><br>・<strong>需要と供給</strong>／物価上昇＝インフレ</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="tb-card" style="border-left: 6px solid #3B82F6;">
          <h3>🎯 中学3年間「全範囲」出題カバー表（当アプリの10単元×5教科＝500問）</h3>
          <div class="visual-table-wrap">
            <table class="visual-table">
              <thead><tr><th>学年</th><th>学ぶ主な範囲（当アプリで全部カバー済み！）</th></tr></thead>
              <tbody>
                <tr><td><strong>中学1年</strong></td><td>正負の数・文字式・一次方程式・比例反比例・平面/空間図形 ／ be動詞・一般動詞・疑問詞 ／ 植物・気体・光音力・火山地震 ／ 世界と日本の地理・古代〜平安</td></tr>
                <tr><td><strong>中学2年</strong></td><td>連立方程式・一次関数・角度の定理・確率 ／ 過去・未来・不定詞動名詞・助動詞・比較・受け身 ／ 消化と血液・化学変化・電流オームの法則・天気前線 ／ 鎌倉〜江戸・幕末</td></tr>
                <tr><td><strong>中学3年</strong></td><td>展開と因数分解・平方根・二次方程式・三平方の定理・データ ／ 現在完了・関係代名詞・分詞修飾 ／ イオン・中和・仕事エネルギー・細胞遺伝・天体 ／ 明治〜現代・憲法・三権分立・経済</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function render(handlers) {
    if (handlers !== undefined) savedHandlers = handlers;
    const root = document.getElementById('textbookRoot');
    if (!root) return;

    if (miniQuiz) {
      const q = miniQuiz.questions[miniQuiz.index];
      const isFinished = miniQuiz.index >= miniQuiz.questions.length;
      if (isFinished) {
        root.innerHTML = `
          <div class="tb-quiz-card">
            <h3>🎉 ${escapeHtml(miniQuiz.title)} 完了！</h3>
            <p class="tb-quiz-score">スコア：<strong>${miniQuiz.score} / ${miniQuiz.questions.length}</strong> 問正解！</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button id="tbRetryQuizBtn" class="btn btn-primary">🔁 もう1回チャレンジ</button>
              <button id="tbBackDictBtn" class="btn btn-ghost">📖 辞典にもどる</button>
            </div>
          </div>
        `;
        root.querySelector('#tbRetryQuizBtn').addEventListener('click', () => startDictQuiz(miniQuiz.type));
        root.querySelector('#tbBackDictBtn').addEventListener('click', () => { miniQuiz = null; render(); });
        return;
      }

      const isOk = miniQuiz.answered && miniQuiz.selected === q.answerIndex;
      root.innerHTML = `
        <div class="tb-quiz-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="tag tag-impact">${escapeHtml(miniQuiz.title)}（${miniQuiz.index + 1} / ${miniQuiz.questions.length}）</span>
            <button id="tbQuitQuizBtn" class="btn btn-ghost btn-sm">✕ 辞典にもどる</button>
          </div>
          <p class="quiz-prompt">${escapeHtml(q.prompt)}</p>
          <div class="choices-list">
            ${q.choices.map((c, idx) => {
              let cls = 'choice-btn';
              if (miniQuiz.answered) {
                if (idx === q.answerIndex) cls += ' correct';
                else if (idx === miniQuiz.selected) cls += ' wrong';
              }
              return `<button class="${cls}" data-tb-idx="${idx}" ${miniQuiz.answered ? 'disabled' : ''}>${idx + 1}. ${escapeHtml(c)}</button>`;
            }).join('')}
          </div>
          ${miniQuiz.answered ? `
            <div class="feedback-box ${isOk ? 'ok' : 'ng'}" style="margin-top:12px;">
              <div><strong>${isOk ? '🎉 せいかい！' : '😊 おしい！'}</strong> ${escapeHtml(q.explain)}</div>
            </div>
            <div style="margin-top:12px; text-align:right;">
              <button id="tbNextQuizBtn" class="btn btn-primary">${miniQuiz.index < miniQuiz.questions.length - 1 ? 'つぎの問題へ →' : '結果を見る →'}</button>
            </div>
          ` : ''}
        </div>
      `;

      root.querySelector('#tbQuitQuizBtn').addEventListener('click', () => { miniQuiz = null; render(); });
      root.querySelectorAll('[data-tb-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (miniQuiz.answered) return;
          const idx = Number(btn.getAttribute('data-tb-idx'));
          miniQuiz.selected = idx;
          miniQuiz.answered = true;
          if (idx === q.answerIndex) miniQuiz.score++;
          render();
        });
      });
      const nextBtn = root.querySelector('#tbNextQuizBtn');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          miniQuiz.index++;
          miniQuiz.answered = false;
          miniQuiz.selected = null;
          render();
        });
      }
      return;
    }

    const sections = [
      { id: 'exam_analysis', label: '🏆 入試分析・よく出る公式定理', subj: 'social' },
      { id: 'kanji', label: '📖 国語：漢字辞典(30語)', subj: 'japanese' },
      { id: 'idioms', label: '🏮 国語：四字熟語・慣用句・ことわざ(30語)', subj: 'japanese' },
      { id: 'english', label: '🔤 英語：単語＆文法辞典(45語)', subj: 'english' },
      { id: 'math', label: '📐 数学：全範囲公式図鑑', subj: 'math' },
      { id: 'science', label: '🔬 理科：全範囲実験図鑑', subj: 'science' },
      { id: 'social', label: '🌍 社会：地図・年表・公民', subj: 'social' }
    ];

    let bodyHtml = '';
    if (activeSection === 'exam_analysis') {
      bodyHtml = renderExamAnalysis();
    } else if (activeSection === 'kanji' || activeSection === 'idioms') {
      const list = activeSection === 'kanji' ? KANJI_DICT : IDIOM_DICT;
      const filtered = list.filter((item) =>
        !searchQuery || item.kanji.includes(searchQuery) || item.yomi.includes(searchQuery) || item.mean.includes(searchQuery) || item.cat.includes(searchQuery)
      );
      bodyHtml = `
        <div class="tb-toolbar">
          <input type="text" id="tbSearchInput" class="text-input tb-search" value="${escapeHtml(searchQuery)}" placeholder="🔍 言葉・よみ・意味で検索（例：一石二鳥、耳、努力）">
          <button id="tbToggleRedBtn" class="btn ${hideAnswers ? 'btn-danger-ghost' : 'btn-secondary'} btn-sm">
            🟥 ${hideAnswers ? '赤シートON（タップで表示）' : '赤シートでかくす'}
          </button>
          <button id="tbStartDictQuizBtn" data-quiz-type="${activeSection}" class="btn btn-primary btn-sm">⚡ ${activeSection === 'kanji' ? '漢字' : '熟語・ことわざ'}テスト10問</button>
        </div>
        <div class="tb-dict-grid">
          ${filtered.map((item) => `
            <div class="tb-dict-card tb-japanese ${hideAnswers ? 'red-hidden' : ''}" onclick="this.classList.toggle('red-revealed')">
              <div class="tb-dict-top">
                <strong class="tb-word" style="font-size:${item.kanji.length > 6 ? '1.02rem' : '1.2rem'}">${escapeHtml(item.kanji)}</strong>
                <span class="tag">${escapeHtml(item.cat)}</span>
              </div>
              <div class="tb-secret">
                <div class="tb-yomi">よみ：<strong>${escapeHtml(item.yomi)}</strong></div>
                <div class="tb-mean">${escapeHtml(item.mean)}</div>
              </div>
              <div class="tb-ex">例：${escapeHtml(item.ex)}</div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (activeSection === 'english') {
      const q = searchQuery.toLowerCase();
      const filtered = ENGLISH_DICT.filter((item) =>
        !q || item.word.toLowerCase().includes(q) || item.mean.includes(searchQuery) || item.pos.includes(searchQuery)
      );
      bodyHtml = `
        <div class="tb-toolbar">
          <input type="text" id="tbSearchInput" class="text-input tb-search" value="${escapeHtml(searchQuery)}" placeholder="🔍 英単語・意味で検索（例：play、動詞、行く）">
          <button id="tbToggleRedBtn" class="btn ${hideAnswers ? 'btn-danger-ghost' : 'btn-secondary'} btn-sm">
            🟥 ${hideAnswers ? '赤シートON（タップで表示）' : '赤シートでかくす'}
          </button>
          <button id="tbStartDictQuizBtn" data-quiz-type="english" class="btn btn-primary btn-sm">⚡ 英単語テスト10問</button>
        </div>
        <div class="tb-dict-grid">
          ${filtered.map((item) => `
            <div class="tb-dict-card tb-english ${hideAnswers ? 'red-hidden' : ''}" onclick="this.classList.toggle('red-revealed')">
              <div class="tb-dict-top">
                <strong class="tb-word">${escapeHtml(item.word)}</strong>
                <span class="tag">${escapeHtml(item.pos)}</span>
              </div>
              <div class="tb-kata">読みイメージ：${escapeHtml(item.kata)}</div>
              <div class="tb-secret">
                <div class="tb-mean"><strong>${escapeHtml(item.mean)}</strong></div>
              </div>
              <div class="tb-ex">例：${escapeHtml(item.ex)}</div>
            </div>
          `).join('')}
        </div>
        ${renderEnglishGrammarTable()}
      `;
    } else if (activeSection === 'math') {
      bodyHtml = renderMathTextbook();
    } else if (activeSection === 'science') {
      bodyHtml = renderScienceTextbook();
    } else if (activeSection === 'social') {
      bodyHtml = renderSocialTextbook();
    }

    root.innerHTML = `
      <div class="subject-pills" style="margin-top:8px;">
        ${sections.map((sec) => `
          <button class="subject-pill ${activeSection === sec.id ? 'active' : ''}" data-subj="${sec.subj}" data-tb-sec="${sec.id}">
            ${escapeHtml(sec.label)}
          </button>
        `).join('')}
      </div>
      <div class="tb-body">${bodyHtml}</div>
    `;

    root.querySelectorAll('[data-tb-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSection = btn.getAttribute('data-tb-sec');
        searchQuery = '';
        render();
      });
    });

    const searchInput = root.querySelector('#tbSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
        const nextInput = root.querySelector('#tbSearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
        }
      });
    }

    const redBtn = root.querySelector('#tbToggleRedBtn');
    if (redBtn) {
      redBtn.addEventListener('click', () => { hideAnswers = !hideAnswers; render(); });
    }

    const quizBtn = root.querySelector('#tbStartDictQuizBtn');
    if (quizBtn) {
      quizBtn.addEventListener('click', () => startDictQuiz(quizBtn.getAttribute('data-quiz-type')));
    }

    const examMixBtn = root.querySelector('#tbStartExamMixBtn');
    if (examMixBtn && savedHandlers && typeof savedHandlers.onStartExamMix === 'function') {
      examMixBtn.addEventListener('click', () => savedHandlers.onStartExamMix());
    }
  }

  return { render };
})();
