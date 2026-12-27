// 小3 ぼうけんパック。形は docs/packs.md
PACKS.add({
 "id": "g3-map",
 "name": "小3 ぼうけんパック",
 "version": "1.0.0",
 "grade": 3,
 "subjects": [
  "国語",
  "算数",
  "理科",
  "社会",
  "英語"
 ],
 "items": [
  {
   "id": "g3m-jpn-001",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「ちりもつもれば山となる」の意味は？",
   "choices": [
    "ごみは山にすてる",
    "山はちりでできている",
    "小さなことも、つづければ大きくなる"
   ],
   "answer": 2,
   "hint": "毎日少しずつ練習すると？",
   "why": "小さなつみかさねが、大きな力になるということだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-002",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「鳥が、空を（　）。」に合うことばは？",
   "choices": [
    "とぶ",
    "およぐ",
    "かける"
   ],
   "answer": 0,
   "hint": "空でする動きは？",
   "why": "鳥が空でする動きは「とぶ」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-003",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「開ける」の反対は？",
   "choices": [
    "{閉|し}める",
    "上げる",
    "出る"
   ],
   "answer": 0,
   "hint": "まどを思いうかべよう。",
   "why": "「開ける」の反対は「{閉|し}める」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-004",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「きのう、図書館で本を読んだ。」いつのこと？",
   "choices": [
    "きのう",
    "図書館",
    "本"
   ],
   "answer": 0,
   "hint": "時を表すことばをさがそう。",
   "why": "時を表しているのは「きのう」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-005",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「ぴかぴか」は、どんな様子？",
   "choices": [
    "ぬれている",
    "光っている",
    "くさっている"
   ],
   "answer": 1,
   "hint": "みがいたくつは？",
   "why": "光ってきれいな様子を表すことばだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-006",
   "version": 1,
   "subject": "国語",
   "skills": [
    "読解"
   ],
   "level": 2,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "あみは、友だちのけしゴムを拾いました。友だちは、つくえの下をのぞいています。\nあみは、次に何をするとよい？",
   "choices": [
    "だまってしまう",
    "「これ、さがしてる？」とわたす",
    "つくえをうごかす"
   ],
   "answer": 1,
   "hint": "友だちは、何をさがしている？",
   "why": "さがしている様子から、けしゴムをわたすとよいと分かるね。",
   "source": "自作"
  },
  {
   "id": "g3m-jpn-007",
   "version": 1,
   "subject": "国語",
   "skills": [
    "読解"
   ],
   "level": 2,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "夜、雪がしずかにふりました。朝、庭には小さな足あとがならんでいました。\n足あとがついたのは、いつごろ？",
   "choices": [
    "雪がふる前",
    "きのうの昼",
    "雪がふった後"
   ],
   "answer": 2,
   "hint": "雪がないと、足あとはのこらないよ。",
   "why": "雪の上に足あとがあるので、ふった後だと分かるよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-001",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "180秒は、何分？",
   "choices": [
    "2分",
    "18分",
    "3分"
   ],
   "answer": 2,
   "hint": "1分は60秒。",
   "why": "60×3＝180 だから、3分だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-002",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "午前10時40分から30分後は？",
   "choices": [
    "午前11時30分",
    "午前11時10分",
    "午前10時70分"
   ],
   "answer": 1,
   "hint": "11時まで、あと何分？",
   "why": "20分で11時。のこり10分で、午前11時10分だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-003",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "1kg300gは、何g？",
   "choices": [
    "1300g",
    "130g",
    "10300g"
   ],
   "answer": 0,
   "hint": "1kgは1000g。",
   "why": "1000＋300＝1300 で、1300gだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-004",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "2km50mは、何m？",
   "choices": [
    "250m",
    "2500m",
    "2050m"
   ],
   "answer": 2,
   "hint": "1kmは1000m。50mのいちに気をつけよう。",
   "why": "2000＋50＝2050 で、2050mだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-005",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "教室の戸の高さに一番近いのは？",
   "choices": [
    "20cm",
    "20m",
    "2m"
   ],
   "answer": 2,
   "hint": "大人のせの高さは、およそ1m70cm。",
   "why": "大人が通れる高さなので、2mくらいだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-006",
   "version": 1,
   "subject": "算数",
   "skills": [
    "単位"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "1Lのお茶を、200mLずつコップに分けると、何ばい？",
   "choices": [
    "5はい",
    "2はい",
    "20ぱい"
   ],
   "answer": 0,
   "hint": "1Lは1000mL。",
   "why": "200×5＝1000 で、5はいだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-007",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{半径|はんけい}6cmの円の{直径|ちょっけい}は？",
   "choices": [
    "12cm",
    "3cm",
    "6cm"
   ],
   "answer": 0,
   "hint": "{直径|ちょっけい}は、{半径|はんけい}の2つ分。",
   "why": "6×2＝12 で、12cmだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-math-008",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "二つの{辺|へん}の長さが等しい三角形は？",
   "choices": [
    "円",
    "正三角形ではない四角形",
    "二{等辺|とうへん}三角形"
   ],
   "answer": 2,
   "hint": "名前に「二{等辺|とうへん}」とあるのは？",
   "why": "二つの{辺|へん}が等しいのは、二{等辺|とうへん}三角形だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-001",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "モンシロチョウの体は、いくつに分かれている？",
   "choices": [
    "二つ",
    "五つ",
    "三つ（頭・むね・はら）"
   ],
   "answer": 2,
   "hint": "足は、むねから出ているよ。",
   "why": "こん虫の体は、頭・むね・はらの三つに分かれるよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-002",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "一日の中で、かげが一番短くなるのは？",
   "choices": [
    "昼ごろ",
    "朝早く",
    "夕方"
   ],
   "answer": 0,
   "hint": "太陽が一番高い時は？",
   "why": "太陽が高い昼ごろに、かげは短くなるよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-003",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "虫めがねで、ぜったいに見てはいけない物は？",
   "choices": [
    "花",
    "石",
    "太陽"
   ],
   "answer": 2,
   "hint": "目をいためてしまう物だよ。",
   "why": "太陽を見ると目をいためるので、ぜったいに見ないよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-004",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "大きな音のたいこにさわると？",
   "choices": [
    "止まっている",
    "ふるえている",
    "つめたくなる"
   ],
   "answer": 1,
   "hint": "音が出る物は、どうなっている？",
   "why": "音が出ている物は、ふるえているよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-005",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "ゴムを長くのばすほど、ゴムの車は？",
   "choices": [
    "遠くまで進む",
    "うしろに進む",
    "進まない"
   ],
   "answer": 0,
   "hint": "もどろうとする力は？",
   "why": "長くのばすほど、もとにもどる力が大きいよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-006",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "ねん土の形をかえると、重さは？",
   "choices": [
    "丸い方が重い",
    "細い方が軽い",
    "かわらない"
   ],
   "answer": 2,
   "hint": "ふやしたり、へらしたりした？",
   "why": "形をかえても、重さはかわらないよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-007",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "ホウセンカの体に、ないものは？",
   "choices": [
    "はね",
    "葉",
    "根"
   ],
   "answer": 0,
   "hint": "くき、葉のほかは？",
   "why": "植物の体は、根・くき・葉でできているよ。",
   "source": "自作"
  },
  {
   "id": "g3m-sci-008",
   "version": 1,
   "subject": "理科",
   "skills": [
    "観察"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "かがみで日光をあつめると、当たった所は？",
   "choices": [
    "明るく、あたたかくなる",
    "暗く、つめたくなる",
    "かわらない"
   ],
   "answer": 0,
   "hint": "光を重ねると？",
   "why": "日光を重ねるほど、明るく、あたたかくなるよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-001",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "地図で、東の反対の方角は？",
   "choices": [
    "南",
    "西",
    "北"
   ],
   "answer": 1,
   "hint": "太陽がしずむ方角だよ。",
   "why": "東の反対は、西だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-002",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "地図のこの記号「文」は？",
   "choices": [
    "神社",
    "病院",
    "学校"
   ],
   "answer": 2,
   "hint": "字を学ぶ所だよ。",
   "why": "「文」は、小学校や中学校を表すよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-003",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{消防|しょうぼう}の人が、火事のない日にすることは？",
   "choices": [
    "{訓練|くんれん}や、道具の点けん",
    "店で売る",
    "一日中ねる"
   ],
   "answer": 0,
   "hint": "すぐ出動するためには？",
   "why": "いつでも動けるように、{訓練|くんれん}や点けんをしているよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-004",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "スーパーで、野さいの{産地|さんち}が書いてあるのは？",
   "choices": [
    "重さをかくすため",
    "どこで作られたか分かるように",
    "色をつけるため"
   ],
   "answer": 1,
   "hint": "「{産地|さんち}」は、どんなことば？",
   "why": "どこで作られたか知って、えらべるようにしているよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-005",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "昔のせんたくで使った道具は？",
   "choices": [
    "せんたく板",
    "電子レンジ",
    "そうじき"
   ],
   "answer": 0,
   "hint": "でこぼこの板で、こすったよ。",
   "why": "せんたく板でこすって、あらっていたよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-006",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "工場で、白いぼうしや服を着るのは？",
   "choices": [
    "ごみやかみの毛が入らないように",
    "目立つため",
    "あたたかいから"
   ],
   "answer": 0,
   "hint": "食べ物に入ったら、こまる物は？",
   "why": "せいけつに作るための{工夫|くふう}だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-007",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "110番につながるのは？",
   "choices": [
    "{消防|しょうぼう}",
    "学校",
    "けいさつ"
   ],
   "answer": 2,
   "hint": "じけんや、じこの時の番号だよ。",
   "why": "110番はけいさつ、119番は{消防|しょうぼう}だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-008",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{点字|てんじ}ブロックの上に、自転車をおくと？",
   "choices": [
    "何も起きない",
    "役に立つ",
    "道が分からず、こまる人がいる"
   ],
   "answer": 2,
   "hint": "だれのための物かな？",
   "why": "目の見えない人などの道しるべなので、物をおかないよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-009",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "高い所から町を見る時、さいしょに決めるとよいのは？",
   "choices": [
    "ひるごはん",
    "歩く速さ",
    "見る方角"
   ],
   "answer": 2,
   "hint": "方いじしんを使うと分かるね。",
   "why": "方角を決めると、地図とくらべやすいよ。",
   "source": "自作"
  },
  {
   "id": "g3m-soc-010",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "リサイクルの意味に近いのは？",
   "choices": [
    "地面にうめる",
    "もう一度、しげんとして使う",
    "遠くへすてる"
   ],
   "answer": 1,
   "hint": "ペットボトルが服になることも。",
   "why": "使い終わった物を、しげんとしてまた使うことだよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-001",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"Thank you.\" と言われたら？",
   "choices": [
    "You're welcome.",
    "Good night.",
    "I'm sorry."
   ],
   "answer": 0,
   "hint": "「どういたしまして」は？",
   "why": "You're welcome. は「どういたしまして」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-002",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"How many?\" は、何を聞いている？",
   "choices": [
    "色",
    "数",
    "名前"
   ],
   "answer": 1,
   "hint": "many は「たくさんの数」。",
   "why": "How many? は「いくつ？」と数を聞くよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-003",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "「わたしは犬がすきです」は？",
   "choices": [
    "I like dogs.",
    "I like birds.",
    "I like cats."
   ],
   "answer": 0,
   "hint": "犬は dog だよ。",
   "why": "dog が犬なので、I like dogs. だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-004",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"blue\" は、どんな色？",
   "choices": [
    "黄色",
    "青",
    "赤"
   ],
   "answer": 1,
   "hint": "晴れた空の色だよ。",
   "why": "blue は、青だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-005",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "夜ねる前に言うのは？",
   "choices": [
    "Good morning.",
    "Good night.",
    "Hello."
   ],
   "answer": 1,
   "hint": "night は「夜」。",
   "why": "Good night. は「おやすみなさい」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-006",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"seven\" は、いくつ？",
   "choices": [
    "10",
    "7",
    "5"
   ],
   "answer": 1,
   "hint": "six の次だよ。",
   "why": "seven は、7だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-007",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"Do you like soccer?\" に「はい」と答えるなら？",
   "choices": [
    "I'm seven.",
    "No, I don't.",
    "Yes, I do."
   ],
   "answer": 2,
   "hint": "Do で聞かれたら…？",
   "why": "Yes, I do. が「はい、すきです」だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-008",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"rainy\" は、どんな天気？",
   "choices": [
    "雪",
    "雨",
    "晴れ"
   ],
   "answer": 1,
   "hint": "rain は「雨」。",
   "why": "rainy は、雨の天気だよ。",
   "source": "自作"
  },
  {
   "id": "g3m-eng-009",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"This is for you.\" と、プレゼントをもらったら？",
   "choices": [
    "No.",
    "Thank you.",
    "Goodbye."
   ],
   "answer": 1,
   "hint": "うれしい気持ちをつたえよう。",
   "why": "「ありがとう」の Thank you. が合うよ。",
   "source": "自作"
  }
 ]
})
