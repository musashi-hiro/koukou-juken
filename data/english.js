window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA.english = {
  id: 'english',
  name: '英語',
  icon: '🔤',
  color: '#A78BFA',
  goalNote: '新潟県公立入試の英語は、中学全範囲の基礎文法と基本単語を押さえれば確実に得点できる！応用なしの基礎100問をやりきろう。',
  targetScore: 60,
  units: [
    {
      id: 'eng-01',
      title: 'be動詞と一般動詞（現在形）',
      subtitle: 'I am / You are / I play の超基本を10問で完璧に',
      targetWeek: 1,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'be動詞は「＝（イコール）」、一般動詞は「動き」と覚えよう！',
      formulaProcess: [
        '① be動詞（am / is / are）：I→am、You→are、1人(He/She/Tom)→is',
        '② 一般動詞（play / like 等）：I・You・複数のときはそのまま',
        '③ I・You以外の1人（三単現）のときは動詞に s / es（have→has）！'
      ],
      examTechnique: '1つの文に be動詞 と 一般動詞 を両方入れないこと！（× I am play soccer.）',
      niigataTip: '三単現の s や have → has の見分けは入試の基本中の基本！',
      steps: [
        {
          title: 'ステップ1：be動詞は「＝（イコール）」、一般動詞は「動き」',
          tutorText: '「私は生徒です」は 私＝生徒 だから be動詞（am）。「私はサッカーをする」は動きだから一般動詞（play）だよ！',
          visualBox: 'I am a student.（私 ＝ 生徒）\nI play soccer.（する という動き）',
          keyPoint: '動きがあれば一般動詞、なければ be動詞！',
          checkQuestion: '「彼女は親切です」は She ( ? ) kind. どれ？',
          checkAnswer: 'is（親切は動きではないから be動詞！）'
        },
        {
          title: 'ステップ2：1人のときの「s（三単現のs）」',
          tutorText: '主語が「IとYou以外の1人（He / She / Tom）」のときは、動詞のおしりに s をつけるよ！',
          visualBox: 'Tom plays tennis. / She has a cat.（have→has！）',
          keyPoint: '1人なら動詞に s！',
          checkQuestion: 'Ken (like / likes) apples. どっち？',
          checkAnswer: 'likes'
        }
      ],
      questions: [
        { id: 'eng-01-q1', prompt: '「私は日本の生徒です。」の（　）に入る語は？\nI (　) a Japanese student.', choices: ['am', 'is', 'are', 'play'], answerIndex: 0, hint1: '「私 ＝ 生徒」だから be動詞を使うよ。', hint2: '主語が I のときの be動詞は？', explanation: '大正解！I とセットになる be動詞は am です。' },
        { id: 'eng-01-q2', prompt: '「ケンは毎日テニスをします。」の（　）に入る語は？\nKen (　) tennis every day.', choices: ['play', 'plays', 'is play', 'am play'], answerIndex: 1, hint1: '主語の Ken は「I・You以外の1人」だよ！', hint2: '1人のときは動詞に s をつけるよ。', explanation: 'バッチリ！Ken は1人なので plays です。' },
        { id: 'eng-01-q3', prompt: '「私の母は先生です。」の（　）に入る語は？\nMy mother (　) a teacher.', choices: ['am', 'are', 'is', 'do'], answerIndex: 2, hint1: 'My mother（私の母）は「1人の女性（Sheと同じ）」だよ。', hint2: '1人のときの be動詞は？', explanation: '正解！My mother は1人なので is です。' },
        { id: 'eng-01-q4', prompt: '「トムは猫を飼っています。」の（　）に入る語は？\nTom (　) a cat.', choices: ['am', 'is', 'have', 'has'], answerIndex: 3, hint1: '「飼っている・持っている」は have を使うよ。', hint2: 'Tom は1人だから have が変身するよ！', explanation: 'その通り！Tom は1人なので has です。' },
        { id: 'eng-01-q5', prompt: '「あなたは親切です。」の（　）に入る語は？\nYou (　) kind.', choices: ['am', 'is', 'are', 'play'], answerIndex: 2, hint1: '主語が You のときの be動詞は？', hint2: 'You are 〜 だね！', explanation: '大正解！You には are を使います。' },
        { id: 'eng-01-q6', prompt: '「私たちは英語を勉強します。」の（　）に入る語は？\nWe (　) English.', choices: ['study', 'studies', 'is study', 'studying'], answerIndex: 0, hint1: 'We（私たち）は「複数（2人以上）」だよ！', hint2: '複数のときは動詞に s をつけないよ！', explanation: 'バッチリ！We は複数なのでそのまま study です。' },
        { id: 'eng-01-q7', prompt: '「ユミは犬が好きです。」の（　）に入る語は？\nYumi (　) dogs.', choices: ['like', 'likes', 'is like', 'liking'], answerIndex: 1, hint1: 'Yumi は1人だね！', hint2: '1人のときは動詞に s をつけよう。', explanation: '正解！Yumi likes dogs. です。' },
        { id: 'eng-01-q8', prompt: '「彼ら（They）は私の友だちです。」の（　）に入る語は？\nThey (　) my friends.', choices: ['am', 'is', 'are', 'has'], answerIndex: 2, hint1: 'They（彼ら）は「複数（2人以上）」だよ！', hint2: '複数のときの be動詞は anytime are だよ。', explanation: '大正解！複数なので are を使います。' },
        { id: 'eng-01-q9', prompt: '「彼は数学を教えます。」の（　）に入る語は？（teachの変化に注意）\nHe (　) math.', choices: ['teach', 'teachs', 'teaches', 'teaching'], answerIndex: 2, hint1: 'He は1人だから s の仲間をつけるよ！', hint2: 'ch で終わる語（teach / watch）は es をつけるよ！', explanation: 'お見事！teaches です。' },
        { id: 'eng-01-q10', prompt: '「これはペンです。」を英語にすると？\n(　) is a pen.', choices: ['This', 'These', 'I', 'You'], answerIndex: 0, hint1: '「これ（1つ）」を表す言葉は？', hint2: 'This is a pen. だね！', explanation: '正解！This is a pen. です。' }
      ]
    },
    {
      id: 'eng-02',
      title: '疑問文と否定文（Do / Does / be動詞）',
      subtitle: '質問（？）と「〜ではない（not）」のルール',
      targetWeek: 2,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'まず「be動詞の文か？一般動詞の文か？」を見分けよう！',
      formulaProcess: [
        '① be動詞の文：疑問文＝be動詞を前に ／ 否定文＝be動詞＋not',
        '② 一般動詞の文：疑問文＝頭に Do / Does ／ 否定文＝don\'t / doesn\'t',
        '③ Does / doesn\'t を使ったら、後ろの動詞の s はとる（元の形）！'
      ],
      examTechnique: 'Does で聞かれたら Yes, he does. / No, he doesn\'t. と同じ語で答える！',
      niigataTip: '会話文の穴埋め問題で必ず問われる超基本パターン！',
      steps: [
        {
          title: 'ステップ1：be動詞は「前に出す・後ろにnot」',
          tutorText: 'am / is / are がある文は、それを先頭に出せば質問（？）、後ろに not を置けば否定文になるよ！',
          visualBox: 'You are happy. → Are you happy? / You are not happy.',
          keyPoint: 'be動詞の文には Do や Does は絶対に使わない！',
          checkQuestion: 'Is he Tom? に「はい」で答えると？',
          checkAnswer: 'Yes, he is.'
        },
        {
          title: 'ステップ2：一般動詞は「Do / Does」を呼ぶ',
          tutorText: 'play や like の文は、Do / Does（1人のとき）を先頭に置いて質問するよ！',
          visualBox: 'Does Ken play soccer?（Doesがsを吸い取るから play に戻る！）',
          keyPoint: 'Does と doesn\'t の後ろは「元の形の動詞」！',
          checkQuestion: '「彼女はテニスをしません」は She ( ? ) play tennis.',
          checkAnswer: 'doesn\'t（does not）'
        }
      ],
      questions: [
        { id: 'eng-02-q1', prompt: '「あなたはサッカーをしますか？」の（　）に入る語は？\n(　) you play soccer?', choices: ['Are', 'Is', 'Do', 'Does'], answerIndex: 2, hint1: 'play（する）という一般動詞があるよ！', hint2: '主語が you だから Do を使おう。', explanation: '大正解！Do you play soccer? です。' },
        { id: 'eng-02-q2', prompt: '「彼女は猫が好きではありません。」の（　）に入る語は？\nShe (　) like cats.', choices: ['isn\'t', 'don\'t', 'doesn\'t', 'not'], answerIndex: 2, hint1: 'like は一般動詞で、主語が She（1人）だよ！', hint2: '1人のときの否定は doesn\'t だね。', explanation: 'バッチリ！doesn\'t like cats です。' },
        { id: 'eng-02-q3', prompt: '次の質問への正しい答えは？\nDo you have a bike? ― Yes, (　).', choices: ['I am', 'I do', 'you do', 'I have'], answerIndex: 1, hint1: 'Do で聞かれたら do で答えるよ！', hint2: '「あなたは〜？」と聞かれたら「私は（I）」で答えるよ。', explanation: 'その通り！Yes, I do. です。' },
        { id: 'eng-02-q4', prompt: '「その本はおもしろくありません。」の（　）に入る語は？\nThat book (　) interesting.', choices: ['is not', 'do not', 'does not', 'are not'], answerIndex: 0, hint1: 'be動詞 is を使う文だよ！', hint2: 'is の後ろに not を置くだけ！', explanation: '正解！is not です。' },
        { id: 'eng-02-q5', prompt: '「ケンは英語を話しますか？」の（　）に入る語は？\n(　) Ken speak English?', choices: ['Do', 'Does', 'Is', 'Are'], answerIndex: 1, hint1: 'speak は一般動詞、Ken は1人だよ！', hint2: '1人のときは Does を先頭に置こう。', explanation: '大正解！Does Ken speak English? です。' },
        { id: 'eng-02-q6', prompt: '「トムはピアノをひきません。」の（　）に入る動詞の形は？\nTom doesn\'t (　) the piano.', choices: ['play', 'plays', 'playing', 'played'], answerIndex: 0, hint1: 'doesn\'t がすでに s の代わりをしているよ！', hint2: 'doesn\'t の後ろは「元の形」に戻すのがルール！', explanation: 'バッチリ！元の形の play です。' },
        { id: 'eng-02-q7', prompt: '「あなたは忙しいですか？」の（　）に入る語は？\n(　) you busy?', choices: ['Do', 'Does', 'Are', 'Is'], answerIndex: 2, hint1: 'busy（忙しい）は動詞ではないよ！be動詞を使おう。', hint2: 'you とセットの Are を前に出そう。', explanation: 'その通り！Are you busy? です。' },
        { id: 'eng-02-q8', prompt: '次の質問への正しい答えは？\nIs she your sister? ― No, (　).', choices: ['she doesn\'t', 'she isn\'t', 'he isn\'t', 'she not'], answerIndex: 1, hint1: 'Is she 〜? と聞かれているから、同じ she と is を使って答えるよ！', hint2: 'No だから isn\'t にしよう。', explanation: '正解！No, she isn\'t. です。' },
        { id: 'eng-02-q9', prompt: '「私は肉を食べません。」の（　）に入る語は？\nI (　) eat meat.', choices: ['am not', 'don\'t', 'doesn\'t', 'isn\'t'], answerIndex: 1, hint1: 'eat（食べる）は一般動詞、主語は I だよ！', hint2: 'I の否定は don\'t だね。', explanation: '大正解！I don\'t eat meat. です。' },
        { id: 'eng-02-q10', prompt: '「ドアを開けなさい。（命令文）」を英語にすると？\n(　) the door.', choices: ['Open', 'Opens', 'To open', 'Opening'], answerIndex: 0, hint1: '命令文は「動詞の元の形」をいきなり先頭に置くよ！', hint2: 'Open をそのまま選ぼう。', explanation: 'バッチリ！Open the door. です。' }
      ]
    },
    {
      id: 'eng-03',
      title: '過去形・過去進行形・未来形',
      subtitle: 'yesterday（過去）と tomorrow（未来）のサインを見ぬこう',
      targetWeek: 3,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '文の最後の「yesterday（昨日）」「tomorrow（明日）」を最初にチェック！',
      formulaProcess: [
        '① 過去形：動詞＋ed ／ 不規則（go→went, see→saw, eat→ate, have→had）',
        '② 過去の質問・否定：Did / didn\'t ＋ 動詞の元の形',
        '③ 未来形：will ＋ 元の形 ／ be going to ＋ 元の形'
      ],
      examTechnique: '過去進行形は「was / were ＋ 動詞-ing（〜していた）」！',
      niigataTip: '不規則動詞の過去形と未来形は毎年の会話・長文・英作文で必ず使う！',
      steps: [
        {
          title: 'ステップ1：過去のサイン（yesterday / last week）',
          tutorText: '普通の動詞は -ed をつけるだけ。よく出る不規則動詞（go→went, see→saw, eat→ate, have→had）は覚えよう！',
          visualBox: 'I played tennis yesterday.\nDid you play tennis?（Didの後ろは元の形！）',
          keyPoint: 'Did / didn\'t を使ったら元の形に戻す！',
          checkQuestion: 'eat（食べる）の過去形は？',
          checkAnswer: 'ate'
        },
        {
          title: 'ステップ2：未来のサイン（tomorrow / next week）',
          tutorText: '「〜するつもり・〜でしょう」は will か be going to を使うよ！後ろは必ず元の形！',
          visualBox: 'I will visit Tokyo.\nI am going to visit Tokyo.',
          keyPoint: 'will ＝ be going to（どちらも後ろは元の形！）',
          checkQuestion: '「明日雨が降るでしょう」It ( ? ) rain tomorrow.',
          checkAnswer: 'will'
        }
      ],
      questions: [
        { id: 'eng-03-q1', prompt: '「私はきのうテレビを見ました。」の（　）に入る語は？\nI (　) TV yesterday.', choices: ['watch', 'watches', 'watched', 'will watch'], answerIndex: 2, hint1: 'yesterday（きのう）があるから過去形だよ！', hint2: 'watch に -ed をつけよう。', explanation: '大正解！watched です。' },
        { id: 'eng-03-q2', prompt: '「あなたはきのう勉強しましたか？」の（　）に入る語は？\n(　) you study yesterday?', choices: ['Do', 'Does', 'Did', 'Are'], answerIndex: 2, hint1: 'yesterday がある過去の質問だよ！', hint2: '過去の助っ人は Did だね。', explanation: 'バッチリ！Did you study yesterday? です。' },
        { id: 'eng-03-q3', prompt: '「私は先週、本を1冊読みませんでした。」の（　）に入る語は？\nI didn\'t (　) a book last week.', choices: ['read', 'reads', 'reading', 'to read'], answerIndex: 0, hint1: 'didn\'t の後ろはいつでも「元の形」だよ！', hint2: 'そのまま read を選ぼう。', explanation: 'その通り！didn\'t read です。' },
        { id: 'eng-03-q4', prompt: '「私は明日テニスをするつもりです。」の（　）に入る語は？\nI am (　) to play tennis tomorrow.', choices: ['go', 'going', 'went', 'will'], answerIndex: 1, hint1: 'be ( ? ) to ＋ 動詞の原形 で「〜するつもり」だよ！', hint2: 'am going to だね！', explanation: '正解！going です。' },
        { id: 'eng-03-q5', prompt: '「私はきのう公園へ行きました。」の（　）に入る語は？\nI (　) to the park yesterday.', choices: ['go', 'goes', 'went', 'will go'], answerIndex: 2, hint1: 'go の過去形（不規則動詞）はどれかな？', hint2: 'went だよ！', explanation: '大正解！went です。' },
        { id: 'eng-03-q6', prompt: '「彼は昨日そこにいませんでした。」の（　）に入る語は？\nHe (　) there yesterday.', choices: ['isn\'t', 'wasn\'t', 'weren\'t', 'didn\'t'], answerIndex: 1, hint1: 'He is の過去形 He was を否定にするよ！', hint2: 'was ＋ not ＝ wasn\'t だね。', explanation: 'バッチリ！wasn\'t です。' },
        { id: 'eng-03-q7', prompt: '「私は今朝、リンゴを食べました。」の（　）に入る語は？\nI (　) an apple this morning.', choices: ['eat', 'eats', 'ate', 'eating'], answerIndex: 2, hint1: 'eat（食べる）の過去形だよ！', hint2: 'ate を選ぼう！', explanation: 'その通り！eat の過去形は ate です。' },
        { id: 'eng-03-q8', prompt: '「そのとき私は料理をしていました（過去進行形）。」の（　）に入る語は？\nI (　) cooking then.', choices: ['am', 'was', 'were', 'did'], answerIndex: 1, hint1: 'then（そのとき）があるから過去進行形（be動詞の過去＋ing）だよ！', hint2: 'I に対する be動詞の過去形は was だね。', explanation: '正解！was cooking です。' },
        { id: 'eng-03-q9', prompt: '「来週、私たちは新潟へ行くでしょう。」の（　）に入る語は？\nWe (　) go to Niigata next week.', choices: ['did', 'were', 'will', 'does'], answerIndex: 2, hint1: 'next week（来週）は未来のことだね！', hint2: '未来を表す will を入れよう。', explanation: '大正解！will です。' },
        { id: 'eng-03-q10', prompt: '「トムはきのう手紙を書きました。」の（　）に入る語は？\nTom (　) a letter yesterday.', choices: ['write', 'writes', 'wrote', 'writing'], answerIndex: 2, hint1: 'write（書く）の過去形（不規則動詞）はどれ？', hint2: 'wrote だよ！', explanation: 'バッチリ！write の過去形は wrote です。' }
      ]
    },
    {
      id: 'eng-04',
      title: '疑問詞（What / Where / When / Who / How）',
      subtitle: '5W1Hを先頭に置いて質問しよう',
      targetWeek: 4,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '答えの文（Bさんのセリフ）を見れば、どの疑問詞か1秒でわかる！',
      formulaProcess: [
        'What（何）・Where（どこ）・When（いつ）・Who（だれ）・Why（なぜ）・Which（どれ）',
        'How（どうやって / どのくらい）',
        'How old（何歳）・How many（いくつ・何人）・How long（どのくらいの間）'
      ],
      examTechnique: '疑問詞で聞かれたら Yes / No では絶対に答えない！',
      niigataTip: '会話の空欄補充問題で毎回1〜2問は出る超重要単元！',
      steps: [
        {
          title: 'ステップ1：基本の疑問詞を1秒で訳す',
          tutorText: 'What＝何、Where＝どこ、When＝いつ、Who＝だれ、Why＝なぜ（答えはBecause〜）だよ！',
          visualBox: 'Where → 場所（in / on / at）\nWhen → 時間・日付\nWho → 人の名前',
          keyPoint: 'Bさんの答えを見れば質問の疑問詞が逆算できる！',
          checkQuestion: '答えが「At seven.（7時に）」なら質問は What time か Where どっち？',
          checkAnswer: 'What time（何時に）！'
        },
        {
          title: 'ステップ2：How の仲間の鉄板セット',
          tutorText: 'How old（何歳）、How many（何個・複数形が続く！）、How long（どのくらいの間）を覚えよう！',
          visualBox: 'How many books（いくつ本を〜）\nHow much（いくら・値段）',
          keyPoint: '数を聞くときは How many ＋ 複数形！',
          checkQuestion: '「あなたは何歳ですか？」は How ( ? ) are you?',
          checkAnswer: 'old'
        }
      ],
      questions: [
        { id: 'eng-04-q1', prompt: 'A: (　) do you live?\nB: I live in Niigata.（新潟に住んでいます。）', choices: ['What', 'Who', 'Where', 'When'], answerIndex: 2, hint1: '答えが「新潟に（場所）」だよ！', hint2: '「どこ」と聞く疑問詞は？', explanation: '大正解！Where です。' },
        { id: 'eng-04-q2', prompt: 'A: (　) is that boy?\nB: He is Ken.（ケンだよ。）', choices: ['Who', 'What', 'Where', 'How'], answerIndex: 0, hint1: '答えが「ケン（人）」だよ！', hint2: '「だれ」と聞く疑問詞は？', explanation: 'バッチリ！Who です。' },
        { id: 'eng-04-q3', prompt: 'A: How (　) CDs do you have?\nB: I have ten.（10枚持っているよ。）', choices: ['much', 'old', 'long', 'many'], answerIndex: 3, hint1: 'CDの「枚数（数）」を聞いているよ！', hint2: 'How many ＋ 複数形 だね！', explanation: 'その通り！How many です。' },
        { id: 'eng-04-q4', prompt: 'A: (　) is my bag?\nB: It is on the desk.（机の上だよ。）', choices: ['What', 'When', 'Where', 'Who'], answerIndex: 2, hint1: '机の上（場所）を答えているね！', hint2: '場所を聞くときは Where だよ。', explanation: '正解！Where です。' },
        { id: 'eng-04-q5', prompt: 'A: (　) is your birthday?\nB: It is May 5th.（5月5日だよ。）', choices: ['What', 'When', 'Where', 'Who'], answerIndex: 1, hint1: '5月5日（日付・とき）を答えているね！', hint2: '「いつ？」は When だよ。', explanation: '大正解！When です。' },
        { id: 'eng-04-q6', prompt: 'A: (　) do you like math?\nB: Because it is interesting.（おもしろいからです。）', choices: ['Why', 'Who', 'Where', 'When'], answerIndex: 0, hint1: 'Because（なぜなら〜だから）で答えているよ！', hint2: '「なぜ？」と聞く疑問詞は Why だね。', explanation: 'バッチリ！Why です。' },
        { id: 'eng-04-q7', prompt: 'A: (　) sport do you like better, soccer or baseball?\nB: I like soccer.', choices: ['Who', 'Where', 'Which', 'When'], answerIndex: 2, hint1: 'サッカーか野球の「どっち（どちら）」と聞いているよ！', hint2: '「どちら」は Which だね！', explanation: 'その通り！Which です。' },
        { id: 'eng-04-q8', prompt: 'A: What (　) do you get up?\nB: I get up at 6:30.（6時半に起きます。）', choices: ['day', 'time', 'color', 'sport'], answerIndex: 1, hint1: '時刻（6:30）を聞いているよ！', hint2: '「何時？」は What time だよ。', explanation: '正解！What time です。' },
        { id: 'eng-04-q9', prompt: 'A: How (　) is this pen?\nB: It is 100 yen.（100円です。）', choices: ['many', 'much', 'old', 'long'], answerIndex: 1, hint1: '値段（100円）を聞いているよ！', hint2: '「いくら？」は How much だね。', explanation: '大正解！How much です。' },
        { id: 'eng-04-q10', prompt: 'A: How (　) do you go to school?\nB: By bike.（自転車で。）', choices: ['do', 'are', 'is', 'does'], answerIndex: 0, hint1: 'go（行く）は一般動詞で、主語が you だよ！', hint2: '疑問詞のすぐ後ろに Do を置こう。', explanation: 'バッチリ！How do you go to school? です。' }
      ]
    },
    {
      id: 'eng-05',
      title: '不定詞・動名詞・助動詞',
      subtitle: 'to＋動詞 / -ing / can・must・should の基本',
      targetWeek: 5,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '助動詞（can, must, will）の後ろは100%「元の形（原形）」！',
      formulaProcess: [
        '① 不定詞（to ＋ 動詞の原形）：〜すること / 〜するために / 〜するための',
        '② 動名詞（動詞＋ing）：〜すること（enjoy / finish の後ろは必ず -ing！）',
        '③ 助動詞：can（できる）・must（しなければならない）・should（すべき）'
      ],
      examTechnique: 'enjoy 〜ing（〜を楽しむ）と want to 〜（〜したい）のペアは丸暗記！',
      niigataTip: '不定詞・動名詞・助動詞は並び替え問題や空欄補充の超定番！',
      steps: [
        {
          title: 'ステップ1：不定詞（to＋動詞）と動名詞（動詞-ing）',
          tutorText: 'want to（〜したい）、like to / like -ing（〜することが好き）、enjoy -ing（〜を楽しむ）のセットを覚えよう！',
          visualBox: 'I want to visit Sado.（訪れたい）\nI enjoy playing soccer.（サッカーを楽しむ）',
          keyPoint: 'want は後ろに「to〜」、enjoy は後ろに「-ing」！',
          checkQuestion: '「私は泳ぐことが好きです」I like ( ? ).',
          checkAnswer: 'swimming（または to swim）'
        },
        {
          title: 'ステップ2：助動詞の後ろはいつでも「元の形」',
          tutorText: 'can / must / will / should の後ろは、主語が He でも She でも s や ed をつけないよ！',
          visualBox: 'Tom can swim.（○） / Tom can swims.（×）\nYou must study hard.（〜しなければならない）',
          keyPoint: '助動詞の後ろは絶対に「元の形」！',
          checkQuestion: '「あなたは今すぐ寝なければなりません」You ( ? ) sleep now.',
          checkAnswer: 'must'
        }
      ],
      questions: [
        { id: 'eng-05-q1', prompt: '「私は将来、医者になりたいです。」の（　）に入る語は？\nI want (　) be a doctor in the future.', choices: ['for', 'to', 'at', 'in'], answerIndex: 1, hint1: '「〜したい」は want to ＋ 動詞の原形 だよ！', hint2: 'to を選ぼう。', explanation: '大正解！want to be で「〜になりたい」です。' },
        { id: 'eng-05-q2', prompt: '「彼は本を読むことを楽しみました。」の（　）に入る語は？\nHe enjoyed (　) books.', choices: ['read', 'to read', 'reading', 'reads'], answerIndex: 2, hint1: 'enjoy の後ろには「動詞＋ing」がくるのが鉄則だよ！', hint2: 'reading を選ぼう。', explanation: 'バッチリ！enjoy ＋ -ing です。' },
        { id: 'eng-05-q3', prompt: '「私は勉強するために図書館へ行きました。」の（　）に入る語は？\nI went to the library (　) study.', choices: ['to', 'for', 'at', 'of'], answerIndex: 0, hint1: '「〜するために」も不定詞 to ＋ 動詞 だよ！', hint2: 'to study で「勉強するために」になるよ。', explanation: 'その通り！to です。' },
        { id: 'eng-05-q4', prompt: '「トムは速く走ることができます。」の（　）に入る語は？\nTom can (　) fast.', choices: ['runs', 'running', 'to run', 'run'], answerIndex: 3, hint1: 'can（助動詞）の後ろは必ず「元の形」だよ！', hint2: 's をつけない run を選ぼう。', explanation: '正解！can run です。' },
        { id: 'eng-05-q5', prompt: '「私は音楽を聴くことが好きです。」の（　）に入る語は？\nI like (　) to music.', choices: ['listen', 'listens', 'listening', 'listened'], answerIndex: 2, hint1: '「聴くこと」を表す動名詞（-ing）を選ぼう！', hint2: 'listening だね。', explanation: '大正解！listening です。' },
        { id: 'eng-05-q6', prompt: '「あなたは部屋を掃除しなければなりません。」の（　）に入る語は？\nYou (　) clean your room.', choices: ['must', 'can', 'are', 'does'], answerIndex: 0, hint1: '「〜しなければならない」という強いルールを表す助動詞は？', hint2: 'must だよ！', explanation: 'バッチリ！must です。' },
        { id: 'eng-05-q7', prompt: '「私は宿題を終えました。」の（　）に入る語は？（finishの後ろ！）\nI finished (　) my homework.', choices: ['do', 'to do', 'doing', 'did'], answerIndex: 2, hint1: 'finish（終える）も enjoy と同じで後ろに「-ing」をとるよ！', hint2: 'doing を選ぼう。', explanation: 'お見事！finish ＋ -ing です。' },
        { id: 'eng-05-q8', prompt: '「何か冷たい飲み物（飲むためのもの）」を英語で表すと？\nsomething (　) drink', choices: ['to', 'for', 'at', 'with'], answerIndex: 0, hint1: '「飲むための」も不定詞 to ＋ 動詞 だよ！', hint2: 'something to drink だね。', explanation: 'その通り！something to drink です。' },
        { id: 'eng-05-q9', prompt: '「（私を）手伝っていただけませんか？」の丁寧なお願いは？\n(　) you help me?', choices: ['Could', 'Must', 'Should', 'Does'], answerIndex: 0, hint1: 'Can you 〜? よりもっと丁寧な「〜していただけませんか？」だよ！', hint2: 'Could you 〜? または Will you 〜? だね。', explanation: '大正解！Could you help me? です。' },
        { id: 'eng-05-q10', prompt: '「毎日走ることは体に良いです。」の（　）に入る語は？\n(　) every day is good for you.', choices: ['Run', 'Runs', 'Running', 'Ran'], answerIndex: 2, hint1: '「走ること」を文の主語（先頭）にするときは動詞に -ing をつけるよ！', hint2: 'Running だよ！', explanation: '正解！Running every day is good... です。' }
      ]
    },
    {
      id: 'eng-06',
      title: '比較（〜er than / the 〜est）の基本',
      subtitle: '「より〜（比較級）」と「いちばん〜（最上級）」',
      targetWeek: 6,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'than が見えたら「-er / more」、the と in/of が見えたら「-est / most」！',
      formulaProcess: [
        '① 2つを比べる（比較級）：〜er ＋ than ...（長い語は more 〜 than）',
        '② 3つ以上で1番（最上級）：the 〜est ＋ in(場所) / of(複数)（長い語は the most 〜）',
        '③ 同じくらい：as 〜 as ...（〜と同じくらい…）'
      ],
      examTechnique: 'good の変化「good → better → best」だけは特別なので必ず暗記！',
      niigataTip: '比較は毎年のように短文・長文・図表問題で登場する必須ポイント！',
      steps: [
        {
          title: 'ステップ1：比較級（〜er than）＝2つを比べる',
          tutorText: '「ケンはトムより背が高い」なら、tall に er をつけて than でつなぐよ！',
          visualBox: 'Ken is taller than Tom.\nThis book is more interesting than that one.（長い語はmore）',
          keyPoint: 'than の前には -er（または more）！',
          checkQuestion: '「東京は新潟より大きい」Tokyo is ( ? ) than Niigata.',
          checkAnswer: 'bigger（gを重ねてer！）'
        },
        {
          title: 'ステップ2：最上級（the 〜est）＝いちばん！',
          tutorText: '「クラスで一番背が高い」のように1番を言うときは、the 〜est にして場所なら in、複数なら of をつけるよ！',
          visualBox: 'Ken is the tallest in his class.\nMt. Fuji is the most famous mountain in Japan.',
          keyPoint: 'the の後ろには -est（または most）！',
          checkQuestion: '「私はサッカーが一番好きです」I like soccer the ( ? ).',
          checkAnswer: 'best（good / well の最上級！）'
        }
      ],
      questions: [
        { id: 'eng-06-q1', prompt: '「ケンはトムより背が高い。」の（　）に入る語は？\nKen is (　) than Tom.', choices: ['tall', 'taller', 'tallest', 'more tall'], answerIndex: 1, hint1: 'than（〜より）があるから比較級だよ！', hint2: 'tall に er をつけよう。', explanation: '大正解！taller than です。' },
        { id: 'eng-06-q2', prompt: '「富士（ふじ）山は日本で一番高い山です。」の（　）に入る語は？\nMt. Fuji is the (　) mountain in Japan.', choices: ['high', 'higher', 'highest', 'most high'], answerIndex: 2, hint1: '前に the、後ろに in Japan があるから「一番（最上級）」だよ！', hint2: 'high に est をつけよう。', explanation: 'バッチリ！the highest です。' },
        { id: 'eng-06-q3', prompt: '「英語は私にとって数学よりおもしろい。」の（　）に入る語は？\nEnglish is (　) interesting than math for me.', choices: ['more', 'most', 'very', 'er'], answerIndex: 0, hint1: 'interesting は長い単語だから er をつけずに前に単語を置くよ！', hint2: 'than がある比較級だから more だね。', explanation: 'その通り！more interesting です。' },
        { id: 'eng-06-q4', prompt: '「私はすべてのスポーツの中で野球が一番好きです。」の（　）に入る語は？\nI like baseball the (　) of all sports.', choices: ['good', 'better', 'best', 'well'], answerIndex: 2, hint1: 'good / well の最上級（一番）は特別な形になるよ！', hint2: 'ベスト（best）を選ぼう！', explanation: '正解！the best です。' },
        { id: 'eng-06-q5', prompt: '「このバッグはあのバッグと同じくらい大きい。」の（　）に入る語は？\nThis bag is (　) big as that one.', choices: ['so', 'as', 'more', 'than'], answerIndex: 1, hint1: '「同じくらい〜」は as 〜 as のサンドイッチだよ！', hint2: 'as big as にしよう。', explanation: '大正解！as big as です。' },
        { id: 'eng-06-q6', prompt: '「この箱はあれより大きいです。」の（　）に入る語は？\nThis box is (　) than that one.', choices: ['big', 'biger', 'bigger', 'biggest'], answerIndex: 2, hint1: 'big の比較級は、最後の g をもう1つ重ねて er をつけるよ！', hint2: 'bigger だね！', explanation: 'バッチリ！bigger です。' },
        { id: 'eng-06-q7', prompt: '「この川は世界で一番長い。」の（　）に入る語は？\nThis river is the longest (　) the world.', choices: ['of', 'in', 'than', 'at'], answerIndex: 1, hint1: '「世界の中で（場所・範囲）」のときは of と in のどっちかな？', hint2: '場所やグループ（the world / Japan / my class）は in だよ！', explanation: 'その通り！in the world です。' },
        { id: 'eng-06-q8', prompt: '「あなたは猫と犬のどちらが好きですか？」の（　）に入る語は？\nWhich do you like (　), cats or dogs?', choices: ['good', 'better', 'best', 'most'], answerIndex: 1, hint1: '猫と犬の「2つ」を比べているよ！', hint2: '2つの比較だから good の比較級 better を使おう！', explanation: '大正解！Which do you like better? です。' },
        { id: 'eng-06-q9', prompt: '「この本は3冊の中で一番人気がある。」の（　）に入る語は？\nThis book is the (　) popular of the three.', choices: ['more', 'most', 'very', 'much'], answerIndex: 1, hint1: 'popular は長い語、しかも the と of the three（3冊の中で1番）があるよ！', hint2: '最上級の most を選ぼう。', explanation: '正解！the most popular です。' },
        { id: 'eng-06-q10', prompt: '「春は冬よりあたたかい。」の（　）に入る語は？\nSpring is warmer (　) winter.', choices: ['as', 'in', 'of', 'than'], answerIndex: 3, hint1: '「〜より」と2つを比べるときにつなぐ言葉は？', hint2: 'than だね！', explanation: 'バッチリ！warmer than winter です。' }
      ]
    },
    {
      id: 'eng-07',
      title: '受け身（受動態：be＋過去分詞）の基本',
      subtitle: '「〜される・〜されている」を見抜くワザ',
      targetWeek: 7,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '主語が「モノ（本・車・言語）」のときは、「〜される」の受け身になりやすい！',
      formulaProcess: [
        '【公式】be動詞（am/is/are/was/were）＋ 過去分詞（＋ by 〜）',
        '① 「〜によって」は by を使う（by many people）',
        '② よく出る過去分詞：used, made, spoken, written, known'
      ],
      examTechnique: 'モノが主語で、be動詞の後ろに過去分詞があれば「〜される」と訳そう！',
      niigataTip: '「英語は世界中で話されている（is spoken）」など超定番の文が出題される！',
      steps: [
        {
          title: 'ステップ1：受け身は「be動詞 ＋ 過去分詞」',
          tutorText: '「この車は日本で作られている」のように、モノが主役のときは「be動詞＋過去分詞」を使うよ！',
          visualBox: 'This car is made in Japan.（日本で作られている）\nThis song is loved by everyone.（みんなに愛されている）',
          keyPoint: 'be動詞＋過去分詞 で「〜される」！',
          checkQuestion: '「英語はカナダで話されています」English ( ? ) spoken in Canada.',
          checkAnswer: 'is'
        },
        {
          title: 'ステップ2：よく出る「過去分詞」ベスト5',
          tutorText: '普通の動詞は -ed をつけるだけ。よく出る不規則な過去分詞だけ覚えよう！',
          visualBox: 'make → made（作られた）\nspeak → spoken（話される）\nwrite → written（書かれた）\nknow → known（知られている）\nsee → seen（見られる）',
          keyPoint: '過去形と同じもの（made/used）と、-nがつくもの（spoken/written）がある！',
          checkQuestion: 'write（書く）の過去分詞は？',
          checkAnswer: 'written'
        }
      ],
      questions: [
        { id: 'eng-07-q1', prompt: '「この部屋は毎日掃除されます。」の（　）に入る語は？\nThis room (　) cleaned every day.', choices: ['is', 'are', 'does', 'was'], answerIndex: 0, hint1: 'every day（毎日）だから現在形で、This room は1つだよ！', hint2: 'is cleaned で「掃除される」になるよ。', explanation: '大正解！is cleaned です。' },
        { id: 'eng-07-q2', prompt: '「この手紙はケンによって書かれました。」の（　）に入る語は？\nThis letter was written (　) Ken.', choices: ['in', 'to', 'by', 'at'], answerIndex: 2, hint1: '「〜によって」を表す前置詞は？', hint2: 'by Ken だよ！', explanation: 'バッチリ！by です。' },
        { id: 'eng-07-q3', prompt: '「英語はたくさんの国で話されています。」の（　）に入る語は？\nEnglish is (　) in many countries.', choices: ['speak', 'spoke', 'spoken', 'speaking'], answerIndex: 2, hint1: 'is ＋ 過去分詞 で受け身になるよ！speak の過去分詞は？', hint2: 'spoken だよ！', explanation: 'その通り！is spoken です。' },
        { id: 'eng-07-q4', prompt: '「この机は木で作られています。」の（　）に入る語は？\nThis desk is (　) of wood.', choices: ['make', 'making', 'made', 'makes'], answerIndex: 2, hint1: 'make の過去分詞は過去形と同じ形だよ！', hint2: 'made だね！', explanation: '正解！is made of で「〜で作られている」です。' },
        { id: 'eng-07-q5', prompt: '「その歌は若い人たちに知られています。」の（　）に入る語は？\nThe song is (　) to young people.', choices: ['know', 'knew', 'known', 'knowing'], answerIndex: 2, hint1: 'know の過去分詞（nがつく形）はどれ？', hint2: 'known だよ！', explanation: '大正解！is known to 〜 です。' },
        { id: 'eng-07-q6', prompt: '「これらの写真は昨日とられました。」の（　）に入る語は？\nThese pictures (　) taken yesterday.', choices: ['is', 'was', 'are', 'were'], answerIndex: 3, hint1: 'These pictures（複数の写真）＋ yesterday（過去）だよ！', hint2: '複数の過去形だから were を選ぼう！', explanation: 'バッチリ！were taken です。' },
        { id: 'eng-07-q7', prompt: '「このパソコンは使われていません。」の（　）に入る語は？\nThis computer (　) used.', choices: ['isn\'t', 'doesn\'t', 'didn\'t', 'aren\'t'], answerIndex: 0, hint1: '受け身（be動詞＋過去分詞）の否定は be動詞に not をつけるだけ！', hint2: 'isn\'t にしよう。', explanation: 'その通り！isn\'t used です。' },
        { id: 'eng-07-q8', prompt: '「この本は去年書かれましたか？」の（　）に入る語は？\n(　) this book written last year?', choices: ['Did', 'Does', 'Is', 'Was'], answerIndex: 3, hint1: 'last year（去年）の受け身の質問だよ！', hint2: 'be動詞の過去形 Was を先頭に出そう。', explanation: '正解！Was this book written 〜? です。' },
        { id: 'eng-07-q9', prompt: '「このゲームはみんなに愛されています。」の（　）に入る語は？\nThis game is (　) by everyone.', choices: ['love', 'loved', 'loving', 'loves'], answerIndex: 1, hint1: 'love の過去分詞は -d をつけるだけ！', hint2: 'loved だね。', explanation: '大正解！is loved です。' },
        { id: 'eng-07-q10', prompt: '「新潟のお米は多くの人に食べられています。」の（　）に入る語は？\nNiigata rice is (　) by many people.', choices: ['eat', 'ate', 'eaten', 'eating'], answerIndex: 2, hint1: 'eat（食べる）の過去分詞はどれ？', hint2: 'eaten だよ！', explanation: 'バッチリ！is eaten です。' }
      ]
    },
    {
      id: 'eng-08',
      title: '現在完了（have / has ＋ 過去分詞）の基本',
      subtitle: 'ずっと・もう・〜したことがある の3パターン',
      targetWeek: 8,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '一緒に出てくる合言葉（for / since / already / ever）を見れば意味が1発でわかる！',
      formulaProcess: [
        '【公式】have / has（1人のとき）＋ 過去分詞',
        '① ずっと〜している（継続）：for（〜の間）・since（〜から）',
        '② もう〜した（完了）：already（すでに）・yet（まだ？/まだ〜ない）',
        '③ 〜したことがある（経験）：ever（今まで）・never（一度も〜ない）・once / twice'
      ],
      examTechnique: '疑問文は Have / Has を先頭に、否定文は haven\'t / hasn\'t にするだけ！',
      niigataTip: 'for と since の使い分け、been to（行ったことがある）は頻出中の頻出！',
      steps: [
        {
          title: 'ステップ1：合言葉（サイン）で3つの意味を見分ける',
          tutorText: '形は全部「have ＋ 過去分詞」で同じ！後ろのサインで意味が変わるよ。',
          visualBox: 'for 3 years（3年間ずっと）\nalready（もう〜した） / yet（もう〜した？・まだ〜ない）\never / twice（〜したことがある）',
          keyPoint: 'for＝長さ（3 years）、since＝スタート（2020）！',
          checkQuestion: '「私は5年間ここに住んでいます」I have lived here ( ? ) five years.',
          checkAnswer: 'for'
        },
        {
          title: 'ステップ2：「行ったことがある」は have been to！',
          tutorText: 'go の過去分詞 gone ではなく、「been to（ビーントゥ）」を使うのが超重要ルールだよ！',
          visualBox: 'I have been to Kyoto twice.（京都に2回行ったことがある）',
          keyPoint: '「行ったことがある」は have been to！',
          checkQuestion: '「東京に行ったことがありますか？」Have you ever ( ? ) to Tokyo?',
          checkAnswer: 'been'
        }
      ],
      questions: [
        { id: 'eng-08-q1', prompt: '「私は3年間、英語を勉強しています。」の（　）に入る語は？\nI have (　) English for three years.', choices: ['study', 'studying', 'studied', 'studies'], answerIndex: 2, hint1: 'have ＋ 過去分詞 で現在完了になるよ！', hint2: 'study の過去分詞は studied だね。', explanation: '大正解！have studied です。' },
        { id: 'eng-08-q2', prompt: '「ケンは2020年から新潟に住んでいます。」の（　）に入る語は？\nKen has lived in Niigata (　) 2020.', choices: ['for', 'since', 'in', 'at'], answerIndex: 1, hint1: '「2020年から（スタート地点）」を表す言葉は？', hint2: 'since だよ！（長さなら for）', explanation: 'バッチリ！since 2020 です。' },
        { id: 'eng-08-q3', prompt: '「あなたは北海道へ行ったことがありますか？」の（　）に入る語は？\nHave you ever (　) to Hokkaido?', choices: ['go', 'went', 'gone', 'been'], answerIndex: 3, hint1: '「〜へ行ったことがある」は have been to を使うよ！', hint2: 'been を選ぼう！', explanation: 'その通り！Have you ever been to 〜? です。' },
        { id: 'eng-08-q4', prompt: '「私はもう宿題を終えました。」の（　）に入る語は？\nI have (　) finished my homework.', choices: ['yet', 'ever', 'already', 'for'], answerIndex: 2, hint1: '普通の文で「すでに・もう」と言うときは？', hint2: 'already だよ！（yet は疑問文・否定文の最後）', explanation: '正解！already です。' },
        { id: 'eng-08-q5', prompt: '「あなたはもう昼ごはんを食べましたか？」の（　）に入る語は？\nHave you eaten lunch (　)?', choices: ['already', 'yet', 'since', 'for'], answerIndex: 1, hint1: '疑問文の最後に置いて「もう〜しましたか？」を表す語は？', hint2: 'yet だよ！', explanation: '大正解！Have you 〜 yet? です。' },
        { id: 'eng-08-q6', prompt: '「トムは一度も納豆を食べたことがありません。」の（　）に入る語は？\nTom has (　) eaten natto.', choices: ['ever', 'never', 'yet', 'for'], answerIndex: 1, hint1: '「一度も〜ない」を表す強い否定の言葉は？', hint2: 'never だよ！', explanation: 'バッチリ！has never eaten です。' },
        { id: 'eng-08-q7', prompt: '「ユミは2時間ずっとテレビを見ています。」の（　）に入る語は？\nYumi (　) watched TV for two hours.', choices: ['have', 'has', 'is', 'did'], answerIndex: 1, hint1: '主語の Yumi は「1人」だよ！', hint2: '1人のときは have ではなく has を使おう。', explanation: 'その通り！Yumi has watched です。' },
        { id: 'eng-08-q8', prompt: '「どのくらいの間、ここに住んでいますか？」の（　）に入る語は？\nHow (　) have you lived here?', choices: ['many', 'much', 'long', 'old'], answerIndex: 2, hint1: '期間の「長さ」を聞く疑問詞セットだよ！', hint2: 'How long だね！', explanation: '正解！How long です。' },
        { id: 'eng-08-q9', prompt: '「私はまだその映画を見ていません。」の（　）に入る語は？\nI (　) seen the movie yet.', choices: ['don\'t', 'didn\'t', 'haven\'t', 'isn\'t'], answerIndex: 2, hint1: '現在完了（have＋過去分詞）の否定文だよ！', hint2: 'have ＋ not ＝ haven\'t にしよう。', explanation: '大正解！haven\'t seen です。' },
        { id: 'eng-08-q10', prompt: '「私は1回、佐渡へ行ったことがあります。」の（　）に入る語は？\nI have been to Sado (　).', choices: ['one', 'once', 'first', 'a'], answerIndex: 1, hint1: '「1回（1度）」を表す特別な英単語は？', hint2: 'once（ワンス）だよ！（2回は twice）', explanation: 'バッチリ！once です。' }
      ]
    },
    {
      id: 'eng-09',
      title: '接続詞・関係代名詞・後置修飾の基本',
      subtitle: '文と文をつなぐ＆後ろから名詞を説明するルール',
      targetWeek: 9,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '関係代名詞（who / which / that）は「後ろから前の名詞に矢印（←）をかける」だけ！',
      formulaProcess: [
        '① 接続詞：when（〜とき）・if（もし〜なら）・because（〜だから）・that（〜ということ）',
        '② 関係代名詞（主格）：人 ＋ who ＋ 動詞 ／ モノ ＋ which(that) ＋ 動詞',
        '③ 分詞の修飾：名詞 ＋ 〜ing（〜している◯◯）／ 名詞 ＋ 過去分詞（〜された◯◯）'
      ],
      examTechnique: '先行詞（すぐ前の名詞）が「人」なら who、「モノ・動物」なら which（または that）！',
      niigataTip: '接続詞（when/if/because）と関係代名詞は長文読解・英作文で毎年必ず出る！',
      steps: [
        {
          title: 'ステップ1：文をつなぐ4つの接続詞',
          tutorText: 'when（〜するとき）、if（もし〜なら）、because（なぜなら〜だから）、I think that（私は〜だと思う）を覚えよう！',
          visualBox: 'When I got home, I studied.（家に帰ったとき、勉強した）\nI think (that) it is good.（それは良いと思う）',
          keyPoint: 'if と when の中では未来のことでも「現在形」にするのがルール！',
          checkQuestion: '「もし明日晴れなら」If it ( ? ) sunny tomorrow',
          checkAnswer: 'is（未来でも will を使わず現在形！）'
        },
        {
          title: 'ステップ2：関係代名詞は「人ならwho、モノならwhich」',
          tutorText: '「サッカーをしている少年」＝ the boy who plays soccer。後ろから前の言葉を説明するよ！',
          visualBox: 'the boy [who plays soccer]（サッカーをする少年）\na book [which was written by Ken]（ケンによって書かれた本）',
          keyPoint: 'すぐ前の名詞が 人→who、モノ→which！',
          checkQuestion: 'a girl (who / which) likes music どっち？',
          checkAnswer: 'who（girl＝人だから！）'
        }
      ],
      questions: [
        { id: 'eng-09-q1', prompt: '「私が部屋に入ったとき、妹は寝ていました。」の（　）に入る語は？\n(　) I entered the room, my sister was sleeping.', choices: ['When', 'Who', 'Where', 'Which'], answerIndex: 0, hint1: '「〜したとき」を表す接続詞だよ！', hint2: 'When だね！', explanation: '大正解！When です。' },
        { id: 'eng-09-q2', prompt: '「もし明日晴れなら、公園へ行きます。」の（　）に入る語は？\n(　) it is sunny tomorrow, I will go to the park.', choices: ['Because', 'If', 'So', 'But'], answerIndex: 1, hint1: '「もし〜なら」を表す接続詞だよ！', hint2: 'If だね！', explanation: 'バッチリ！If です。' },
        { id: 'eng-09-q3', prompt: '「私は明日雨が降ると思います。」の（　）に入る語は？\nI think (　) it will rain tomorrow.', choices: ['who', 'that', 'where', 'when'], answerIndex: 1, hint1: 'I think ＋「〜ということ」をつなぐ言葉だよ！', hint2: 'that を使おう！', explanation: 'その通り！I think that 〜 です。' },
        { id: 'eng-09-q4', prompt: '「私は疲れていたので、早く寝ました。」の（　）に入る語は？\nI went to bed early (　) I was tired.', choices: ['if', 'when', 'because', 'and'], answerIndex: 2, hint1: '「なぜなら〜だから（理由）」をつなぐ言葉だよ！', hint2: 'because を選ぼう！', explanation: '正解！because です。' },
        { id: 'eng-09-q5', prompt: '「サッカーをしている少年」になるように（　）に入る語は？\nthe boy (　) plays soccer', choices: ['which', 'who', 'what', 'where'], answerIndex: 1, hint1: 'すぐ前の名詞 the boy は「人」だね！', hint2: '人のときは who を使おう！', explanation: '大正解！who です。' },
        { id: 'eng-09-q6', prompt: '「日本で作られた車」になるように（　）に入る語は？\na car (　) was made in Japan', choices: ['who', 'which', 'whose', 'whom'], answerIndex: 1, hint1: 'すぐ前の名詞 a car は「モノ」だね！', hint2: 'モノのときは which（または that）を使おう！', explanation: 'バッチリ！which です。' },
        { id: 'eng-09-q7', prompt: '「ピアノをひいている女の子（分詞の修飾）」になるように（　）に入る語は？\nthe girl (　) the piano', choices: ['play', 'played', 'playing', 'plays'], answerIndex: 2, hint1: '「〜している〇〇」は、動詞に -ing をつけて名詞の後ろに置くよ！', hint2: 'playing だね！', explanation: 'その通り！the girl playing the piano です。' },
        { id: 'eng-09-q8', prompt: '「英語で書かれた本（分詞の修飾）」になるように（　）に入る語は？\na book (　) in English', choices: ['write', 'writing', 'written', 'wrote'], answerIndex: 2, hint1: '本は自分で書くのではなく「書かれる（受け身）」から過去分詞を使うよ！', hint2: 'write の過去分詞は written だね！', explanation: 'お見事！a book written in English です。' },
        { id: 'eng-09-q9', prompt: '「もし明日雨が降れば、私は家にいます。」（ifの中の時制に注意！）\nIf it (　) tomorrow, I will stay home.', choices: ['rain', 'rains', 'will rain', 'rained'], answerIndex: 1, hint1: 'if の中では、tomorrow（明日）があっても will は使わずに「現在形」にするよ！', hint2: '主語が it（1つ）だから s をつけた rains にしよう！', explanation: '大正解！if の中は現在形なので rains です。' },
        { id: 'eng-09-q10', prompt: '「私たちが昨日会った先生」になるように（　）に入る語は？\nthe teacher (　) we met yesterday', choices: ['who', 'which', 'where', 'when'], answerIndex: 0, hint1: 'the teacher（先生）は「人」だね！', hint2: '人のときは who（または that）だよ。', explanation: 'バッチリ！who です。' }
      ]
    },
    {
      id: 'eng-10',
      title: '基本熟語・会話・長文宝探し',
      subtitle: 'よく出る熟語と長文の答えを見つけるワザ',
      targetWeek: 10,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '長文は「質問を先に読む → 同じ単語を探す → 前後1文を読む」の3ステップ！',
      formulaProcess: [
        '【熟語】be interested in（興味がある）・look forward to（楽しみに待つ）・good at（得意）',
        '【会話】Thank you → You\'re welcome / Sorry → That\'s OK / Let\'s 〜 → Sounds good!',
        '【長文】but（しかし）と so（だから）の後ろに一番大事な答えがくる！'
      ],
      examTechnique: '長文の単語が1つわからなくても止まらない！前後の知っている単語から意味を推測しよう。',
      niigataTip: '新潟県入試の長文・メール・会話問題は、質問のキーワードと同じ語を本文から探すだけで得点できる！',
      steps: [
        {
          title: 'ステップ1：入試に出る超基本熟語ベスト4',
          tutorText: 'これだけ知っていれば長文も英作文もバッチリな4つの熟語を覚えよう！',
          visualBox: '・be interested in（〜に興味がある）\n・be good at（〜が得意だ）\n・a lot of（たくさんの〜）\n・look at（〜を見る）',
          keyPoint: 'in / at / of の前置詞のセットで覚える！',
          checkQuestion: '「私は音楽に興味がある」I am interested ( ? ) music.',
          checkAnswer: 'in'
        },
        {
          title: 'ステップ2：長文は「質問から先に読む」',
          tutorText: '長い英語を最初から全部訳すと時間がなくなるよ。まず質問の What / Where / Who を見て、本文から同じ単語を宝探ししよう！',
          visualBox: '① 質問のキーワードに○\n② 本文から同じ単語をスキャン\n③ その前後1文をじっくり読む！',
          keyPoint: 'but（しかし）の後ろが筆者の言いたいこと！',
          checkQuestion: 'メールで「差出人（書いた人）」を表す英語は From と To どっち？',
          checkAnswer: 'From'
        }
      ],
      questions: [
        { id: 'eng-10-q1', prompt: '「私は日本の歴史に興味があります。」の（　）に入る語は？\nI am interested (　) Japanese history.', choices: ['at', 'on', 'in', 'to'], answerIndex: 2, hint1: '「〜に興味がある」は be interested ( ? ) だよ！', hint2: 'in だよ！', explanation: '大正解！be interested in 〜 です。' },
        { id: 'eng-10-q2', prompt: '「ケンはサッカーが得意です。」の（　）に入る語は？\nKen is good (　) soccer.', choices: ['in', 'at', 'on', 'for'], answerIndex: 1, hint1: '「〜が得意だ・じょうずだ」は be good ( ? ) だよ！', hint2: 'at だよ！', explanation: 'バッチリ！be good at 〜 です。' },
        { id: 'eng-10-q3', prompt: '「Thank you very much!（ありがとう！）」への返事として自然なものは？', choices: ['You\'re welcome.', 'I\'m sorry.', 'See you.', 'Excuse me.'], answerIndex: 0, hint1: '「どういたしまして」を英語で言うと？', hint2: 'You\'re welcome. だね！', explanation: 'その通り！You\'re welcome. です。' },
        { id: 'eng-10-q4', prompt: '「Let\'s go to the park!（公園へ行こうよ！）」への賛成の返事は？', choices: ['That\'s too bad.', 'Sounds good!', 'I don\'t know.', 'No, thank you.'], answerIndex: 1, hint1: '「いいね！賛成！」という明るい返事を探そう。', hint2: 'Sounds good!（よさそうだね！）だよ！', explanation: '正解！Sounds good! です。' },
        { id: 'eng-10-q5', prompt: '次の文を読んで質問に答えよう。\n\"Yumi likes apples, but she doesn\'t like oranges.\"\n質問：Does Yumi like oranges?', choices: ['Yes, she does.', 'No, she doesn\'t.', 'Yes, she is.', 'No, she isn\'t.'], answerIndex: 1, hint1: 'but の後ろに doesn\'t like oranges と書いてあるよ！', hint2: 'Does で聞かれているから No, she doesn\'t. だね。', explanation: '大正解！No, she doesn\'t. です。' },
        { id: 'eng-10-q6', prompt: '次のメールを読んで答えよう。\nFrom: Tom / To: Ken\n\"I will visit Kyoto next Friday!\"\n質問：Who will visit Kyoto?', choices: ['Ken', 'Tom', 'Yumi', 'Kyoto'], answerIndex: 1, hint1: '本文の「I」はこのメールを書いた人（From:）だよ！', hint2: 'From: Tom だからトムだね！', explanation: 'バッチリ！Tom です。' },
        { id: 'eng-10-q7', prompt: '「私はたくさんの本を持っています。」の（　）に入る語は？\nI have a (　) of books.', choices: ['many', 'much', 'lot', 'few'], answerIndex: 2, hint1: '「たくさんの〜」を表す3語のセット a ( ? ) of だよ！', hint2: 'a lot of だね！', explanation: 'その通り！a lot of です。' },
        { id: 'eng-10-q8', prompt: '「黒板を見てください。」の（　）に入る語は？\nPlease look (　) the blackboard.', choices: ['in', 'on', 'at', 'to'], answerIndex: 2, hint1: '「〜を見る」は look ( ? ) だよ！', hint2: 'look at だね！', explanation: '正解！look at です。' },
        { id: 'eng-10-q9', prompt: '次の短い文章から正しい内容を選ぼう。\n\"Ken went to Sado by ship last Sunday. He ate delicious fish there.\"\n質問：How did Ken go to Sado?', choices: ['By train.', 'By bus.', 'By ship.', 'By bike.'], answerIndex: 2, hint1: 'How（どうやって・何に乗って）go to Sado を探そう！', hint2: '文の中に「by ship（船で）」と書いてあるよ！', explanation: '大正解！By ship. です。' },
        { id: 'eng-10-q10', prompt: '「すみません、駅はどこですか？」の（　）に入る語は？\nExcuse (　), where is the station?', choices: ['I', 'my', 'me', 'mine'], answerIndex: 2, hint1: '「すみません」と声をかけるときの定番フレーズだよ！', hint2: 'Excuse me. だね！', explanation: '完璧！Excuse me. です。これで英語100問コンプリート！' }
      ]
    }
  ]
};
