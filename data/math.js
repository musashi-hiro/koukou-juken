window.CURRICULUM_DATA = window.CURRICULUM_DATA || {};
window.CURRICULUM_DATA.math = {
  id: 'math',
  name: '数学',
  icon: '📐',
  color: '#60A5FA',
  goalNote: '新潟県公立入試の数学は、全範囲の基礎・計算・小問だけで大きな得点源！応用問題はやらずに基礎100問を完璧にしよう。',
  targetScore: 60,
  units: [
    {
      id: 'math-01',
      title: '正負（せいふ）の数の計算',
      subtitle: 'プラスとマイナスの符号ルールを10問でマスター',
      targetWeek: 1,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'まず「＋か－か（符号）」だけ決めて、次に数字を計算しよう。',
      formulaProcess: [
        '【ルール】－（－○）＝ ＋○ に変身！',
        '① たし算・ひき算は「おこづかい(＋)」と「おかいもの(－)」で考える',
        '② かけ算・わり算は「－の個数（偶数なら＋、奇数なら－）」で符号を決める'
      ],
      examTechnique: '式を見たら最初に「－（－」と「かけ算・わり算の－の数」に印をつけよう。',
      niigataTip: '大問1の(1)(2)で毎年必ず出題される超重要ポイント！',
      steps: [
        {
          title: 'ステップ1：たし算・ひき算は「おこづかい(＋)」と「おかいもの(－)」',
          tutorText: '＋は「もらうお金」、－は「はらうお金」と考えよう。－（－）が並んだら「＋」に変身するよ！',
          visualBox: '同じ符号 → 合体！（－3）＋（－5）＝ －8\nちがう符号 → 強い方の勝ち！（＋3）＋（－8）＝ －5\n－（－5） → ＋5 に変身！',
          keyPoint: 'ちがう符号は引き算して「強い方の符号」！',
          checkQuestion: '（－4）＋（＋7）はいくつ？',
          checkAnswer: '＋3'
        },
        {
          title: 'ステップ2：かけ算・わり算は「マイナスの数」を数える',
          tutorText: 'マイナスが偶数個（2こ・4こ）なら答えは＋、奇数個（1こ・3こ）なら答えは－だよ！',
          visualBox: '（－3）×（－4）＝ ＋12（マイナス2こ→＋）\n（－12）÷ 3 ＝ －4（マイナス1こ→－）',
          keyPoint: 'まず符号！次に数字を計算しよう。',
          checkQuestion: '（－2）×（－5）はいくつ？',
          checkAnswer: '＋10'
        }
      ],
      questions: [
        { id: 'math-01-q1', prompt: '次の計算をしなさい。\n（－6）＋（＋10）', choices: ['－4', '＋4', '＋16', '－16'], answerIndex: 1, hint1: '－6と＋10ではどっちが強いかな？', hint2: '＋10の方が4つ強いから「＋4」だよ。', explanation: '大正解！＋10の方が4つ大きいので ＋4 です。' },
        { id: 'math-01-q2', prompt: '次の計算をしなさい。\n4 －（－7）', choices: ['－3', '3', '－11', '11'], answerIndex: 3, hint1: '「－（－7）」は「＋7」に変身するよ！', hint2: '4 ＋ 7 を計算しよう。', explanation: 'バッチリ！－（－7）＝＋7 なので 4＋7＝11 です。' },
        { id: 'math-01-q3', prompt: '次の計算をしなさい。\n（－5）×（－3）', choices: ['15', '－15', '8', '－8'], answerIndex: 0, hint1: '式の中にマイナスは何こあるかな？', hint2: 'マイナス2こで＋、5×3＝15 だよ。', explanation: 'その通り！マイナスが2こでプラス、5×3＝15 です。' },
        { id: 'math-01-q4', prompt: '次の計算をしなさい。\n（－18）÷ 6', choices: ['3', '－12', '－3', '12'], answerIndex: 2, hint1: 'マイナスは1こだけだね。', hint2: '答えは「－」、あとは 18÷6 を計算！', explanation: '正解！マイナス1こで「－」、18÷6＝3 で －3 です。' },
        { id: 'math-01-q5', prompt: '次の計算をしなさい。\n（－2）²', choices: ['－4', '4', '－2', '2'], answerIndex: 1, hint1: 'カッコごと2回かけるよ！', hint2: '（－2）×（－2）を計算しよう。', explanation: '大正解！（－2）×（－2）＝ 4 です。' },
        { id: 'math-01-q6', prompt: '次の計算をしなさい。\n（－7）＋（－5）', choices: ['－2', '2', '－12', '12'], answerIndex: 2, hint1: '7円はらう＋5円はらう＝合計いくら？', hint2: '同じチーム同士だから数字をたして「－」をつけるよ！', explanation: 'バッチリ！同じマイナス同士の合体で －12 です。' },
        { id: 'math-01-q7', prompt: '次の計算をしなさい。\n－3 ＋ 8 － 2', choices: ['3', '－3', '7', '－7'], answerIndex: 0, hint1: 'プラスは8、マイナスは3と2で合計5だよ。', hint2: '8 － 5 を計算しよう！', explanation: '正解！－3－2＝－5、－5＋8＝3 です。' },
        { id: 'math-01-q8', prompt: '次の計算をしなさい。\n（－4）× 3', choices: ['12', '－12', '－1', '1'], answerIndex: 1, hint1: 'マイナスは1こだけだね。', hint2: '－（4×3）を計算しよう！', explanation: 'その通り！マイナスが1こなので －12 です。' },
        { id: 'math-01-q9', prompt: '次の計算をしなさい。\n（－24）÷（－4）', choices: ['－6', '6', '－20', '20'], answerIndex: 1, hint1: 'マイナスが2こあるわり算だよ！', hint2: 'マイナス2こで「＋」、24÷4＝6 だよ。', explanation: '大正解！マイナス2こでプラスに変身、24÷4＝6 です。' },
        { id: 'math-01-q10', prompt: '次の計算をしなさい。\n2 ＋ 3 ×（－4）', choices: ['－20', '20', '－10', '10'], answerIndex: 2, hint1: 'たし算より「かけ算（3×－4）」を先に計算するよ！', hint2: '3×（－4）＝－12 だから、2 － 12 を計算しよう。', explanation: 'お見事！かけ算を先にやって 2＋(－12)＝－10 が正解です。' }
      ]
    },
    {
      id: 'math-02',
      title: '文字式（もじしき）のルールと計算',
      subtitle: '×をかくして、同じ文字チームをまとめよう',
      targetWeek: 2,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'xのチームと数字のチームを色で分けて考えよう。',
      formulaProcess: [
        '【ルール】×はかくす・数字が前・1はかくす',
        '【公式】分配法則：a(b ＋ c) ＝ ab ＋ ac',
        '同じ文字（同類項）同士だけたし算・ひき算できる'
      ],
      examTechnique: '－(2a － 4) のようにカッコの前が「－」なら、中身の符号をぜんぶ逆にする！',
      niigataTip: '文字式の計算は毎年大問1で出題！符号ミスをゼロにしよう。',
      steps: [
        {
          title: 'ステップ1：文字式の3大ルール',
          tutorText: '×は書かない、数字は文字の前、1×x の「1」は書かないのがルールだよ！',
          visualBox: 'a × b ＝ ab\nx × 5 ＝ 5x\n1 × x ＝ x（－1×x ＝ －x）',
          keyPoint: '数字→文字の順番に並べる！',
          checkQuestion: 'y ×（－3）は？',
          checkAnswer: '－3y'
        },
        {
          title: 'ステップ2：同じ文字チームだけ合体（同類項）',
          tutorText: '3x と 2x は同じxチームだから 5x にできるけど、xと数字は合体できないよ！',
          visualBox: '3x ＋ 4 ＋ 2x － 1 ＝ 5x ＋ 3（ここでストップ！）',
          keyPoint: 'ちがう文字や数字とは合体しない！',
          checkQuestion: '4a ＋ 2 ＋ a は？',
          checkAnswer: '5a ＋ 2'
        }
      ],
      questions: [
        { id: 'math-02-q1', prompt: '文字式のルールで表しなさい。\nx × 7', choices: ['x7', '7x', '7＋x', 'x/7'], answerIndex: 1, hint1: '数字を前に、×をかくすよ！', hint2: '7のうしろにxをくっつけよう。', explanation: '大正解！数字が前で「7x」です。' },
        { id: 'math-02-q2', prompt: '次の計算をしなさい。\n3x ＋ 5 ＋ 2x － 1', choices: ['5x ＋ 4', '9x', '5x ＋ 6', '6x ＋ 4'], answerIndex: 0, hint1: 'xチーム（3x＋2x）と数字チーム（5－1）に分けよう。', hint2: '5x と ＋4 ができるね！', explanation: 'バッチリ！同じチーム同士をまとめて 5x＋4 です。' },
        { id: 'math-02-q3', prompt: 'カッコをはずして計算しなさい。\n3(2x ＋ 4)', choices: ['6x ＋ 4', '5x ＋ 7', '6x ＋ 12', '2x ＋ 12'], answerIndex: 2, hint1: '外の「3」を 2x と ＋4 の両方にかけるよ！', hint2: '3×2x＝6x、3×4＝12 だよ。', explanation: 'その通り！両方にかけて 6x＋12 です。' },
        { id: 'math-02-q4', prompt: '次の計算をしなさい。\n(5a ＋ 3) － (2a － 4)', choices: ['3a － 1', '3a ＋ 7', '7a － 1', '3a － 7'], answerIndex: 1, hint1: '後ろのカッコの前に「－」があるから符号が逆になるよ！', hint2: '－2a ＋ 4 になるから、5a－2a と 3＋4 を計算！', explanation: 'お見事！－(－4)＝＋4 に変えて 3a＋7 です。' },
        { id: 'math-02-q5', prompt: '文字式のルールで表しなさい。\nx ×（－4）', choices: ['x－4', '－4x', '4x', '－x4'], answerIndex: 1, hint1: '数字の－4を前に出そう！', hint2: '－4 のうしろに x をつけるよ。', explanation: '正解！－4x です。' },
        { id: 'math-02-q6', prompt: '文字式のルールで表しなさい。\na ÷ 5', choices: ['5a', 'a/5', '5/a', 'a－5'], answerIndex: 1, hint1: 'わり算「÷」は分数にするのがルールだよ！', hint2: 'わる数（5）が分母（下）にくるよ。', explanation: '大正解！÷5 は 5分のa（a/5）と表します。' },
        { id: 'math-02-q7', prompt: 'x ＝ 3 のとき、2x ＋ 1 の値（あたい）はいくつ？', choices: ['6', '7', '24', '5'], answerIndex: 1, hint1: '2x は「2 × x」のことだよ。x に 3 を入れよう！', hint2: '2 × 3 ＋ 1 を計算しよう！', explanation: 'バッチリ！2×3＋1＝7 です。' },
        { id: 'math-02-q8', prompt: '次の計算をしなさい。\n6a － 4a', choices: ['2', '2a', '10a', '2a²'], answerIndex: 1, hint1: 'りんご6個－りんご4個＝りんご何個？', hint2: '6－4＝2 に文字 a をつけるだけ！', explanation: '正解！a同士のひき算で 2a です。' },
        { id: 'math-02-q9', prompt: '次の計算をしなさい。\n4(x － 2) ＋ 3', choices: ['4x － 5', '4x ＋ 1', '4x － 11', '4x － 8'], answerIndex: 0, hint1: 'まず 4(x－2) のカッコをはずすと 4x－8 になるよ。', hint2: '4x － 8 ＋ 3 を計算しよう！', explanation: 'その通り！－8＋3＝－5 なので 4x－5 です。' },
        { id: 'math-02-q10', prompt: '次の計算をしなさい。\n(12x ＋ 8) ÷ 4', choices: ['3x ＋ 8', '12x ＋ 2', '3x ＋ 2', '8x ＋ 4'], answerIndex: 2, hint1: '12x と 8 の「両方」を 4 でわるよ！', hint2: '12÷4＝3、8÷4＝2 だね。', explanation: '大正解！両方を4でわって 3x＋2 です。' }
      ]
    },
    {
      id: 'math-03',
      title: '一次方程式（いちじほうていしき）の解き方',
      subtitle: '「移項（橋をわたると符号チェンジ）」でxを求めよう',
      targetWeek: 3,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '＝を真ん中の橋にして、左にx、右に数字を集めよう！',
      formulaProcess: [
        '① xのチームは左、数字だけのチームは右へお引っ越し（移項）',
        '② ＝の橋をわたるときは符号（＋と－）を逆にする！',
        '③ 最後に x の前の数字で両辺をわる'
      ],
      examTechnique: '小数や分数があったら、最初に10倍や分母の数をかけて整数にすると超ラク！',
      niigataTip: '一次方程式は毎年出る基本問題！確実に得点しよう。',
      steps: [
        {
          title: 'ステップ1：移項＝「橋をわたると符号チェンジ！」',
          tutorText: '＝をまたいで反対側へ動くとき、＋は－に、－は＋に変身するよ！',
          visualBox: 'x ＋ 3 ＝ 10\n→ ＋3が右へお引っ越し → x ＝ 10 － 3 ＝ 7',
          keyPoint: '＝をこえたら＋と－をひっくり返す！',
          checkQuestion: 'x － 4 ＝ 6 のとき、xは？',
          checkAnswer: '10（6＋4）'
        },
        {
          title: 'ステップ2：最後はxの前の数字でわる',
          tutorText: '3x ＝ 12 になったら、両方を 3 でわって x ＝ 4 にしよう！',
          visualBox: '3x ＝ 12 → x ＝ 12 ÷ 3 ＝ 4',
          keyPoint: 'x の前の数字を分母にしてわる！',
          checkQuestion: '5x ＝ 20 のとき、xは？',
          checkAnswer: '4'
        }
      ],
      questions: [
        { id: 'math-03-q1', prompt: '次の方程式を解きなさい。\nx ＋ 6 ＝ 11', choices: ['x ＝ 5', 'x ＝ 17', 'x ＝ －5', 'x ＝ 6'], answerIndex: 0, hint1: '＋6を右へ移項すると「－6」になるよ。', hint2: '11 － 6 を計算しよう！', explanation: '大正解！x ＝ 11－6 ＝ 5 です。' },
        { id: 'math-03-q2', prompt: '次の方程式を解きなさい。\n3x ＝ 18', choices: ['x ＝ 15', 'x ＝ 6', 'x ＝ 21', 'x ＝ 54'], answerIndex: 1, hint1: '3 × x ＝ 18 という意味だよ。', hint2: '両方を 3 でわろう！18 ÷ 3 ＝ ？', explanation: 'バッチリ！18÷3＝6 なので x＝6 です。' },
        { id: 'math-03-q3', prompt: '次の方程式を解きなさい。\n4x － 3 ＝ 2x ＋ 7', choices: ['x ＝ 2', 'x ＝ 5', 'x ＝ 4', 'x ＝ 10'], answerIndex: 1, hint1: '左にx（4x－2x）、右に数字（7＋3）を集めよう！', hint2: '2x ＝ 10 になるから、両方を2でわろう。', explanation: 'その通り！2x＝10 から x＝5 です。' },
        { id: 'math-03-q4', prompt: '次の方程式を解きなさい。\n2(x － 3) ＝ 10', choices: ['x ＝ 2', 'x ＝ 5', 'x ＝ 8', 'x ＝ 7'], answerIndex: 2, hint1: 'まずカッコをはずすと 2x － 6 ＝ 10 になるよ。', hint2: '－6を右へ移項して 2x ＝ 16 → x ＝ ？', explanation: 'パーフェクト！2x＝16 で x＝8 です。' },
        { id: 'math-03-q5', prompt: '次の方程式を解きなさい。\nx － 5 ＝ 9', choices: ['x ＝ 4', 'x ＝ －4', 'x ＝ 14', 'x ＝ －14'], answerIndex: 2, hint1: '－5を右へ移項すると＋5になるよ！', hint2: '9 ＋ 5 を計算しよう。', explanation: '大正解！x ＝ 9＋5 ＝ 14 です。' },
        { id: 'math-03-q6', prompt: '次の方程式を解きなさい。\n5x ＋ 2 ＝ 17', choices: ['x ＝ 3', 'x ＝ 4', 'x ＝ 15', 'x ＝ 19'], answerIndex: 0, hint1: 'まず＋2を右へ移項して 5x ＝ 17－2 にしよう。', hint2: '5x ＝ 15 だから、15 ÷ 5 を計算しよう！', explanation: '正解！5x＝15 なので x＝3 です。' },
        { id: 'math-03-q7', prompt: '次の方程式を解きなさい。\n－2x ＝ 10', choices: ['x ＝ 5', 'x ＝ －5', 'x ＝ 8', 'x ＝ 12'], answerIndex: 1, hint1: '両方を「－2」でわるよ！', hint2: '10 ÷（－2）はマイナスが1こだね。', explanation: 'バッチリ！マイナス1こなので x＝－5 です。' },
        { id: 'math-03-q8', prompt: '次の方程式を解きなさい。\n0.3x ＝ 1.2', choices: ['x ＝ 4', 'x ＝ 0.4', 'x ＝ 40', 'x ＝ 9'], answerIndex: 0, hint1: '小数がじゃまなときは、両方を「10倍」しよう！', hint2: '3x ＝ 12 になるから、12 ÷ 3 を計算！', explanation: '大正解！10倍して 3x＝12 → x＝4 です。' },
        { id: 'math-03-q9', prompt: '比例式 x ： 4 ＝ 6 ： 8 のとき、x はいくつ？', choices: ['2', '3', '4', '12'], answerIndex: 1, hint1: '「外側どうし＝内側どうし」でかけ算するよ！', hint2: '8 × x ＝ 4 × 6 → 8x ＝ 24 だよ！', explanation: 'その通り！8x＝24 より x＝3 です。' },
        { id: 'math-03-q10', prompt: '次の方程式を解きなさい。\nx / 3 ＝ 5', choices: ['x ＝ 8', 'x ＝ 2', 'x ＝ 15', 'x ＝ 5/3'], answerIndex: 2, hint1: '分母の「3」を消すために、両方に「3」をかけよう！', hint2: 'x ＝ 5 × 3 になるよ！', explanation: '完璧！両辺を3倍して x＝15 です。' }
      ]
    },
    {
      id: 'math-04',
      title: '連立方程式（れんりつほうていしき）の基本',
      subtitle: '加減法（たし算・ひき算）で1文字消そう',
      targetWeek: 4,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '2つの式を見て「どっちの文字が消しやすいか」だけ最初に決めよう！',
      formulaProcess: [
        '① x か y の前の数字をそろえる（ちがえば何倍かする）',
        '② 符号が逆なら「たし算」、同じなら「ひき算」で1文字消す',
        '③ 出た答えを簡単な方の式に代入してもう1つを出す'
      ],
      examTechnique: '答えを出したら、もとの式に入れて合っているか10秒で確かめよう！',
      niigataTip: '連立方程式の計算は大問1〜2の定番！基礎の加減法を完璧に。',
      steps: [
        {
          title: 'ステップ1：加減法「符号が逆ならたす、同じならひく」',
          tutorText: '＋y と －y みたいに符号が逆なら、縦にそのまま足すと y が消えるよ！',
          visualBox: '  x ＋ y ＝ 7\n＋) x － y ＝ 3\n─────────\n  2x     ＝ 10 → x ＝ 5！',
          keyPoint: '同じ符号はひき算、ちがう符号はたし算！',
          checkQuestion: 'x ＋ y ＝ 7 で x＝5 なら、yは？',
          checkAnswer: '2'
        },
        {
          title: 'ステップ2：数字がそろっていないときは「何倍か」する',
          tutorText: 'どちらかの式を2倍・3倍して、x か y の数字をそろえてから消そう！',
          visualBox: 'y と 2y → 上の式をぜんぶ「2倍」して 2y にそろえる！',
          keyPoint: '1つの文字だけでなく、右側の数字も全部2倍するのを忘れずに！',
          checkQuestion: 'x ＋ y ＝ 5 の両辺を2倍すると？',
          checkAnswer: '2x ＋ 2y ＝ 10'
        }
      ],
      questions: [
        { id: 'math-04-q1', prompt: '次の連立方程式を解きなさい。\n  x ＋ y ＝ 9\n  x － y ＝ 1', choices: ['x ＝ 5, y ＝ 4', 'x ＝ 4, y ＝ 5', 'x ＝ 6, y ＝ 3', 'x ＝ 7, y ＝ 2'], answerIndex: 0, hint1: '上の式と下の式をそのまま足すと y が消えるよ！', hint2: '2x ＝ 10 → x ＝ 5。あとは 5＋y＝9 を計算！', explanation: '大正解！x＝5, y＝4 です。' },
        { id: 'math-04-q2', prompt: '次の連立方程式を解きなさい。\n  2x ＋ y ＝ 11\n   x ＋ y ＝ 7', choices: ['x ＝ 3, y ＝ 4', 'x ＝ 4, y ＝ 3', 'x ＝ 5, y ＝ 2', 'x ＝ 2, y ＝ 5'], answerIndex: 1, hint1: 'どちらも ＋y だから「上の式 － 下の式」をしよう！', hint2: '2x－x ＝ 11－7 → x ＝ 4 だよ！', explanation: 'バッチリ！ひき算して x＝4, y＝3 です。' },
        { id: 'math-04-q3', prompt: '次の連立方程式を解きなさい。（代入法）\n  y ＝ 2x\n  x ＋ y ＝ 9', choices: ['x ＝ 2, y ＝ 4', 'x ＝ 4, y ＝ 5', 'x ＝ 3, y ＝ 6', 'x ＝ 1, y ＝ 8'], answerIndex: 2, hint1: 'y は「2x」と同じだから、下の式の y を 2x に変えよう！', hint2: 'x ＋ 2x ＝ 9 → 3x ＝ 9 → x ＝ 3 だよ！', explanation: 'その通り！x＝3, y＝6 です。' },
        { id: 'math-04-q4', prompt: '次の連立方程式を解きなさい。\n   x ＋ 2y ＝ 10\n  2x －  y ＝ 5', choices: ['x ＝ 2, y ＝ 4', 'x ＝ 3, y ＝ 1', 'x ＝ 5, y ＝ 2', 'x ＝ 4, y ＝ 3'], answerIndex: 3, hint1: '下の式をぜんぶ「2倍」すると 4x － 2y ＝ 10 になるよ！', hint2: '上の式とたすと 5x ＝ 20 → x ＝ 4 だよ！', explanation: 'お見事！x＝4, y＝3 です。' },
        { id: 'math-04-q5', prompt: '次の連立方程式を解きなさい。\n  x ＋ y ＝ 8\n  x － y ＝ 2', choices: ['x ＝ 5, y ＝ 3', 'x ＝ 6, y ＝ 2', 'x ＝ 4, y ＝ 4', 'x ＝ 3, y ＝ 5'], answerIndex: 0, hint1: 'そのまま縦にたし算しよう！', hint2: '2x ＝ 10 → x ＝ 5 だよ。', explanation: 'バッチリ！x＝5, y＝3 です。' },
        { id: 'math-04-q6', prompt: '次の連立方程式を解きなさい。\n  3x ＋ y ＝ 10\n   x ＋ y ＝ 4', choices: ['x ＝ 3, y ＝ 1', 'x ＝ 2, y ＝ 4', 'x ＝ 1, y ＝ 3', 'x ＝ 4, y ＝ 0'], answerIndex: 0, hint1: '上の式から下の式をひくと y が消えるよ！', hint2: '2x ＝ 6 → x ＝ 3 だよ。', explanation: '大正解！x＝3, y＝1 です。' },
        { id: 'math-04-q7', prompt: '次の連立方程式を解きなさい。\n  x ＝ y ＋ 2\n  x ＋ y ＝ 10', choices: ['x ＝ 4, y ＝ 6', 'x ＝ 6, y ＝ 4', 'x ＝ 5, y ＝ 5', 'x ＝ 7, y ＝ 3'], answerIndex: 1, hint1: '下の式の x のところに「y＋2」を入れよう！', hint2: '(y＋2) ＋ y ＝ 10 → 2y ＝ 8 → y ＝ 4 だよ。', explanation: '正解！x＝6, y＝4 です。' },
        { id: 'math-04-q8', prompt: '次の連立方程式を解きなさい。\n  2x ＋ 3y ＝ 13\n  2x ＋  y ＝ 7', choices: ['x ＝ 3, y ＝ 1', 'x ＝ 2, y ＝ 3', 'x ＝ 1, y ＝ 5', 'x ＝ 4, y ＝ －1'], answerIndex: 1, hint1: '2x がそろっているから上から下をひこう！', hint2: '2y ＝ 6 → y ＝ 3 だよ！', explanation: 'その通り！y＝3, x＝2 です。' },
        { id: 'math-04-q9', prompt: '次の連立方程式を解きなさい。\n  x ＋ y ＝ 6\n  2x ＋ y ＝ 10', choices: ['x ＝ 4, y ＝ 2', 'x ＝ 2, y ＝ 4', 'x ＝ 3, y ＝ 3', 'x ＝ 5, y ＝ 1'], answerIndex: 0, hint1: '下の式から上の式をひくと、x ＝ 10－6 になるよ！', hint2: 'x ＝ 4 が出たら 4＋y＝6 で y を出そう。', explanation: 'バッチリ！x＝4, y＝2 です。' },
        { id: 'math-04-q10', prompt: '「x＝2, y＝3」が答えになる連立方程式はどれ？', choices: ['x＋y＝5 と x－y＝1', 'x＋y＝5 と 2x＋y＝7', 'x＋y＝6 と x－y＝－1', '2x＋y＝5 と x＋y＝4'], answerIndex: 1, hint1: 'x＝2、y＝3 を両方の式に入れて成り立つものを探そう！', hint2: '2＋3＝5 と 2(2)＋3＝7 は両方正しいね！', explanation: '大正解！代入して確かめる力がバッチリついたね！' }
      ]
    },
    {
      id: 'math-05',
      title: '比例・反比例と一次関数',
      subtitle: 'y ＝ ax ＋ b の「傾き」と「切片」を見ぬこう',
      targetWeek: 5,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'aは傾き（階段ののぼり方）、bは切片（y軸のスタート高さ）！',
      formulaProcess: [
        '【比例】y ＝ ax ／ 【反比例】y ＝ a / x（xy ＝ a）',
        '【一次関数】y ＝ ax ＋ b（a＝傾き・変化の割合、b＝切片）',
        '式の求め方：わかっている数字を y ＝ ax ＋ b にハメこむ！'
      ],
      examTechnique: '「変化の割合」と聞かれたら、一次関数ではそのまま「傾き a」を答えるだけ！',
      niigataTip: '一次関数の式を求める問題やグラフ読み取りは入試の大定番！',
      steps: [
        {
          title: 'ステップ1：比例（y＝ax）と反比例（y＝a/x）',
          tutorText: '比例は「x×a」、反比例は「x×y＝一定（決まった数）」だよ！',
          visualBox: '比例：y ＝ ax（原点を通る直線）\n反比例：y ＝ a/x（x×y＝a で覚えると超ラク！）',
          keyPoint: '反比例の a は「x × y」をかけ算するだけ！',
          checkQuestion: '反比例で x＝3 のとき y＝4 なら、a は？',
          checkAnswer: '12（3×4＝12）'
        },
        {
          title: 'ステップ2：一次関数 y ＝ ax ＋ b の正体',
          tutorText: 'aは右に1進んだときの上下（傾き）、bはy軸とぶつかる高さ（切片）だよ！',
          visualBox: 'y ＝ 2x ＋ 5 → 傾き 2、切片 5（点(0, 5)を通る）',
          keyPoint: 'y＝ax＋b に x と y を代入すれば式が求まる！',
          checkQuestion: 'y＝－3x＋4 の切片は？',
          checkAnswer: '4'
        }
      ],
      questions: [
        { id: 'math-05-q1', prompt: 'y は x に比例し、x＝3 のとき y＝12 です。比例の式はどれ？', choices: ['y ＝ 3x', 'y ＝ 4x', 'y ＝ 12/x', 'y ＝ x ＋ 9'], answerIndex: 1, hint1: 'y ＝ ax に x＝3, y＝12 を入れよう！', hint2: '12 ＝ 3a → a ＝ 4 だね。', explanation: '大正解！y＝4x です。' },
        { id: 'math-05-q2', prompt: 'y は x に反比例し、x＝2 のとき y＝6 です。反比例の式はどれ？', choices: ['y ＝ 3x', 'y ＝ 12/x', 'y ＝ 3/x', 'y ＝ 8/x'], answerIndex: 1, hint1: '反比例は x × y ＝ a だよ！', hint2: '2 × 6 ＝ 12 だから a＝12 だね。', explanation: 'バッチリ！y＝12/x です。' },
        { id: 'math-05-q3', prompt: '一次関数 y ＝ 3x － 2 で、x が 1 増えると y はいくつ増える（変化の割合）？', choices: ['－2', '1', '3', '5'], answerIndex: 2, hint1: '「xが1増えるとyがいくつ増えるか」＝「傾き a」のことだよ！', hint2: 'xの前の数字を見よう！', explanation: 'その通り！傾き（変化の割合）は 3 です。' },
        { id: 'math-05-q4', prompt: '傾きが 2 で、点(3, 11)を通る一次関数の式を求めなさい。', choices: ['y ＝ 2x ＋ 11', 'y ＝ 2x ＋ 3', 'y ＝ 2x ＋ 5', 'y ＝ 3x ＋ 2'], answerIndex: 2, hint1: 'y ＝ 2x ＋ b に x＝3, y＝11 を入れよう。', hint2: '11 ＝ 6 ＋ b → b ＝ 5 だね！', explanation: 'お見事！y＝2x＋5 です。' },
        { id: 'math-05-q5', prompt: '一次関数 y ＝ 3x － 4 の「傾き」と「切片」はいくつ？', choices: ['傾き3、切片－4', '傾き－4、切片3', '傾き3、切片4', '傾き－3、切片4'], answerIndex: 0, hint1: 'xの前が傾き、うしろの符号つき数字が切片だよ！', hint2: '切片はマイナスもつけて「－4」だね。', explanation: '大正解！傾き3、切片－4 です。' },
        { id: 'math-05-q6', prompt: '直線 y ＝ －2x ＋ 6 は、y軸とどの点で交わる？', choices: ['(0, －2)', '(0, 6)', '(6, 0)', '(2, 6)'], answerIndex: 1, hint1: 'y軸の上では、x はいつでも「0」だよ！', hint2: '切片の 6 がそのまま y の高さになるから (0, 6) だね。', explanation: '正解！(0, 6) です。' },
        { id: 'math-05-q7', prompt: '直線 y ＝ 4x － 1 に「平行な」直線はどれ？', choices: ['y ＝ 4x ＋ 5', 'y ＝ －4x － 1', 'y ＝ 2x － 1', 'y ＝ －x ＋ 4'], answerIndex: 0, hint1: '平行な直線は「傾き（xの前）」がまったく同じだよ！', hint2: 'xの前が「4」になっているものを選ぼう。', explanation: 'バッチリ！傾きが同じ y＝4x＋5 が平行です。' },
        { id: 'math-05-q8', prompt: '一次関数 y ＝ 2x ＋ 3 で、x＝4 のとき y はいくつ？', choices: ['9', '11', '8', '14'], answerIndex: 1, hint1: 'x に 4 を代入しよう！', hint2: '2 × 4 ＋ 3 ＝ 8 ＋ 3 だね。', explanation: 'その通り！y＝11 です。' },
        { id: 'math-05-q9', prompt: '2直線 y ＝ x ＋ 1 と y ＝ －x ＋ 5 の交点（ぶつかる点）の座標は？', choices: ['(1, 2)', '(2, 3)', '(3, 4)', '(2, 5)'], answerIndex: 1, hint1: '交点は「連立方程式」で出せるよ！x＋1 ＝ －x＋5 を解こう。', hint2: '2x ＝ 4 → x ＝ 2。y ＝ 2＋1 ＝ 3 だね！', explanation: '大正解！交点は (2, 3) です。' },
        { id: 'math-05-q10', prompt: '関数 y ＝ 2x²（中3）で、x＝3 のとき y はいくつ？', choices: ['12', '18', '36', '6'], answerIndex: 1, hint1: 'x² は「3 × 3 ＝ 9」のことだよ！', hint2: '2 × 9 を計算しよう！', explanation: 'バッチリ！2 × 3² ＝ 2 × 9 ＝ 18 です。' }
      ]
    },
    {
      id: 'math-06',
      title: '平面図形・角度・円とおうぎ形',
      subtitle: 'Zの字の錯角・三角形180°・円の公式を攻略',
      targetWeek: 6,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '平行線を見たら「Z（錯角）」と「F（同位角）」をなぞろう！',
      formulaProcess: [
        '【角度】三角形の内角の和＝180° ／ 多角形の外角の和＝いつでも360°',
        '【円】面積 ＝ 半径×半径×π ／ 円周 ＝ 直径×π',
        '【おうぎ形】円の公式 × (中心角 ÷ 360)'
      ],
      examTechnique: 'おうぎ形は「ピザの何分の1か（例：90°なら1/4、60°なら1/6）」で計算すると速い！',
      niigataTip: '角度を求める問題やおうぎ形の計算は大問1の小問集合で頻出！',
      steps: [
        {
          title: 'ステップ1：角度の3大ワザ',
          tutorText: '対頂角（バッテン）、平行線の錯角（Z）と同位角（F）、三角形180°の3つで解けるよ！',
          visualBox: '・三角形の3つの角の和 ＝ 180°\n・平行線の Zの角（錯角）＝ 同じ角度！\n・どんな多角形も「外角の和」は 360°！',
          keyPoint: '三角形は180°、外角の和はいつでも360°！',
          checkQuestion: '三角形の2つの角が50°と60°なら、残りは？',
          checkAnswer: '70°'
        },
        {
          title: 'ステップ2：円とおうぎ形は「π（パイ）」をつけるだけ',
          tutorText: '中学では 3.14 のかわりに「π」を使うだけだから計算がずっとラクになるよ！',
          visualBox: '半径5cmの円：\n円周 ＝ 10π cm ／ 面積 ＝ 25π cm²',
          keyPoint: '3.14の筆算は不要！数字の後ろにπをつけるだけ！',
          checkQuestion: '半径4cmの円の面積は？',
          checkAnswer: '16π cm²'
        }
      ],
      questions: [
        { id: 'math-06-q1', prompt: '三角形の3つの角のうち、2つが「50°」と「60°」のとき、残りの1つの角は？', choices: ['60°', '70°', '80°', '110°'], answerIndex: 1, hint1: '合計が180°になるよ！', hint2: '180 － (50＋60) を計算しよう。', explanation: '大正解！180－110＝70° です。' },
        { id: 'math-06-q2', prompt: '平行な2直線に1本の直線が交わるとき、「Zの字」の内側にできる角を何という？', choices: ['対頂角', '錯角（さっかく）', '外角', '直角'], answerIndex: 1, hint1: 'Zの字の角は、平行なら同じ大きさになるよ。', hint2: '漢字で「錯〇」と書くよ！', explanation: 'バッチリ！錯角（さっかく）です。' },
        { id: 'math-06-q3', prompt: '半径 6cm の円の「面積」はいくつ？', choices: ['12π cm²', '36π cm²', '6π cm²', '18π cm²'], answerIndex: 1, hint1: '円の面積 ＝ 半径 × 半径 × π だよ！', hint2: '6 × 6 × π を計算しよう。', explanation: '正解！6×6×π ＝ 36π cm² です。' },
        { id: 'math-06-q4', prompt: '半径 6cm の円の「円周（まわりの長さ）」はいくつ？', choices: ['6π cm', '12π cm', '36π cm', '3π cm'], answerIndex: 1, hint1: '円周 ＝ 直径 × π だよ！半径6cmの直径は12cmだね。', hint2: '12 × π を計算しよう。', explanation: 'その通り！直径12cm × π ＝ 12π cm です。' },
        { id: 'math-06-q5', prompt: '半径 4cm、中心角 90° のおうぎ形の面積は？（円の 1/4 だよ）', choices: ['4π cm²', '8π cm²', '16π cm²', '2π cm²'], answerIndex: 0, hint1: 'まず円全体の面積は 4×4×π＝16π だよ。', hint2: '90°は円の「1/4」だから、16π ÷ 4 を計算しよう！', explanation: '大正解！16π × 1/4 ＝ 4π cm² です。' },
        { id: 'math-06-q6', prompt: 'どんな多角形でも、1つの頂点に1つずつとった「外角の和」は何度？', choices: ['180°', '360°', '540°', '720°'], answerIndex: 1, hint1: '三角形でも四角形でも十角形でも変わらないよ！', hint2: 'ぐるっと1周回る角度と同じだね。', explanation: 'バッチリ！外角の和はいつでも 360° です。' },
        { id: 'math-06-q7', prompt: '四角形の4つの内角の和は何度？', choices: ['180°', '270°', '360°', '540°'], answerIndex: 2, hint1: '四角形は三角形が2つ合わさってできているよ！', hint2: '180° × 2 ＝ ？', explanation: '正解！360° です。' },
        { id: 'math-06-q8', prompt: '対頂角（バッテンに交わる直線の向かい合う角）の性質として正しいものは？', choices: ['いつでも90°', 'たすと180°', 'いつでも等しい', '平行なときだけ等しい'], answerIndex: 2, hint1: '向かい合う2つの角は同じ角度になるよ！', hint2: 'いつでも「等しい」が正解！', explanation: 'その通り！対頂角はいつでも等しいです。' },
        { id: 'math-06-q9', prompt: '同じ弧に対する「円周角」は、「中心角」の何倍？', choices: ['2倍', '1/2倍（半分）', '1/3倍', '同じ'], answerIndex: 1, hint1: '中心から見た角（中心角）が80°なら、円周角は40°になるよ！', hint2: '中心角の「半分（1/2倍）」だよ！', explanation: '大正解！円周角＝中心角の半分（1/2）です。' },
        { id: 'math-06-q10', prompt: '半円の弧（直径）に対する円周角はいつでも何度？', choices: ['45°', '60°', '90°', '180°'], answerIndex: 2, hint1: '半円の中心角は一直線だから「180°」だよ。', hint2: '180° の半分は何度かな？', explanation: '完璧！直径に対する円周角はいつでも直角（90°）です。' }
      ]
    },
    {
      id: 'math-07',
      title: '空間図形（柱・錐の体積と表面積）',
      subtitle: '「とんがり帽子（錐）は1/3！」だけ覚えれば楽勝',
      targetWeek: 7,
      estimatedMinutes: 10,
      pointImpact: '+6点',
      wmTip: '体積の公式は「底面積 × 高さ」が基本！先がとがっていたら「÷3」！',
      formulaProcess: [
        '【柱の体積】底面積 × 高さ',
        '【錐（すい）の体積】底面積 × 高さ × 1/3（÷3）',
        '【球の体積】4/3 πr³ ／ 【球の表面積】4πr²（心配アール二乗）'
      ],
      examTechnique: '円柱・円錐は「底面の円の面積（半径×半径×π）」を最初に書いてから高さをかけよう。',
      niigataTip: '円錐や角錐の体積は、公式を知っているだけで即得点できるボーナス問題！',
      steps: [
        {
          title: 'ステップ1：柱（はしら）と錐（すい）の体積',
          tutorText: '四角柱や円柱は「底面積×高さ」。ピラミッドや三角コーンみたいに先がとがった錐は「÷3」をつけるだけ！',
          visualBox: '柱 ＝ 底面積 × 高さ\n錐 ＝ 底面積 × 高さ ÷ 3',
          keyPoint: 'とがっていたら 1/3（÷3）！',
          checkQuestion: '底面積12cm²、高さ5cmの四角錐の体積は？',
          checkAnswer: '20 cm³（12×5÷3＝20）'
        },
        {
          title: 'ステップ2：球の表面積は「心配アール二乗（4πr²）」',
          tutorText: '球の公式はゴロ合わせ「身の上に心配あーる（4πr²）」で一発暗記しよう！',
          visualBox: '球の表面積 ＝ 4πr²（rは半径）\n球の体積 ＝ 4/3 πr³',
          keyPoint: '半径rを2乗して 4π をかけると球の表面積！',
          checkQuestion: '半径3cmの球の表面積は？',
          checkAnswer: '36π cm²（4×π×3×3）'
        }
      ],
      questions: [
        { id: 'math-07-q1', prompt: '底面積が 10cm²、高さが 6cm の四角柱の体積は？', choices: ['20 cm³', '30 cm³', '60 cm³', '16 cm³'], answerIndex: 2, hint1: '柱の体積 ＝ 底面積 × 高さ だよ！', hint2: '10 × 6 を計算しよう。', explanation: '大正解！10×6＝60 cm³ です。' },
        { id: 'math-07-q2', prompt: '底面積が 10cm²、高さが 6cm の四角錐（とがった形）の体積は？', choices: ['60 cm³', '20 cm³', '30 cm³', '10 cm³'], answerIndex: 1, hint1: '錐（すい）の体積 ＝ 底面積 × 高さ ÷ 3 だよ！', hint2: '60 ÷ 3 を計算しよう。', explanation: 'バッチリ！60÷3＝20 cm³ です。' },
        { id: 'math-07-q3', prompt: '底面の半径が 3cm、高さが 5cm の円柱の体積は？', choices: ['15π cm³', '30π cm³', '45π cm³', '9π cm³'], answerIndex: 2, hint1: 'まず底面の円の面積は 3×3×π＝9π だよ。', hint2: 'それに高さ 5 をかけよう！9π × 5 ＝ ？', explanation: 'その通り！9π×5 ＝ 45π cm³ です。' },
        { id: 'math-07-q4', prompt: '底面の半径が 3cm、高さが 4cm の円錐の体積は？', choices: ['12π cm³', '36π cm³', '48π cm³', '6π cm³'], answerIndex: 0, hint1: '底面積(9π) × 高さ(4) ÷ 3 だよ！', hint2: '36π ÷ 3 を計算しよう。', explanation: 'お見事！12π cm³ です。' },
        { id: 'math-07-q5', prompt: '1辺が 4cm の立方体の体積は？', choices: ['16 cm³', '32 cm³', '64 cm³', '24 cm³'], answerIndex: 2, hint1: 'たて × よこ × 高さ だよ！', hint2: '4 × 4 × 4 を計算しよう。', explanation: '正解！4×4×4 ＝ 64 cm³ です。' },
        { id: 'math-07-q6', prompt: '1辺が 3cm の立方体の「表面積（6つの面の合計）」は？', choices: ['27 cm²', '36 cm²', '54 cm²', '18 cm²'], answerIndex: 2, hint1: '1つの面の面積は 3×3＝9 cm² だよ。サイコロは6面あるね！', hint2: '9 × 6 を計算しよう。', explanation: '大正解！9×6 ＝ 54 cm² です。' },
        { id: 'math-07-q7', prompt: '半径 2cm の球の表面積は？（公式：4πr²）', choices: ['8π cm²', '16π cm²', '32π cm²', '4π cm²'], answerIndex: 1, hint1: '4 × π × 2 × 2 を計算するよ！', hint2: '4 × 4 ＝ 16 だね。', explanation: 'バッチリ！16π cm² です。' },
        { id: 'math-07-q8', prompt: '長方形を1つの辺を軸にして1回転させると、どんな立体ができる？', choices: ['円錐', '円柱', '球', '三角柱'], answerIndex: 1, hint1: '長方形をくるっと回すと、缶ジュースみたいな形になるよ！', hint2: '上下が丸い柱「円〇」を選ぼう。', explanation: 'その通り！円柱ができます。（三角形を回すと円錐、半円を回すと球だよ）' },
        { id: 'math-07-q9', prompt: '直角三角形を1つの辺を軸にして1回転させるとできる立体は？', choices: ['円柱', '円錐', '角柱', '球'], answerIndex: 1, hint1: '先がとがった三角形をくるっと回すと、パーティの帽子みたいになるよ！', hint2: '円〇（えんすい）を選ぼう。', explanation: '正解！円錐ができます。' },
        { id: 'math-07-q10', prompt: '空間内で、平行でもなく交わりもしない2直線の関係を何という？', choices: ['垂直', 'ねじれの位置', '対称', '同位角'], answerIndex: 1, hint1: '立体交差する2本の道路みたいな関係だよ！', hint2: '「〇〇の位置」という言葉を思い出そう。', explanation: '大正解！ねじれの位置です。' }
      ]
    },
    {
      id: 'math-08',
      title: '式の展開と因数分解（基礎）',
      subtitle: '「真ん中はたし算、おしりはかけ算」で一発！',
      targetWeek: 8,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '展開は「広げる」、因数分解は「カッコに戻す」逆の作業だよ！',
      formulaProcess: [
        '【公式①】(x＋a)(x＋b) ＝ x² ＋ (a＋b)x ＋ ab',
        '【公式②】(x＋a)² ＝ x² ＋ 2ax ＋ a²',
        '【公式③】(x＋a)(x－a) ＝ x² － a²（2乗ひく2乗）'
      ],
      examTechnique: '因数分解は「かけておしり、たして真ん中」になる2つの数字を探すパズルだよ！',
      niigataTip: '展開と因数分解は大問1の定番！公式3つだけで確実に点が取れる。',
      steps: [
        {
          title: 'ステップ1：展開は「たして真ん中、かけておしり」',
          tutorText: '(x＋2)(x＋3) なら、2＋3＝5 が真ん中、2×3＝6 がおしりにくるよ！',
          visualBox: '(x＋2)(x＋3) ＝ x² ＋ 5x ＋ 6\n(x＋5)(x－5) ＝ x² － 25',
          keyPoint: '同じ数字の＋と－のペアは「2乗－2乗」！',
          checkQuestion: '(x＋3)(x＋4) を展開すると？',
          checkAnswer: 'x² ＋ 7x ＋ 12'
        },
        {
          title: 'ステップ2：因数分解はその逆！数字当てパズル',
          tutorText: 'x² ＋ 7x ＋ 10 なら、「かけて10、たして7」になるペア（2と5）を探すだけ！',
          visualBox: 'x² ＋ 7x ＋ 10 ＝ (x ＋ 2)(x ＋ 5)',
          keyPoint: 'まず共通因数（同じ数字や文字）でくくれないかチェック！',
          checkQuestion: 'x² － 9 を因数分解すると？',
          checkAnswer: '(x ＋ 3)(x － 3)'
        }
      ],
      questions: [
        { id: 'math-08-q1', prompt: '次の式を展開しなさい。\n(x ＋ 2)(x ＋ 5)', choices: ['x² ＋ 7x ＋ 10', 'x² ＋ 10x ＋ 7', 'x² ＋ 7x ＋ 7', 'x² ＋ 3x ＋ 10'], answerIndex: 0, hint1: '真ん中は 2＋5、おしりは 2×5 だよ！', hint2: '7x と ＋10 になるね。', explanation: '大正解！x² ＋ 7x ＋ 10 です。' },
        { id: 'math-08-q2', prompt: '次の式を展開しなさい。\n(x ＋ 4)²', choices: ['x² ＋ 16', 'x² ＋ 4x ＋ 16', 'x² ＋ 8x ＋ 16', 'x² ＋ 8x ＋ 8'], answerIndex: 2, hint1: '(x＋4)(x＋4) のことだよ！真ん中は 4＋4＝8、おしりは 4×4＝16！', hint2: 'x² ＋ 8x ＋ 16 を選ぼう。', explanation: 'バッチリ！2乗の公式で x² ＋ 8x ＋ 16 です。' },
        { id: 'math-08-q3', prompt: '次の式を展開しなさい。\n(x ＋ 6)(x － 6)', choices: ['x² － 12x － 36', 'x² － 36', 'x² ＋ 36', 'x² － 12'], answerIndex: 1, hint1: '＋6 と －6 はたすと 0 になるから真ん中が消えるよ！', hint2: 'x² － (6×6) になるよ！', explanation: 'その通り！2乗ひく2乗で x² － 36 です。' },
        { id: 'math-08-q4', prompt: '次の式を展開しなさい。\n(x － 3)(x ＋ 5)', choices: ['x² ＋ 2x － 15', 'x² － 2x － 15', 'x² ＋ 8x － 15', 'x² ＋ 2x ＋ 15'], answerIndex: 0, hint1: '－3 ＋ 5 ＝ ＋2 が真ん中、(－3)×5 ＝ －15 がおしり！', hint2: 'x² ＋ 2x － 15 を選ぼう。', explanation: '正解！x² ＋ 2x － 15 です。' },
        { id: 'math-08-q5', prompt: '次の式を因数分解しなさい。\n3x ＋ 6y', choices: ['3(x ＋ 2y)', '3(x ＋ 6y)', '6(x ＋ y)', '3x(1 ＋ 2y)'], answerIndex: 0, hint1: '3 と 6 はどちらも「3の倍数」だから、3を前に出せるよ！', hint2: '3×x と 3×2y だから 3(x＋2y) だね。', explanation: '大正解！共通因数の 3 でくくって 3(x＋2y) です。' },
        { id: 'math-08-q6', prompt: '次の式を因数分解しなさい。\nx² ＋ 6x ＋ 8', choices: ['(x ＋ 1)(x ＋ 8)', '(x ＋ 2)(x ＋ 4)', '(x ＋ 2)(x － 4)', '(x ＋ 4)²'], answerIndex: 1, hint1: 'かけて 8、たして 6 になる2つの数は？', hint2: '2 × 4 ＝ 8、2 ＋ 4 ＝ 6 だね！', explanation: 'バッチリ！(x ＋ 2)(x ＋ 4) です。' },
        { id: 'math-08-q7', prompt: '次の式を因数分解しなさい。\nx² － 16', choices: ['(x － 4)²', '(x ＋ 8)(x － 2)', '(x ＋ 4)(x － 4)', '(x － 16)(x ＋ 1)'], answerIndex: 2, hint1: '16 は 4×4 だね！「2乗ひく2乗」の形だよ！', hint2: '(x ＋ 4)(x － 4) になるよ。', explanation: 'その通り！(x ＋ 4)(x － 4) です。' },
        { id: 'math-08-q8', prompt: '次の式を因数分解しなさい。\nx² ＋ 10x ＋ 25', choices: ['(x ＋ 5)²', '(x － 5)²', '(x ＋ 5)(x － 5)', '(x ＋ 25)(x ＋ 1)'], answerIndex: 0, hint1: 'かけて 25、たして 10 になるペアは「5 と 5」だね！', hint2: '同じカッコが2つ並ぶから (x ＋ 5)² だよ。', explanation: 'お見事！(x ＋ 5)² です。' },
        { id: 'math-08-q9', prompt: '次の式を因数分解しなさい。\nx² － 5x ＋ 6', choices: ['(x － 1)(x － 6)', '(x － 2)(x － 3)', '(x ＋ 2)(x － 3)', '(x － 2)(x ＋ 3)'], answerIndex: 1, hint1: 'かけて ＋6、たして －5 になる2つの数は？', hint2: '－2 と －3 をかけると ＋6、たすと －5 だね！', explanation: '大正解！(x － 2)(x － 3) です。' },
        { id: 'math-08-q10', prompt: '次の式を展開しなさい。\n2x(x － 3)', choices: ['2x² － 3', '2x² － 6x', '2x － 6', '3x － 3'], answerIndex: 1, hint1: '2x を x と －3 の両方にかけるよ！', hint2: '2x × x ＝ 2x²、2x × (－3) ＝ －6x だね。', explanation: '正解！2x² － 6x です。' }
      ]
    },
    {
      id: 'math-09',
      title: '平方根（ルート）と二次方程式（基礎）',
      subtitle: '「同じルート2つで屋根がとれる！」と超カンタン方程式',
      targetWeek: 9,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: 'ルート(√)は文字(x)と同じように、同じ√どうしだけたし算・ひき算できる！',
      formulaProcess: [
        '【平方根】9の平方根は ±3 ／ √9 ＝ 3（√だけならプラスだけ）',
        '【計算】√a × √a ＝ a ／ √12 ＝ 2√3（2乗のペアが外に出る）',
        '【二次方程式】(x － a)(x － b) ＝ 0 → 答えは符号を逆にして x ＝ a, b'
      ],
      examTechnique: '「平方根を求めよ」と聞かれたら「±（プラスマイナス）」を忘れないこと！',
      niigataTip: 'ルート計算と二次方程式の超基礎は、大問1でほぼ毎年出題されるよ！',
      steps: [
        {
          title: 'ステップ1：平方根（√）＝「2乗したらその数になる数」',
          tutorText: '同じルートを2回かけると屋根（√）がとれてただの数字になるよ！',
          visualBox: '16の平方根 → ±4（＋4と－4の2つ）\n√2 × √2 ＝ 2 ／ √3 × √5 ＝ √15',
          keyPoint: '「平方根は？」には ± をつける！',
          checkQuestion: '25の平方根は？',
          checkAnswer: '±5'
        },
        {
          title: 'ステップ2：二次方程式は「因数分解→符号を逆」',
          tutorText: '(x－2)(x－5)＝0 なら、カッコの中が0になる数字（2と5）がそのまま答え！',
          visualBox: '(x － 2)(x － 5) ＝ 0 → x ＝ 2, 5\nx² ＝ 9 → x ＝ ±3',
          keyPoint: 'x² ＝ 数字 なら、答えは ±√数字！',
          checkQuestion: '(x ＋ 3)(x － 4) ＝ 0 の答えは？',
          checkAnswer: 'x ＝ －3, 4'
        }
      ],
      questions: [
        { id: 'math-09-q1', prompt: '「16 の平方根」はいくつ？', choices: ['4', '－4', '±4', '±8'], answerIndex: 2, hint1: '2乗して 16 になる数は、プラスとマイナスの2つあるよ！', hint2: '4×4＝16 と (－4)×(－4)＝16 だね。', explanation: '大正解！平方根は ±4 です。' },
        { id: 'math-09-q2', prompt: '√25 をルートを使わずに表すと？', choices: ['5', '±5', '25', '12.5'], answerIndex: 0, hint1: '最初から √ がついているときは、プラスの数だけ答えるよ！', hint2: '5×5＝25 だから、5 だね。', explanation: 'バッチリ！√25 ＝ 5 です。' },
        { id: 'math-09-q3', prompt: '次の計算をしなさい。\n√3 × √5', choices: ['√8', '√15', '15', '8'], answerIndex: 1, hint1: 'ルート同士のかけ算は、屋根の中でそのままかけ算するよ！', hint2: '3 × 5 ＝ 15 に √ をつけよう。', explanation: 'その通り！√15 です。' },
        { id: 'math-09-q4', prompt: '次の計算をしなさい。\n√7 × √7', choices: ['√14', '49', '7', '√49'], answerIndex: 2, hint1: '同じルートを2回かけると、屋根がとれるよ！', hint2: '√7 × √7 ＝ 7 だね。', explanation: '正解！7 です。' },
        { id: 'math-09-q5', prompt: '次の計算をしなさい。\n4√2 ＋ 3√2', choices: ['7√4', '7√2', '12√2', '7'], answerIndex: 1, hint1: '4x ＋ 3x ＝ 7x とまったく同じ計算だよ！', hint2: '前の数字 4＋3＝7 に √2 をくっつけよう。', explanation: '大正解！7√2 です。' },
        { id: 'math-09-q6', prompt: '√12 を a√b の形（一番簡単な形）にすると？', choices: ['2√3', '3√2', '4√3', '6√2'], answerIndex: 0, hint1: '12 ＝ 4 × 3 ＝ 2² × 3 だね！', hint2: '2のペアが外に出て「2√3」になるよ！', explanation: 'バッチリ！2√3 です。' },
        { id: 'math-09-q7', prompt: '次の二次方程式を解きなさい。\nx² ＝ 36', choices: ['x ＝ 6', 'x ＝ ±6', 'x ＝ 18', 'x ＝ ±18'], answerIndex: 1, hint1: '2乗して 36 になる数だから、プラスとマイナス両方あるよ！', hint2: '±6 を選ぼう。', explanation: 'その通り！x ＝ ±6 です。' },
        { id: 'math-09-q8', prompt: '次の二次方程式を解きなさい。\n(x － 2)(x － 7) ＝ 0', choices: ['x ＝ －2, －7', 'x ＝ 2, 7', 'x ＝ －2, 7', 'x ＝ 2, －7'], answerIndex: 1, hint1: 'カッコの中を 0 にする数字（符号を逆にした数）が答えだよ！', hint2: '2 と 7 だね。', explanation: 'お見事！x ＝ 2, 7 です。' },
        { id: 'math-09-q9', prompt: '次の二次方程式を解きなさい。\nx² － 5x ＋ 6 ＝ 0', choices: ['x ＝ 2, 3', 'x ＝ －2, －3', 'x ＝ 1, 6', 'x ＝ －1, －6'], answerIndex: 0, hint1: 'まず因数分解すると (x－2)(x－3)＝0 になるよ！', hint2: '符号を逆にして x ＝ 2, 3 だね。', explanation: '大正解！x ＝ 2, 3 です。' },
        { id: 'math-09-q10', prompt: '次の二次方程式を解きなさい。\nx² － 4x ＝ 0', choices: ['x ＝ 4', 'x ＝ 0, 4', 'x ＝ ±2', 'x ＝ 0, －4'], answerIndex: 1, hint1: '共通の x でくくると x(x － 4) ＝ 0 になるよ！', hint2: 'x ＝ 0 と x ＝ 4 の2つが答えだよ！', explanation: 'バッチリ！0 を忘れずに x ＝ 0, 4 です。' }
      ]
    },
    {
      id: 'math-10',
      title: '確率・データの活用・三平方の定理',
      subtitle: '数えるだけの確率と「3：4：5」の直角三角形！',
      targetWeek: 10,
      estimatedMinutes: 10,
      pointImpact: '+8点',
      wmTip: '確率は「ぜんぶで何通りか」を樹形図や表で書き出せば100%当たる！',
      formulaProcess: [
        '【確率】あてはまる場合の数 ÷ ぜんぶの場合の数',
        '【データ】中央値＝小さい順に並べてど真ん中 ／ 最頻値＝一番多い値',
        '【三平方の定理】直角三角形の 3辺は a² ＋ b² ＝ c²（3:4:5 と 5:12:13 は暗記！）'
      ],
      examTechnique: 'サイコロ1個なら分母は6、2個なら分母は36、コイン2枚なら分母は4！',
      niigataTip: 'データの活用（中央値・四分位数）と確率・三平方の基本は必ず出題されるよ！',
      steps: [
        {
          title: 'ステップ1：確率は「あたり / ぜんぶ」の分数',
          tutorText: 'サイコロ1つを投げたら全部で6通り。偶数の目は 2, 4, 6 の3通りだから 3/6 ＝ 1/2 だよ！',
          visualBox: '確率 ＝ あたり ÷ ぜんぶ（必ず約分する！）',
          keyPoint: '約分（やくぶん）を忘れないこと！',
          checkQuestion: 'サイコロ1つ投げて「5以上」が出る確率は？',
          checkAnswer: '1/3（5と6の2通り ÷ 6 ＝ 2/6 ＝ 1/3）'
        },
        {
          title: 'ステップ2：三平方の定理「3：4：5」の直角三角形',
          tutorText: '直角三角形の短い2辺の2乗を足すと、一番長い斜辺の2乗になるよ！',
          visualBox: 'a² ＋ b² ＝ c²\n例：3² ＋ 4² ＝ 9 ＋ 16 ＝ 25 ＝ 5²（辺が 3, 4, 5！）',
          keyPoint: '「3, 4, 5」のペアを知っていると一瞬で解ける！',
          checkQuestion: '直角をはさむ2辺が 3cm と 4cm なら、斜辺は？',
          checkAnswer: '5cm'
        }
      ],
      questions: [
        { id: 'math-10-q1', prompt: '1個のサイコロを投げるとき、「3以下の目」が出る確率は？', choices: ['1/6', '1/3', '1/2', '2/3'], answerIndex: 2, hint1: '3以下の目は「1, 2, 3」の3通りだね！', hint2: 'ぜんぶで6通りだから 3/6 を約分しよう！', explanation: '大正解！3/6 ＝ 1/2 です。' },
        { id: 'math-10-q2', prompt: '10円玉を2枚同時に投げるとき、「2枚とも表」が出る確率は？', choices: ['1/2', '1/3', '1/4', '3/4'], answerIndex: 2, hint1: '出方は（表表）（表裏）（裏表）（裏裏）の4通りあるよ！', hint2: '2枚とも表は1通りだから 1/4 だね。', explanation: 'バッチリ！1/4 です。' },
        { id: 'math-10-q3', prompt: '赤玉3個、白玉2個が入った袋から1個取り出すとき、「赤玉」が出る確率は？', choices: ['2/5', '3/5', '1/3', '1/2'], answerIndex: 1, hint1: '玉は全部で 3＋2＝5個 あるよ！', hint2: '赤玉は3個だから 3/5 だね。', explanation: 'その通り！3/5 です。' },
        { id: 'math-10-q4', prompt: '5人のテストの点数が「7, 3, 9, 5, 3」のとき、中央値（ちゅうおうち）はいくつ？', choices: ['5', '3', '9', '7'], answerIndex: 0, hint1: '小さい順に並べると「3, 3, 5, 7, 9」になるよ！', hint2: 'ど真ん中（3番目）の数字を見よう！', explanation: '正解！中央値は 5 です。' },
        { id: 'math-10-q5', prompt: 'データ「2, 4, 4, 5, 7, 4, 8」の最頻値（さいひんち：一番よく出る値）はいくつ？', choices: ['2', '4', '5', '8'], answerIndex: 1, hint1: '一番たくさん登場している数字を数えよう！', hint2: '「4」が3回も出てきているね！', explanation: '大正解！最頻値は 4 です。' },
        { id: 'math-10-q6', prompt: 'データの「範囲（はんい：レンジ）」を求める計算はどれ？', choices: ['最大値 ＋ 最小値', '最大値 － 最小値', '合計 ÷ 個数', 'ど真ん中の値'], answerIndex: 1, hint1: 'データがどれくらい散らばっているか（一番大きい数から一番小さい数までの幅）だよ！', hint2: '一番大きい値から一番小さい値を「ひく」よ！', explanation: 'バッチリ！範囲 ＝ 最大値 － 最小値 です。' },
        { id: 'math-10-q7', prompt: '直角三角形で、直角をはさむ2辺の長さが「3cm」と「4cm」のとき、一番長い辺（斜辺）は？', choices: ['5cm', '6cm', '7cm', '12cm'], answerIndex: 0, hint1: '3² ＋ 4² ＝ 9 ＋ 16 ＝ 25 ＝ x² だよ！', hint2: '「3：4：5」の有名セットだね！', explanation: '大正解！5cm です。' },
        { id: 'math-10-q8', prompt: '直角三角形で、直角をはさむ2辺が「6cm」と「8cm」のとき、斜辺は？（3:4:5の2倍！）', choices: ['10cm', '12cm', '14cm', '9cm'], answerIndex: 0, hint1: '3, 4, 5 をそれぞれ2倍してみよう！', hint2: '5 × 2 ＝ 10cm だね！', explanation: 'その通り！10cm です。' },
        { id: 'math-10-q9', prompt: 'サイコロを2個同時に投げるとき、目の出方は全部で何通りある？', choices: ['12通り', '18通り', '36通り', '6通り'], answerIndex: 2, hint1: '1個目が6通り、2個目も6通りだから「6 × 6」だよ！', hint2: '6 × 6 ＝ 36通り だね！', explanation: '正解！全部で 36通り です。' },
        { id: 'math-10-q10', prompt: '1個のサイコロを投げるとき、「1の目が出ない」確率はいくつ？', choices: ['1/6', '4/6', '5/6', '1/2'], answerIndex: 2, hint1: '全体（1）から「1が出る確率（1/6）」をひくか、2,3,4,5,6を数えよう！', hint2: '5通りあるから 5/6 だね！', explanation: '完璧！5/6 です。これで数学100問コンプリート！' }
      ]
    }
  ]
};
