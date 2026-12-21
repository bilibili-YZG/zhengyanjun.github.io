/* DLC 战役：雪镇跨年 · 四班 Forever
   解锁方式：在 DLC 详情页输入口令（见 dlc-registry.js）。
   故事线：礼物里装着大家「今年最想记住的小事」；把五条街的礼物送到钟楼广场，大钟才会在零点把这一年的故事讲给新的一年听。
   两章：雪镇欢庆（6 关，含 5 个报幕节目）→ 零点倒数（钟楼 Boss「零点钟魔」）。
   每一关后是「报幕环节」——每一页都带一段动画（幕布 / 雪镇 / 报幕 / 钟楼 / 钟魔 / 烟花）。
   ⭐ 要换成你们班的节目：只改下面的 SHOW 和 BETWEEN 数组（节目名），其他不用动。 */
(function(){
var BETWEEN=['诗朗诵《雪落的声音》','歌舞《冰湖上的星星》','小品《灯会奇遇》','合唱《把愿望放上天》','舞台剧《钟楼下的约定》'];
var SHOW=['舞蹈《新年的第一束光》','器乐《雪镇夜曲》','全班大合唱《四班 Forever》'];

var THEMES={
 t_ny1:{name:'雪镇夜',base:'snow',sky:['#0b1233','#4a5a96'],far:'#34426e',mid:'#2a3560',top:'#f4fcff',body:'#7f94bc',dark:'#4f6290',accent:'#ffd23f',glow:'#ffe9a8',music:'SnowdinTown',bossMusic:'SnowdinTown',bpm:100,weather:'snow'},
 t_ny2:{name:'钟楼',base:'snow',sky:['#1a0a2a','#5a2a4a'],far:'#3a1f4a',mid:'#4a2a56',top:'#ffe9f0',body:'#7a5a8a',dark:'#4a2f5a',accent:'#ff9ad5',glow:'#ffd9ec',music:'fresh',bossMusic:'fresh',bpm:100,weather:'snow',wx:{n:46,c:'#ffd23f',vy:34,vx:8,r:2.6,glow:1}}
};
L15.registerThemes(THEMES);

var CHAPTERS=[
 {id:'ny1',name:'雪镇欢庆',subtitle:'彩灯、气球、礼炮和烟花。五条街的礼物里，装着大家今年最想记住的小事。',biome:'t_ny1',
  intro:[
   'ny_town|雪镇的跨年夜有个老规矩：每个人把今年最想记住的一件小事写进礼物，送到钟楼广场。零点一到，大钟会把它们讲给新的一年听。',
   'ny_town|可今晚，一阵怪风把礼物和愿望签吹得满街都是。五条街的灯还没亮全，大钟也迟迟没有响……',
   'ny_town|报幕员：联欢会就要开始了！老师，请您沿着雪镇的五个街区走一趟，把散落的礼物带回钟楼广场吧。',
   'ny_town|我：好，就从雪镇广场开始。'],
  between:[
   ['ny_curtain|【报幕】雪镇广场的灯亮了！第一份礼物回到钟楼广场，第一张节目卡也找到了。',
    'ny_intermission|【报幕】第一个节目，请欣赏：'+BETWEEN[0],
    'ny_intermission|【报幕】谢谢！下一站是冰湖——湖面结了冰，礼物都滑到冰上去了。'],
   ['ny_curtain|【报幕】冰湖上的礼物都捞回来啦！冰灯把湖面照得像落了一湖星星。',
    'ny_intermission|【报幕】第二个节目，请欣赏：'+BETWEEN[1],
    'ny_intermission|【报幕】掌声送给冰湖边的同学们！老师，前面就是灯会长街——今天的长街，好像有几盏灯不太亮……'],
   ['ny_curtain|【报幕】灯会长街亮起来啦！长长的灯河一路照到了钟楼。',
    'ny_intermission|【报幕】第三个节目，请欣赏：'+BETWEEN[2],
    'ny_intermission|【报幕】谢谢！礼炮巷已经为老师准备好了烟花，请继续向前！'],
   ['ny_curtain|【报幕】礼炮声响了十下，每一响都带回了一份礼物、一句祝福。',
    'ny_intermission|【报幕】第四个节目，请欣赏：'+BETWEEN[3],
    'ny_intermission|【报幕】谢谢！钟楼广场的舞台，就差最后一盏灯了。'],
   ['ny_curtain|【报幕】钟楼广场的舞台亮啦！五条街的礼物，终于全部到齐。',
    'ny_intermission|【报幕】第五个节目，请欣赏：'+BETWEEN[4],
    'ny_intermission|【报幕】谢谢！可是……钟楼的大钟怎么还没有响？老师，最后的报幕台在等您。']],
  outro:[
   'ny_intermission|【报幕】最后一张节目卡归位！今晚的节目单，演完了——',
   'ny_intermission|【报幕】第六个节目，请欣赏：'+SHOW[0],
   'ny_intermission|【报幕】谢谢！接下来，是今晚的压轴节目：'+SHOW[1],
   'ny_intermission|【报幕】可就在掌声最响的时候，钟楼上的指针，还是死死停在 11 点 59 分。',
   'ny_clock|钟楼里传来一声闷闷的叹息：“不许走……今年还没过完呢……”',
   'ny_intermission|【报幕】老师，大钟里好像住着一个不肯让今年离开的钟魔。请您到钟楼里，把最后一个节目演完吧！']},
 {id:'ny2',name:'零点倒数',subtitle:'大钟不肯报时，指针停在 11 点 59 分。老师登上钟楼，面对想让今年永远不结束的钟魔。',biome:'t_ny2',
  intro:[
   'ny_clock|钟楼里，分针一格一格爬向十二点，却在最后一格前停住了。',
   'ny_clock|守钟人：每到跨年夜，大钟都会把大家写下的心愿讲给新年听。可今晚，它被一个怕被忘记的小家伙抱住了。',
   'ny_midnight|零点钟魔：“我才不要让时间往前走！一到明年，大家就把今年忘了！”',
   'ny_midnight|我：“不会的。你看，每一份礼物里都写着今年最想记住的事。我们带着它们，才能走到明年。”',
   'ny_midnight|零点钟魔：“那……那你们得先让我相信，你们真的记得！”'],
  outro:[
   'ny_fireworks|钟魔手里的指针一松，时间又重新走了起来。',
   'ny_fireworks|当——当——当——钟声响彻雪镇。',
   'ny_fireworks|全镇的人一起数：十、九、八、七、六、五、四、三、二、一——',
   'ny_fireworks|新年快乐！']}
];
CHAPTERS.forEach(function(c){c.levels=(L15.LEVELS[c.id]||[]).filter(Boolean)});

window.CAMPAIGN_NEWYEAR={
 format:'line15-campaign',
 version:3,
 rev:L15.REV,
 name:'雪镇跨年 · 四班 Forever',
 isDLC:true,
 themes:THEMES,
 unlockCondition:{type:'password'},
 prologue:[
  'ny_curtain|【报幕】各位老师、各位同学，晚上好！欢迎来到四班元旦联欢会！',
  'ny_curtain|【报幕】今晚的节目，由一段小小的冒险串起来——故事的主角，就是台上的这位老师。',
  'ny_town|【报幕】雪镇的跨年夜，有一口会讲心愿的大钟。全镇的人会把今年最想记住的小事写进礼物，送到钟楼广场。',
  'ny_town|【报幕】可今夜，礼物被风吹散了，大钟也没有响。故事，就从这里开始——'],
 prologueBiome:'t_ny1',
 ending:{title:'新年快乐',shardName:'份礼物',win:'每一份礼物都送到了钟楼广场。新的一年，四班 Forever！',lose:'还有 {n} 份礼物留在了雪镇的角落里——明年再去找找吧。'},
 chapters:CHAPTERS,
 epilogue:[
  'ny_fireworks|零点的烟花一朵接一朵，在雪镇上空炸开。',
  'ny_fireworks|钟魔抱着自己的钟，又哭又笑：“原来新的一年，不是把今年丢掉……是带着今年一起走。”',
  'ny_fireworks|守钟人：大钟说，它听见了雪镇每个人写下的心愿。',
  'ny_fireworks|大钟：有人记得接力赛的加油声，有人记得分来的一只手套，有人记得停电时的歌。',
  'ny_fireworks|大钟：有人记得做对的那道题，有人记得一句“路上小心”。',
  'ny_fireworks|我：还有一张空白的——现在可以填上了：今晚，大家都在。',
  'ny_fireworks|【报幕】联欢会还没有结束！最后，请欣赏压轴节目：'+SHOW[2],
  'ny_fireworks|【报幕】请全体同学上台——让我们一起迎接新的一年！',
  'ny_fireworks|【报幕】新年快乐！四班——Forever！',
  'ny_fireworks|——（雪镇跨年 · 完）——']
};

if(window.L15&&!L15.DLC_CAMPAIGNS)L15.DLC_CAMPAIGNS=[];
if(window.L15)L15.DLC_CAMPAIGNS.push(window.CAMPAIGN_NEWYEAR);
})();
