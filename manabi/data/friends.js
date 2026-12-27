// なかま。ステージを1つクリアすると、順番に1ぴきずつ出会う（くじではない）。区切りは | ：名前|形|色|耳|かざり|ひとこと
window.FRIENDS=(o=>Object.entries(o).flatMap(([r,t])=>t.trim().split('\n').map((l,i)=>{const[name,shape,color,ear,deco,line]=l.split('|');return{id:r+'-'+(i+1),region:r,n:i+1,name,shape,color,ear,deco,line}})))({
forest:`コトハ|leaf|#7fd0a4|sprout|a|葉っぱのうらに、ことばをかくしているんだ。
ポエムン|drop|#f7a6c0|cat|flower|気持ちにぴったりのことばを見つけると、体が光るよ。
ヨミリス|round|#e2a36b|cat|belly|お話は、二回読むと、ちがう所が見えてくるよ。
モジモコ|cloud|#9ccdf2|none|a|漢字は、部分に分けるとおぼえやすいよ。
フクフミ|bell|#b79be6|horn|star|手紙は、時間をこえてとどくんだ。
オトギノオウ|round|#5fb98c|crown|flower|きみの読んだ数だけ、森は大きくなるよ。`,
cave:`カゾエール|box|#a48be0|horn|num|分からない時は、図をかくんだ。ぼくもそうする。
ピカロック|leaf|#76c3e6|none|star|答えを出したら、問題の文にもどってみて。
マルタス|round|#f5c04e|ant|num|たし算とひき算は、せなか合わせの友だち。
ワリコミ|bell|#f08a6a|cat|spots|あまりは、すてちゃだめ。意味を考えてね。
シキブロ|box|#6fb7a8|horn|num|式は、短い文なんだよ。
ダイスウオウ|box|#7a62cf|crown|star|むずかしい問題ほど、小さく分けるのじゃ。`,
sea:`メモリン|drop|#5fbbe0|none|ruler|0の線を合わせるのが、ぼくのじまん。
リットン|drop|#8fd8ea|sprout|drop|1Lは、1000mL。コップ何ばい分かな？
グラムタン|bell|#f7a6c0|long|belly|手で持ってくらべるのも、りっぱなはかり方。
トケイガイ|round|#f5c04e|ant|star|短いはりを、先に見てね。
キロジラ|cloud|#6b9fe0|none|ruler|1kmは、歩いて15分くらいだよ。
オオウナバラ|cloud|#4a86cf|crown|drop|単位をそろえれば、どんな海もわたれる。`,
lab:`タネモン|leaf|#8fcf7a|sprout|belly|ぼくが大きくなるには、水と空気とあたたかさがいるよ。
ビリット|drop|#f5cf4e|ant|bolt|電気は、ぐるっと一周できないと進めないんだ。
カゲロン|bell|#8d86b8|cat|none|太陽の反対がわで、いつも待ってるよ。
ジシャクン|box|#ef7d7d|horn|spots|にた者どうしは、おし合っちゃうの。
オトノコ|round|#f0a6d8|long|star|ふるえるのをやめると、しずかになるよ。
ハカセキング|round|#5fb0b8|crown|bolt|「なぜ？」は、一番の宝物じゃ。`,
kingdom:`チズマル|box|#e9c98a|cat|map|上が北。まよったら、思い出して。
ミチシルベ|bell|#7fc2a0|horn|map|目じるしを三つおぼえると、帰れるよ。
イチバン|round|#f08a6a|long|belly|お店の人の工夫、いくつ見つけた？
ムカシロウ|bell|#b98a6b|none|spots|おじいちゃんのお話は、生きている歴史だよ。
マモルン|round|#ef6f7f|horn|star|みんなの安全を、かげで守る人がいるんだ。
クニノオウ|box|#c28be0|crown|map|町は、たくさんの仕事でできておる。`,
islands:`ハローバー|cloud|#8fd0f0|wing|abc|Hello! まちがえても、通じればうれしいね。
アップルン|round|#ef6f6f|sprout|abc|I like apples. きみは何がすき？
レフトン|bell|#a48be0|cat|map|Turn left! 左だよ。
サンキュー|drop|#f5c04e|long|flower|Thank you は、世界で使えるまほう。
カラーズ|leaf|#f48fb1|ant|spots|red, blue, yellow. 色を英語で言ってみよう。
ワールドン|round|#4fa3d8|crown|abc|The world is waiting. 世界が待っているよ。`,
mountain:`レイノスケ|round|#f0e6d2|cat|belt|れいは、相手を大切に思うしるし。
イキスウ|cloud|#bfe3f2|none|belly|つかれたら、ゆっくり息をはこう。
イッポン|bell|#8fcf9a|horn|belt|きのうより一回だけ、でいいんだ。
ヤスミン|cloud|#c9b7ee|long|belly|休むのも、しゅぎょうのうち。ぐう。
カゼハヤ|drop|#7fd0d8|wing|belt|足のうらで、地面を感じてごらん。
ヤマノシショウ|round|#b98a6b|crown|belt|つづけた者だけが見る、けしきがある。`,
future:`ユメタネ|drop|#ffc2d6|sprout|star|夢は、いくつまいてもいいんだよ。
ナゼナニ|round|#8fd0f0|ant|window|「知りたい」の光が、まどを明るくするんだ。
シゴトン|box|#f5b36b|cat|window|どのしごとも、だれかを助けているよ。
ミチカエ|bell|#9adbb5|long|star|道は、とちゅうでかえていいんだ。
ホシノコ|leaf|#8f7be0|wing|star|きみの「すき」が、星になってふえていくよ。
ミライオウ|round|#e58bc0|crown|window|まだ見ぬきみに、会うのが楽しみじゃ。`})
