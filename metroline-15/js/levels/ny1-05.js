/* ny1-05 钟楼广场 —— 雪镇跨年 · 第 1 章 第 5 关（120 格宽：跨年舞台 → 灯笼高台 → 钟楼门前） */
L15.addLevel('ny1',5,L15.R("05 · 钟楼广场",'t_ny1',120,26,"把最后一批礼物送到钟楼广场的舞台前，找到守钟人（礼物不强制收集）","钟楼广场上，舞台的灯一盏盏亮起来。可钟楼里的大钟，还没有响……",function(b){
 var G=b.G,C=L15.CELL,S=L15.S;
 b.o('scooter',4,b.G-2);
 b.floors([[0,120]]);b.base();
 b.o('bunting',0,3,{},{w:24});b.o('bunting',24,3,{},{w:24});b.o('bunting',48,3,{},{w:24});b.o('bunting',72,3,{},{w:24});b.o('bunting',96,3,{},{w:24});
 b.o('clocktower',112,G-12,{});b.o('snowhouse',2,G-5,{});b.o('partytree',11,G-6,{});b.o('partytree',56,G-6,{});b.o('partytree',78,G-6,{});
 b.o('stagebanner',24,7,{},{w:12,h:2});b.o('stagebanner',104,6,{},{w:10,h:2});
 b.o('balloons',18,G-4,{});b.o('balloons',69,G-4,{});b.o('firetower',88,G-6,{});b.o('giftpile',110,G-1,{});
 for(var x=4;x<118;x+=8){b.o('lamp',x,5)}

 /* ---------- 广场入口（0-20） ---------- */
 b.on('host',6,G,{},{say:S('报幕员：老师，您来啦！五条街的礼物都快到齐了，钟楼广场的舞台正在等您。','报幕员：舞台上的灯亮起来，跨年联欢会的最后一个节目才能开始。','报幕员：守钟人在钟楼门口等您——可他说，大钟今晚好像不太对劲……')});
 b.o('checkpoint',12,G-2);b.o('gift',9,G-3);b.o('candy',15,G-3);
 b.plats([[14,G-4,5]]);b.o('gift',16,G-6);

 /* ---------- 跨年舞台（20-56） ---------- */
 b.fill(20,G-4,8,4,C.brick);
 b.on('mate',24,G-4,{tex:'a'},{say:S('四班同学：老师！我们的舞台搭好啦！','四班同学：气球串、彩灯串都挂好了，就等您把最后一批礼物送上来！')});
 b.o('gift',22,G-6);b.o('gift',26,G-6);
 b.on('snowling',33,G,{range:4});
 b.plats([[31,G-6,5],[40,G-4,5],[48,G-7,4]]);
 b.o('gift',33,G-8);b.o('gift',42,G-6);b.o('gift',50,G-9);
 b.o('lightstring',37,G-10,{period:3.2,phase:0},{h:8});
 b.o('balloon',39,G-9,{range:5});
 b.on('toysoldier',45,G,{range:5});
 b.o('checkpoint',53,G-2);b.o('candy',51,G-3);

 /* ---------- 灯笼高台（56-96） ---------- */
 b.fill(60,G-4,5,4,C.brick);b.on('rocketeer',62,G-4,{});b.o('gift',64,G-6);
 b.plats([[63,G-8,4],[71,G-6,5],[79,G-9,6],[88,G-6,4],[95,G-4,5]]);
 b.o('gift',65,G-10);b.o('gift',73,G-8);b.o('gift',82,G-11);b.o('gift',90,G-8);b.o('gift',97,G-6);
 b.o('candy',75,G-8);b.o('cake',92,G-8);
 b.o('lightstring',86,G-10,{period:3.2,phase:0.5},{h:8});
 b.o('balloon',70,G-9,{range:5});b.o('balloon',85,G-10,{range:5});
 b.on('snowling',76,G,{range:5});b.on('clown',80,G,{range:4});
 b.o('checkpoint',68,G-2);b.o('sparkler',67,G-3);
 b.o('checkpoint',90,G-2);b.o('ribbongate',100,G-5,{period:4,phase:0},{h:5});
 b.fill(99,G-9,4,4,C.brick);

 /* ---------- 钟楼门前（96-120） ---------- */
 b.o('checkpoint',104,G-2);b.o('candy',102,G-3);b.o('gift',106,G-3);
 b.plats([[103,G-4,5]]);b.o('gift',105,G-6);
 b.o('cake',108,G-3);b.o('gift',111,G-3);
 b.on('bellkeeper',113,G,{},{say:S('守钟人：老师，您终于到了。','守钟人：广场的灯全亮了，可大钟还是停在 11 点 59 分，怎么也不肯走。','守钟人：钟楼里好像住着什么东西……老师，上去看看吧。')});
 b.on('talkonce',18,G,{},{say:S('心愿签：“想记住每天放学那句‘路上小心’。”','我：原来他们都听见了。')});
}));
