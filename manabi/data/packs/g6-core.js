// 小6の教材。形は docs/packs.md
PACKS.add({
 "id": "g6-core",
 "name": "小6 はじめのパック",
 "version": "1.0.0",
 "grade": 6,
 "subjects": [
  "国語",
  "算数",
  "理科",
  "社会",
  "英語"
 ],
 "courses": [
  {
   "id": "g6-10",
   "name": "小6の10日コース",
   "days": [
    {
     "id": "g6d01",
     "items": [
      "g6-jpn-001",
      "g6-math-023",
      "g6-math-028"
     ],
     "title": "比で作る",
     "task": "家の人と、材料の比を決めて飲み物を作ろう（{例|れい} 1：4）。",
     "parent": "人数が{変|か}わっても同じ味になる理由を{説明|せつめい}する。"
    },
    {
     "id": "g6d02",
     "items": [
      "g6-sci-001",
      "g6-math-017",
      "g6-math-032"
     ],
     "title": "{歴史|れきし}の人に質問",
     "task": "{歴史|れきし}の人物を一人{選|えら}び、質問を三つと、{想像|そうぞう}した答えを書こう。",
     "parent": "{想像|そうぞう}と{事実|じじつ}を分けて書く。"
    },
    {
     "id": "g6d03",
     "items": [
      "g6-soc-001",
      "g6-math-016",
      "g6-math-040"
     ],
     "title": "てこさがし",
     "task": "はさみ、せんぬきなど、てこを使う道具を三つ{探|さが}そう。",
     "parent": "{支点|してん}・力点・作用点はどこ？"
    },
    {
     "id": "g6d04",
     "items": [
      "g6-eng-001",
      "g6-math-010",
      "g6-math-034"
     ],
     "title": "きまりの提案",
     "task": "家のきまりを一つ見直し、案を二つ出して話し合おう。",
     "parent": "全員が納得する{条件|じょうけん}は？"
    },
    {
     "id": "g6d05",
     "items": [
      "g6-jpn-002",
      "g6-math-008",
      "g6-math-035"
     ],
     "title": "円の{面積|めんせき}",
     "task": "皿の{半径|はんけい}をはかり、{面積|めんせき}を計算しよう。方眼でもたしかめよう。",
     "parent": "式の意味を図で{説明|せつめい}する。"
    },
    {
     "id": "g6d06",
     "items": [
      "g6-sci-002",
      "g6-math-005",
      "g6-math-043"
     ],
     "title": "リトマス紙のかわり",
     "task": "紫キャベツをもんだ水に、すと、せっけん水を別々に少し入れ、色を見よう。",
     "parent": "洗ざいどうしをまぜない。大人といっしょに。"
    },
    {
     "id": "g6d07",
     "items": [
      "g6-soc-002",
      "g6-math-001",
      "g6-math-044"
     ],
     "title": "ニュースを読む",
     "task": "記事を一つ{選|えら}び、要旨を50字でまとめよう。",
     "parent": "自分の{意見|いけん}は別に書く。"
    },
    {
     "id": "g6d08",
     "items": [
      "g6-eng-002",
      "g6-math-014",
      "g6-math-038"
     ],
     "title": "{英語|えいご}で思い出",
     "task": "I went to 〜. I enjoyed 〜. で、思い出を3文話そう。",
     "parent": "写真や絵を見せながら。"
    },
    {
     "id": "g6d09",
     "items": [
      "g6-jpn-004",
      "g6-math-002",
      "g6-math-037"
     ],
     "title": "組み合わせ",
     "task": "服3枚とズボン2本。何通りの着方があるか、図で調べよう。",
     "parent": "ぬけや重なりがない図になっている？"
    },
    {
     "id": "g6d10",
     "items": [
      "g6-sci-004",
      "g6-math-025",
      "g6-math-041"
     ],
     "title": "自分史",
     "task": "生まれてから今までの年表を作り、同じ年の社会のできごとも一つ書こう。",
     "parent": "家の人に話を聞く。"
    }
   ]
  }
 ],
 "items": [
  {
   "id": "g6-math-001",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "2/5×2/8 は？（分数）",
   "choices": [
    "4/13",
    "1/10",
    "8/5"
   ],
   "answer": 1,
   "hint": "{分子|ぶんし}どうし、{分母|ぶんぼ}どうしをかけよう。{約分|やくぶん}もわすれずに。",
   "why": "4/40を{約分|やくぶん}できるか見て、1/10だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-002",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "2/6×5/8 は？（分数）",
   "choices": [
    "7/14",
    "5/24",
    "8/15"
   ],
   "answer": 1,
   "hint": "{分子|ぶんし}どうし、{分母|ぶんぼ}どうしをかけよう。{約分|やくぶん}もわすれずに。",
   "why": "10/48を{約分|やくぶん}できるか見て、5/24だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-003",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "2/6×4/8 は？（分数）",
   "choices": [
    "1/6",
    "6/14",
    "2/3"
   ],
   "answer": 0,
   "hint": "{分子|ぶんし}どうし、{分母|ぶんぼ}どうしをかけよう。{約分|やくぶん}もわすれずに。",
   "why": "8/48を{約分|やくぶん}できるか見て、1/6だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-004",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "1/5×2/8 は？（分数）",
   "choices": [
    "4/5",
    "1/20",
    "3/13"
   ],
   "answer": 1,
   "hint": "{分子|ぶんし}どうし、{分母|ぶんぼ}どうしをかけよう。{約分|やくぶん}もわすれずに。",
   "why": "2/40を{約分|やくぶん}できるか見て、1/20だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-005",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "2/6×3/6 は？（分数）",
   "choices": [
    "2/3",
    "1/6",
    "5/12"
   ],
   "answer": 1,
   "hint": "{分子|ぶんし}どうし、{分母|ぶんぼ}どうしをかけよう。{約分|やくぶん}もわすれずに。",
   "why": "6/36を{約分|やくぶん}できるか見て、1/6だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-006",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "2/5÷3/5 は？（分数）",
   "choices": [
    "7/8",
    "6/25",
    "2/3"
   ],
   "answer": 2,
   "hint": "わる数の、{分子|ぶんし}と{分母|ぶんぼ}を入れかえてかけるよ。",
   "why": "2/5×5/3で、2/3だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-007",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "1/7÷3/4 は？（分数）",
   "choices": [
    "4/21",
    "5/10",
    "3/28"
   ],
   "answer": 0,
   "hint": "わる数の、{分子|ぶんし}と{分母|ぶんぼ}を入れかえてかけるよ。",
   "why": "1/7×4/3で、4/21だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-008",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "3/6÷2/4 は？（分数）",
   "choices": [
    "7/8",
    "1/4",
    "1"
   ],
   "answer": 2,
   "hint": "わる数の、{分子|ぶんし}と{分母|ぶんぼ}を入れかえてかけるよ。",
   "why": "3/6×4/2で、1だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-009",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "3/6÷3/5 は？（分数）",
   "choices": [
    "3/10",
    "8/9",
    "5/6"
   ],
   "answer": 2,
   "hint": "わる数の、{分子|ぶんし}と{分母|ぶんぼ}を入れかえてかけるよ。",
   "why": "3/6×5/3で、5/6だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-010",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "2/5÷2/4 は？（分数）",
   "choices": [
    "4/5",
    "6/7",
    "1/5"
   ],
   "answer": 0,
   "hint": "わる数の、{分子|ぶんし}と{分母|ぶんぼ}を入れかえてかけるよ。",
   "why": "2/5×4/2で、4/5だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-011",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "15：25 を、一番かんたんな整数の比にすると？",
   "choices": [
    "3：5",
    "5：3",
    "4：5"
   ],
   "answer": 0,
   "hint": "両方を、同じ数でわろう。",
   "why": "両方を5でわると、3：5だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-012",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "12：16 を、一番かんたんな整数の比にすると？",
   "choices": [
    "4：4",
    "4：3",
    "3：4"
   ],
   "answer": 2,
   "hint": "両方を、同じ数でわろう。",
   "why": "両方を4でわると、3：4だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-013",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "24：32 を、一番かんたんな整数の比にすると？",
   "choices": [
    "3：4",
    "4：4",
    "4：3"
   ],
   "answer": 0,
   "hint": "両方を、同じ数でわろう。",
   "why": "両方を8でわると、3：4だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-014",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "x×6＋12＝78 のとき、xは？",
   "choices": [
    "13",
    "11",
    "17"
   ],
   "answer": 1,
   "hint": "先に12をひこう。",
   "why": "78−12＝66。66÷6＝11 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-015",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "x×7＋18＝67 のとき、xは？",
   "choices": [
    "9",
    "7",
    "14"
   ],
   "answer": 1,
   "hint": "先に18をひこう。",
   "why": "67−18＝49。49÷7＝7 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-016",
   "version": 1,
   "subject": "算数",
   "skills": [
    "計算"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "x×7＋24＝122 のとき、xは？",
   "choices": [
    "14",
    "16",
    "21"
   ],
   "answer": 0,
   "hint": "先に24をひこう。",
   "why": "122−24＝98。98÷7＝14 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-017",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{半径|はんけい}3cmの円の{面積|めんせき}は？（{円周率|えんしゅうりつ}は3.14）",
   "choices": [
    "9.42cm²",
    "18.84cm²",
    "28.26cm²"
   ],
   "answer": 2,
   "hint": "円の{面積|めんせき}＝{半径|はんけい}×{半径|はんけい}×{円周率|えんしゅうりつ}。",
   "why": "3×3×3.14＝28.26 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-018",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "{半径|はんけい}7cmの円の{面積|めんせき}は？（{円周率|えんしゅうりつ}は3.14）",
   "choices": [
    "21.98cm²",
    "153.86cm²",
    "43.96cm²"
   ],
   "answer": 1,
   "hint": "円の{面積|めんせき}＝{半径|はんけい}×{半径|はんけい}×{円周率|えんしゅうりつ}。",
   "why": "7×7×3.14＝153.86 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-019",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{半径|はんけい}5cmの円の{面積|めんせき}は？（{円周率|えんしゅうりつ}は3.14）",
   "choices": [
    "78.5cm²",
    "15.7cm²",
    "31.4cm²"
   ],
   "answer": 0,
   "hint": "円の{面積|めんせき}＝{半径|はんけい}×{半径|はんけい}×{円周率|えんしゅうりつ}。",
   "why": "5×5×3.14＝78.5 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-020",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 1,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{半径|はんけい}9cmの円の{面積|めんせき}は？（{円周率|えんしゅうりつ}は3.14）",
   "choices": [
    "28.26cm²",
    "56.52cm²",
    "254.34cm²"
   ],
   "answer": 2,
   "hint": "円の{面積|めんせき}＝{半径|はんけい}×{半径|はんけい}×{円周率|えんしゅうりつ}。",
   "why": "9×9×3.14＝254.34 だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-021",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "{底面積|ていめんせき}が25cm²、高さが12cmの{角柱|かくちゅう}の{体積|たいせき}は？",
   "choices": [
    "150cm³",
    "37cm³",
    "300cm³"
   ],
   "answer": 2,
   "hint": "{底面積|ていめんせき}が、高さの分だけ{積み重|つみかさ}なるよ。",
   "why": "25×12＝300 で、300cm³だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-022",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{底面積|ていめんせき}が36cm²、高さが10cmの{角柱|かくちゅう}の{体積|たいせき}は？",
   "choices": [
    "46cm³",
    "360cm³",
    "180cm³"
   ],
   "answer": 1,
   "hint": "{底面積|ていめんせき}が、高さの分だけ{積み重|つみかさ}なるよ。",
   "why": "36×10＝360 で、360cm³だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-023",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "{底面積|ていめんせき}が28cm²、高さが8cmの{角柱|かくちゅう}の{体積|たいせき}は？",
   "choices": [
    "36cm³",
    "112cm³",
    "224cm³"
   ],
   "answer": 2,
   "hint": "{底面積|ていめんせき}が、高さの分だけ{積み重|つみかさ}なるよ。",
   "why": "28×8＝224 で、224cm³だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-024",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "test",
   "prompt": "5000分の1の地図で8cmの長さは、本当は何m？",
   "choices": [
    "40000m",
    "400m",
    "40m"
   ],
   "answer": 1,
   "hint": "8cmの5000{倍|ばい}をmになおそう。",
   "why": "8×5000＝40000。cmをmになおして400mだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-025",
   "version": 1,
   "subject": "算数",
   "skills": [
    "図形"
   ],
   "level": 2,
   "ability": "基礎",
   "format": "choice",
   "use": "practice",
   "prompt": "1000分の1の地図で12cmの長さは、本当は何m？",
   "choices": [
    "12m",
    "120m",
    "12000m"
   ],
   "answer": 1,
   "hint": "12cmの1000{倍|ばい}をmになおそう。",
   "why": "12×1000＝12000。cmをmになおして120mだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-026",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "95枚の{折|お}り紙を、姉と妹で3：2に分けます。妹は何枚？",
   "choices": [
    "38枚",
    "57枚",
    "19枚"
   ],
   "answer": 0,
   "hint": "ぜんたいを5つに分けて考えよう。",
   "why": "1つ分は95÷5＝19。妹はその2つ分で38枚だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-027",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "144枚の{折|お}り紙を、姉と妹で5：4に分けます。妹は何枚？",
   "choices": [
    "64枚",
    "80枚",
    "16枚"
   ],
   "answer": 0,
   "hint": "ぜんたいを9つに分けて考えよう。",
   "why": "1つ分は144÷9＝16。妹はその4つ分で64枚だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-028",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "126枚の{折|お}り紙を、姉と妹で5：4に分けます。妹は何枚？",
   "choices": [
    "70枚",
    "14枚",
    "56枚"
   ],
   "answer": 2,
   "hint": "ぜんたいを9つに分けて考えよう。",
   "why": "1つ分は126÷9＝14。妹はその4つ分で56枚だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-029",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "100枚の{折|お}り紙を、姉と妹で3：2に分けます。妹は何枚？",
   "choices": [
    "20枚",
    "40枚",
    "60枚"
   ],
   "answer": 1,
   "hint": "ぜんたいを5つに分けて考えよう。",
   "why": "1つ分は100÷5＝20。妹はその2つ分で40枚だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-030",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "{仕入|しい}れね900円の品物に50％の{利益|りえき}を見こんで定価をつけ、定価の10％引きで売りました。売りねは？",
   "choices": [
    "1350円",
    "1215円",
    "1260円"
   ],
   "answer": 1,
   "hint": "まず定価を出し、そのあと10％引きを考えよう。",
   "why": "定価は1350円。その90％で1215円だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-031",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "{仕入|しい}れね500円の品物に20％の{利益|りえき}を見こんで定価をつけ、定価の10％引きで売りました。売りねは？",
   "choices": [
    "600円",
    "550円",
    "540円"
   ],
   "answer": 2,
   "hint": "まず定価を出し、そのあと10％引きを考えよう。",
   "why": "定価は600円。その90％で540円だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-032",
   "version": 1,
   "subject": "算数",
   "skills": [
    "{割合|わりあい}"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "{仕入|しい}れね600円の品物に50％の{利益|りえき}を見こんで定価をつけ、定価の10％引きで売りました。売りねは？",
   "choices": [
    "900円",
    "810円",
    "840円"
   ],
   "answer": 1,
   "hint": "まず定価を出し、そのあと10％引きを考えよう。",
   "why": "定価は900円。その90％で810円だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-033",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "7人の中から、班長と副班長を1人ずつ{選|えら}びます。{選|えら}び方は何通り？",
   "choices": [
    "49通り",
    "42通り",
    "21通り"
   ],
   "answer": 1,
   "hint": "班長が決まると、副班長になれるのは何人？",
   "why": "7×6＝42 通りだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-034",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "6人の中から、班長と副班長を1人ずつ{選|えら}びます。{選|えら}び方は何通り？",
   "choices": [
    "15通り",
    "30通り",
    "36通り"
   ],
   "answer": 1,
   "hint": "班長が決まると、副班長になれるのは何人？",
   "why": "6×5＝30 通りだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-035",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "5人の中から、班長と副班長を1人ずつ{選|えら}びます。{選|えら}び方は何通り？",
   "choices": [
    "20通り",
    "10通り",
    "25通り"
   ],
   "answer": 0,
   "hint": "班長が決まると、副班長になれるのは何人？",
   "why": "5×4＝20 通りだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-036",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "4人の中から、班長と副班長を1人ずつ{選|えら}びます。{選|えら}び方は何通り？",
   "choices": [
    "6通り",
    "16通り",
    "12通り"
   ],
   "answer": 2,
   "hint": "班長が決まると、副班長になれるのは何人？",
   "why": "4×3＝12 通りだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-037",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "7チームが、どのチームとも1回ずつ{試合|しあい}をします。ぜんぶで何{試合|しあい}？",
   "choices": [
    "10{試合|しあい}",
    "42{試合|しあい}",
    "21{試合|しあい}"
   ],
   "answer": 2,
   "hint": "AとB、BとAは同じ{試合|しあい}だよ。",
   "why": "7×6÷2＝21 {試合|しあい}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-038",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "6チームが、どのチームとも1回ずつ{試合|しあい}をします。ぜんぶで何{試合|しあい}？",
   "choices": [
    "15{試合|しあい}",
    "9{試合|しあい}",
    "30{試合|しあい}"
   ],
   "answer": 0,
   "hint": "AとB、BとAは同じ{試合|しあい}だよ。",
   "why": "6×5÷2＝15 {試合|しあい}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-039",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "4チームが、どのチームとも1回ずつ{試合|しあい}をします。ぜんぶで何{試合|しあい}？",
   "choices": [
    "12{試合|しあい}",
    "7{試合|しあい}",
    "6{試合|しあい}"
   ],
   "answer": 2,
   "hint": "AとB、BとAは同じ{試合|しあい}だよ。",
   "why": "4×3÷2＝6 {試合|しあい}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-040",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "5チームが、どのチームとも1回ずつ{試合|しあい}をします。ぜんぶで何{試合|しあい}？",
   "choices": [
    "20{試合|しあい}",
    "10{試合|しあい}",
    "8{試合|しあい}"
   ],
   "answer": 1,
   "hint": "AとB、BとAは同じ{試合|しあい}だよ。",
   "why": "5×4÷2＝10 {試合|しあい}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-041",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "6mの重さが210gの針金があります。同じ針金18mの重さは？",
   "choices": [
    "228g",
    "3780g",
    "630g"
   ],
   "answer": 2,
   "hint": "長さが何{倍|ばい}になると、重さも何{倍|ばい}？",
   "why": "長さが3{倍|ばい}なので、210×3＝630 gだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-042",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "6mの重さが210gの針金があります。同じ針金30mの重さは？",
   "choices": [
    "1050g",
    "240g",
    "6300g"
   ],
   "answer": 0,
   "hint": "長さが何{倍|ばい}になると、重さも何{倍|ばい}？",
   "why": "長さが5{倍|ばい}なので、210×5＝1050 gだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-043",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 2,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "6mの重さが210gの針金があります。同じ針金24mの重さは？",
   "choices": [
    "234g",
    "840g",
    "5040g"
   ],
   "answer": 1,
   "hint": "長さが何{倍|ばい}になると、重さも何{倍|ばい}？",
   "why": "長さが4{倍|ばい}なので、210×4＝840 gだよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-044",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "水そうを、A管だけだと12分、B管だけだと24分で満水にできます。両方使うと何分？",
   "choices": [
    "18分",
    "12分",
    "8分"
   ],
   "answer": 2,
   "hint": "水そう全体を1として、1分に入る{量|りょう}を考えよう。",
   "why": "1分に1/12と1/24、あわせて1/8入るので、8分だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-045",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "水そうを、A管だけだと10分、B管だけだと15分で満水にできます。両方使うと何分？",
   "choices": [
    "12.5分",
    "5分",
    "6分"
   ],
   "answer": 2,
   "hint": "水そう全体を1として、1分に入る{量|りょう}を考えよう。",
   "why": "1分に1/10と1/15、あわせて1/6入るので、6分だよ。",
   "source": "自作"
  },
  {
   "id": "g6-math-046",
   "version": 1,
   "subject": "算数",
   "skills": [
    "文章題"
   ],
   "level": 3,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "水そうを、A管だけだと6分、B管だけだと12分で満水にできます。両方使うと何分？",
   "choices": [
    "9分",
    "4分",
    "6分"
   ],
   "answer": 1,
   "hint": "水そう全体を1として、1分に入る{量|りょう}を考えよう。",
   "why": "1分に1/6と1/12、あわせて1/4入るので、4分だよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-001",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「推{敲|こう}」の意味は？",
   "choices": [
    "文章を暗記すること",
    "文章を何度も練り直すこと",
    "文章を消すこと"
   ],
   "answer": 1,
   "hint": "詩人が一字を考えつづけた話から来ているよ。",
   "why": "よりよい表現をさがして、文章を練り直すことだよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-002",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「水と油」に近い{関係|かんけい}は？",
   "choices": [
    "性質が合わず、まざり合わない",
    "とても仲がよい",
    "よくにている"
   ],
   "answer": 0,
   "hint": "まぜても、すぐ分かれるね。",
   "why": "たがいに性質が合わないことのたとえだよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-003",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "test",
   "prompt": "「先生がおっしゃいました」の「おっしゃる」は？",
   "choices": [
    "ふつうの言葉",
    "{尊敬語|そんけいご}",
    "けんじょう語"
   ],
   "answer": 1,
   "hint": "だれの動きを高めている？",
   "why": "相手の「言う」を高める{尊敬語|そんけいご}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-004",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "practice",
   "prompt": "「画竜点{睛|せい}を{欠|か}く」に合うのは？",
   "choices": [
    "絵がじょうず",
    "{最後|さいご}の{大切|たいせつ}な仕上げが足りない",
    "始めからやり直す"
   ],
   "answer": 1,
   "hint": "竜の絵に、{最後|さいご}に入れるのは？",
   "why": "ひとみを入れる仕上げがぬけている、という意味だよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-005",
   "version": 1,
   "subject": "国語",
   "skills": [
    "ことば"
   ],
   "level": 1,
   "ability": "知識",
   "format": "choice",
   "use": "test",
   "prompt": "文章の「{要旨|ようし}」とは？",
   "choices": [
    "筆者が一番{伝|つた}えたい中心の考え",
    "登場人物の名前",
    "一番長い段落"
   ],
   "answer": 0,
   "hint": "要約の、さらに中心だよ。",
   "why": "筆者の{主張|しゅちょう}の中心をまとめたものだよ。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-006",
   "version": 1,
   "subject": "国語",
   "skills": [
    "読解"
   ],
   "level": 2,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{便利|べんり}な道具がふえると、できることは増える。しかし、道具にまかせきりにすると、自分で考える機会は減る。{大切|たいせつ}なのは、使わないことではなく、何を自分でするかを{選|えら}ぶことだ。\\n筆者の考えに合うのは？",
   "choices": [
    "すべて道具にまかせよう",
    "道具にまかせることと、自分ですることを{選|えら}ぼう",
    "道具は使わない方がよい"
   ],
   "answer": 1,
   "hint": "「{大切|たいせつ}なのは」のあとを読もう。",
   "why": "使わないことではなく、{選|えら}ぶことが{大切|たいせつ}だと書いてあるね。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-007",
   "version": 1,
   "subject": "国語",
   "skills": [
    "読解"
   ],
   "level": 2,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "祖母の手は、いつも少し荒れていた。はずかしいと思っていたその手を、卒業式の朝、私は両手でにぎった。\\n「私」の{変化|へんか}は？",
   "choices": [
    "祖母をきらいになった",
    "祖母の手がきれいになった",
    "祖母への{感謝|かんしゃ}の気持ちを表せるようになった"
   ],
   "answer": 2,
   "hint": "前は「はずかしい」。今は何をした？",
   "why": "両手でにぎる行動に、{感謝|かんしゃ}の気持ちが表れているね。",
   "source": "自作"
  },
  {
   "id": "g6-jpn-008",
   "version": 1,
   "subject": "国語",
   "skills": [
    "読解"
   ],
   "level": 2,
   "ability": "理解",
   "format": "choice",
   "use": "test",
   "prompt": "A「宿題をなくせば自由な時間が増える」 B「宿題がないと、家で学ぶ{習慣|しゅうかん}が身につきにくい」。\\n二人が話し合いを深めるには？",
   "choices": [
    "宿題の{目的|もくてき}を{確|たし}かめ、両方の良さを生かす案を考える",
    "声の大きい方に決める",
    "相手の話を聞かない"
   ],
   "answer": 0,
   "hint": "二人とも{大切|たいせつ}にしていることは？",
   "why": "{目的|もくてき}にもどると、{量|りょう}や{選|えら}び方など新しい案が見つかるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-001",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "ろうそくが燃えたあとの空気で、増えているのは？",
   "choices": [
    "{酸素|さんそ}",
    "{二酸化炭素|にさんかたんそ}",
    "ちっ素"
   ],
   "answer": 1,
   "hint": "{石灰|せっかい}水を入れてふると？",
   "why": "{石灰|せっかい}水が白くにごるので、{二酸化炭素|にさんかたんそ}が増えたと分かるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-002",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "でんぷんを、別のものに{変|か}えるはたらきがあるのは？",
   "choices": [
    "なみだ",
    "あせ",
    "だ液"
   ],
   "answer": 2,
   "hint": "ごはんをよくかむと、あまくなるね。",
   "why": "だ液が、でんぷんを{変化|へんか}させるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-003",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "植物の葉に日光が当たるとできる養分は？",
   "choices": [
    "でんぷん",
    "{塩|しお}",
    "鉄"
   ],
   "answer": 0,
   "hint": "ヨウ素液で青むらさき色になるよ。",
   "why": "日光が当たると、葉ででんぷんができるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-004",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "{支点|してん}から左20cmに30gのおもり。右10cmに何gでつり合う？",
   "choices": [
    "30g",
    "15g",
    "60g"
   ],
   "answer": 2,
   "hint": "おもり×きょりが、左右で等しくなるよ。",
   "why": "20×30＝600。600÷10＝60gだよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-005",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "青色リトマス紙を赤くするのは？",
   "choices": [
    "アルカリ性の{水よう液|すいようえき}",
    "酸性の{水よう液|すいようえき}",
    "中性の{水よう液|すいようえき}"
   ],
   "answer": 1,
   "hint": "レモンのしるや、すを思い出そう。",
   "why": "酸性の{水よう液|すいようえき}は、青色リトマス紙を赤くするよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-006",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "月が光って見えるのは？",
   "choices": [
    "自分で光を出しているから",
    "地球の光だけを出しているから",
    "太陽の光を反射しているから"
   ],
   "answer": 2,
   "hint": "光っている側に、何がある？",
   "why": "月は、太陽の光を反射して光って見えるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-007",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "practice",
   "prompt": "{地層|ちそう}の中から{貝|かい}の化石が出ました。考えられることは？",
   "choices": [
    "昔、そこは火山だった",
    "昔、そこは水の{底|そこ}だった",
    "{貝|かい}が山を登った"
   ],
   "answer": 1,
   "hint": "{貝|かい}は、どこにすむ？",
   "why": "海や湖の{底|そこ}だった所が、陸になったと考えられるよ。",
   "source": "自作"
  },
  {
   "id": "g6-sci-008",
   "version": 1,
   "subject": "理科",
   "skills": [
    "{観察|かんさつ}"
   ],
   "level": 1,
   "ability": "思考",
   "format": "choice",
   "use": "test",
   "prompt": "血液を全身に送り出すのは？",
   "choices": [
    "胃",
    "肺",
    "心臓"
   ],
   "answer": 2,
   "hint": "むねに手を当ててみよう。",
   "why": "心臓がポンプのように血液を送り出しているよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-001",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{日本国憲法|にほんこくけんぽう}の三つの原則は、国民主権・平和主義と？",
   "choices": [
    "基本的人権の尊重",
    "多数決だけで決めること",
    "税金をなくすこと"
   ],
   "answer": 0,
   "hint": "一人一人を{大切|たいせつ}にする原則だよ。",
   "why": "基本的人権の尊重だよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-002",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{国会|こっかい}のおもな仕事は？",
   "choices": [
    "犯人を裁く",
    "{法律|ほうりつ}を決める",
    "{法律|ほうりつ}にもとづき{政治|せいじ}を行う"
   ],
   "answer": 1,
   "hint": "{立法|りっぽう}・行政・{司法|しほう}のうち、{立法|りっぽう}。",
   "why": "{国会|こっかい}は{法律|ほうりつ}を決める、{立法|りっぽう}の仕事をしているよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-003",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "test",
   "prompt": "三権分立の{目的|もくてき}は？",
   "choices": [
    "{選挙|せんきょ}をなくす",
    "一つの機関に力が集まりすぎないようにする",
    "仕事を早く終える"
   ],
   "answer": 1,
   "hint": "たがいに、見はり合っているよ。",
   "why": "{国会|こっかい}・{内閣|ないかく}・{裁判所|さいばんしょ}が、おたがいをおさえ合うしくみだよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-004",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "米作りが広まったころの{遺跡|いせき}は？",
   "choices": [
    "日光東照宮",
    "{三内丸山|さんないまるやま}{遺跡|いせき}",
    "{吉野ヶ里|よしのがり}{遺跡|いせき}"
   ],
   "answer": 2,
   "hint": "弥生時代の大きなむらだよ。",
   "why": "佐賀県の吉野ヶ里{遺跡|いせき}は、弥生時代の{遺跡|いせき}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-005",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "test",
   "prompt": "{聖徳太子|しょうとくたいし}（{厩戸王|うまやどのおう}）が{関|かか}わったとされるものは？",
   "choices": [
    "武家{諸法度|しょはっと}",
    "十七条の{憲法|けんぽう}",
    "大日本{帝国憲法|ていこくけんぽう}"
   ],
   "answer": 1,
   "hint": "役人の心がまえを示したものだよ。",
   "why": "役人の心がまえを示した、十七条の{憲法|けんぽう}だよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-006",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{江戸幕府|えどばくふ}を開いたのは？",
   "choices": [
    "織田信長",
    "豊臣秀吉",
    "徳川家康"
   ],
   "answer": 2,
   "hint": "1603年に、征夷大将軍になった人。",
   "why": "徳川家康が1603年に開いたよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-007",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "practice",
   "prompt": "{明治|めいじ}時代の初めに、近代的な工場として群馬県に作られたのは？",
   "choices": [
    "出島",
    "富岡製糸場",
    "大阪城"
   ],
   "answer": 1,
   "hint": "生糸を作る工場だよ。",
   "why": "外国の{技術|ぎじゅつ}を取り入れた、国の製糸場だよ。",
   "source": "自作"
  },
  {
   "id": "g6-soc-008",
   "version": 1,
   "subject": "社会",
   "skills": [
    "くらし"
   ],
   "level": 1,
   "ability": "理解",
   "format": "choice",
   "use": "test",
   "prompt": "{国際連合|こくさいれんごう}（国連）の、おもな{目的|もくてき}は？",
   "choices": [
    "世界の言葉を一つにすること",
    "一つの国を強くすること",
    "世界の平和と安全を守ること"
   ],
   "answer": 2,
   "hint": "1945年に作られたよ。",
   "why": "平和と安全を守り、国どうしの{協力|きょうりょく}を進めているよ。",
   "source": "自作"
  },
  {
   "id": "g6-eng-001",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"I went to Kyoto.\" の意味は？",
   "choices": [
    "京都に行きます",
    "京都に行きました",
    "京都に行きたいです"
   ],
   "answer": 1,
   "hint": "went は go の過去の形。",
   "why": "「行った」という、過去のことだよ。",
   "en": "I went to Kyoto.",
   "source": "自作"
  },
  {
   "id": "g6-eng-002",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"What do you want to be?\" は、何を聞いている？",
   "choices": [
    "{昨日|きのう}したこと",
    "将来なりたいもの",
    "今ほしいもの"
   ],
   "answer": 1,
   "hint": "be は「〜になる」。",
   "why": "将来の夢を聞いているよ。",
   "en": "What do you want to be?",
   "source": "自作"
  },
  {
   "id": "g6-eng-003",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "test",
   "prompt": "「とても楽しかった」は？",
   "choices": [
    "It will be fun.",
    "It is fun.",
    "It was fun."
   ],
   "answer": 2,
   "hint": "過去のことは was。",
   "why": "It was fun. だよ。",
   "en": "It was fun.",
   "source": "自作"
  },
  {
   "id": "g6-eng-004",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "\"I enjoyed fishing.\" したことは？",
   "choices": [
    "つりがきらい",
    "つりを楽しんだ",
    "つりをしたい"
   ],
   "answer": 1,
   "hint": "enjoyed は enjoy の過去の形。",
   "why": "「楽しんだ」という意味だよ。",
   "en": "I enjoyed fishing.",
   "source": "自作"
  },
  {
   "id": "g6-eng-005",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "test",
   "prompt": "\"We don't have a library.\" の意味は？",
   "choices": [
    "図書館がありません",
    "図書館へ行きません",
    "図書館があります"
   ],
   "answer": 0,
   "hint": "don't have は？",
   "why": "「持っていない＝ない」という意味だよ。",
   "en": "We don't have a library.",
   "source": "自作"
  },
  {
   "id": "g6-eng-006",
   "version": 1,
   "subject": "英語",
   "skills": [
    "会話"
   ],
   "level": 1,
   "ability": "伝達",
   "format": "choice",
   "use": "practice",
   "prompt": "「ぼくは医者になりたい」は？",
   "choices": [
    "I like doctors.",
    "I want to be a doctor.",
    "I was a doctor."
   ],
   "answer": 1,
   "hint": "want to be を使うよ。",
   "why": "I want to be a doctor. だよ。",
   "en": "I want to be a doctor.",
   "source": "自作"
  }
 ],
 "steps": [
  {
   "id": "g6-step-01",
   "version": 1,
   "subject": "算数",
   "level": 3,
   "prompt": "{面積|めんせき}の3/4が畑で、120m²です。土地全体は何m²？",
   "parts": {
    "cond": {
     "q": "何を聞かれている？",
     "choices": [
      "畑の{面積|めんせき}",
      "土地全体の{面積|めんせき}",
      "畑でない{面積|めんせき}"
     ],
     "answer": 1
    },
    "rel": {
     "q": "数と数は、どんな{関係|かんけい}？",
     "choices": [
      "全体から120m²をひくと3/4",
      "120m²の3/4が全体",
      "全体の3/4が120m²"
     ],
     "answer": 2
    },
    "fig": {
     "q": "合っている図は？",
     "choices": [
      [
       [
        "全体",
        60,
        "？（4つ分）"
       ],
       [
        "畑",
        45,
        "120m²（3つ分）"
       ]
      ],
      [
       [
        "全体",
        60,
        "120m²（4つ分）"
       ],
       [
        "畑",
        45,
        "？（3つ分）"
       ]
      ]
     ],
     "answer": 0
    },
    "eq": {
     "q": "式は？",
     "choices": [
      "120÷3×4",
      "120×3÷4",
      "120−3÷4"
     ],
     "answer": 0
    },
    "calc": {
     "q": "計算して、答えを書こう",
     "a": 160,
     "unit": "m²"
    }
   },
   "hint": "3つ分が120。1つ分は？"
  },
  {
   "id": "g6-step-02",
   "version": 1,
   "subject": "算数",
   "level": 2,
   "prompt": "縦と横の比が3：5の{旗|はた}を作ります。横を90cmにすると、縦は何cm？",
   "parts": {
    "cond": {
     "q": "何を聞かれている？",
     "choices": [
      "横の長さ",
      "縦の長さ",
      "{旗|はた}の{面積|めんせき}"
     ],
     "answer": 1
    },
    "rel": {
     "q": "数と数は、どんな{関係|かんけい}？",
     "choices": [
      "8つ分が90cm",
      "3つ分が90cm",
      "5つ分が90cm"
     ],
     "answer": 2
    },
    "fig": {
     "q": "合っている図は？",
     "choices": [
      [
       [
        "横",
        30,
        "？（3つ分）"
       ],
       [
        "縦",
        50,
        "90cm（5つ分）"
       ]
      ],
      [
       [
        "横",
        50,
        "90cm（5つ分）"
       ],
       [
        "縦",
        30,
        "？（3つ分）"
       ]
      ]
     ],
     "answer": 1
    },
    "eq": {
     "q": "式は？",
     "choices": [
      "90÷5×3",
      "90÷3×5",
      "90−3×5"
     ],
     "answer": 0
    },
    "calc": {
     "q": "計算して、答えを書こう",
     "a": 54,
     "unit": "cm"
    }
   },
   "hint": "横は、いくつ分？"
  }
 ],
 "measure": [
  {
   "id": "g6-mea-1",
   "version": 1,
   "kind": "長さ",
   "unit": "m",
   "title": "影で高さをはかる",
   "task": "棒と木の影をはかり、比で木の高さを求めよう。先によそうしよう。",
   "ask": "同じ{時刻|じこく}にはかるのは、なぜ？"
  },
  {
   "id": "g6-mea-2",
   "version": 1,
   "kind": "時間",
   "unit": "分",
   "title": "{計画|けいかく}と本当",
   "task": "今日の自主学習の時間を{計画|けいかく}し、本当の時間をはかろう。",
   "ask": "ずれた理由と、明日の{工夫|くふう}は？"
  }
 ],
 "missions": [
  {
   "id": "g6-mis-1",
   "title": "未来の町会議",
   "read": "今の町で、よい所とこまっている所は？",
   "try": "町の地図に、あったらよいものを二つかき、だれが助かるか考えよう。",
   "tell": "3分で提案し、反対の{意見|いけん}にも答えよう。",
   "parent": "理由と、だれのためかを聞く。"
  }
 ]
})
