// アプリの版と、読みこむファイルの一覧。画面・オフライン・公開の全部がここだけを見る。
// 教材を足す: packs に1行。機能を足す: scripts に1行。どちらかを変えたら build を1つ上げる。
;(g=>{const packs=['data/packs/g3-core.js','data/packs/g4-core.js','data/packs/g5-core.js','data/packs/g6-core.js','data/packs/g3-plus.js','data/packs/g3-map.js','data/packs/g46-number.js','data/packs/g4-plus.js','data/packs/g5-plus.js','data/packs/g6-plus.js'],
 M=g.MANIFEST={app:'0.11.0',build:1,local:[],
 scripts:['js/core.js','js/ui.js','js/formats.js','js/materials.js','js/store.js','js/voice.js','js/backup.js',...packs,'data/events.js','data/world.js','data/world-more.js','data/game.js','data/friends.js','data/talk.js','data/readings.js','data/themes.js','data/changelog.js','js/ai.js','js/art.js','js/art-chara.js','js/art-chara2.js','js/game.js','js/adapt.js','js/tutor.js','js/memo.js','js/study.js','js/print.js','js/learn.js','js/room.js','js/adventure.js','js/stage.js','js/talk.js','js/sky.js','js/world.js','js/future.js','js/works.js','js/oral.js','js/redpen.js','js/growth.js','js/parent.js','js/reader.js','js/sources.js','js/app.js'],
 assets:['./','index.html','practice.html','css/style.css','css/game.css','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','data/manifest.js','js/boot.js']}
 M.cache='manabi-'+M.app+'-'+M.build})(self)
