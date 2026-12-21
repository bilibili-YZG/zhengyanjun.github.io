/* ny1-06 报幕终章 —— 雪镇跨年 · 第 1 章 第 6 关（100 格宽：最后的舞台 · 节目卡 · 全员谢幕） */
L15.addLevel('ny1',6,L15.R("06 · 报幕终章",'t_ny1',100,26,"站上最后的舞台，把最后一份心愿送到报幕台，为雪镇报幕（礼物不强制收集）","幕布缓缓拉开，追光落在老师身上。台下的同学们，都在等最后一句报幕词……",function(b){
 var G=b.G,C=L15.CELL,S=L15.S;
 b.o('scooter',4,b.G-2);
 b.floors([[0,100]]);b.base();
 b.o('bunting',0,3,{},{w:24});b.o('bunting',24,3,{},{w:24});b.o('bunting',48,3,{},{w:24});b.o('bunting',72,3,{},{w:24});
 b.o('stagebanner',6,6,{},{w:10,h:2});b.o('stagebanner',44,6,{},{w:12,h:2});b.o('stagebanner',82,6,{},{w:12,h:2});
 b.o('streamers',18,3,{},{h:4});b.o('streamers',40,3,{},{h:4});b.o('streamers',67,3,{},{h:4});b.o('streamers',90,3,{},{h:4});
 b.o('balloons',30,G-4,{});b.o('balloons',58,G-4,{});b.o('balloons',84,G-4,{});
 b.o('firetower',27,G-6,{});b.o('firetower',65,G-6,{});b.o('giftpile',78,G-1,{});b.o('giftpile',93,G-1,{});
 b.o('snowhouse',2,G-5,{});b.o('partytree',12,G-6,{});b.o('partytree',96,G-6,{});
 for(var x=4;x<98;x+=8){b.o('lamp',x,5)}

 /* ---------- 后台入口（0-20）：报幕员把话筒交给老师 ---------- */
 b.on('host',5,G,{},{say:S('报幕员：最后一个节目——《报幕终章》！请老师站上舞台中央！','报幕员：五条街的礼物，就是五张节目卡。把它们带到报幕台，今晚的节目就圆满了。','报幕员：舞台的幕布和彩灯串都还在排练，老师小心脚下的节拍哦～')});
 b.o('checkpoint',11,G-2);b.o('gift',8,G-3);b.o('candy',14,G-3);
 b.plats([[14,G-4,5]]);b.o('gift',16,G-6);

 /* ---------- 第一幕 · 彩带幕布（20-48） ---------- */
 b.fill(20,G-9,4,4,C.brick);b.o('ribbongate',21,G-5,{period:4,phase:0},{h:5});
 b.fill(25,G-4,5,4,C.brick);b.on('clown',27,G-4,{range:4});b.o('gift',29,G-6);
 b.plats([[33,G-6,5],[41,G-4,5]]);
 b.o('gift',35,G-8);b.o('gift',43,G-6);b.o('candy',37,G-8);
 b.o('lightstring',37,G-10,{period:3.2,phase:0.2},{h:8});
 b.o('balloon',38,G-9,{range:5});
 b.on('toysoldier',39,G,{range:5});
 b.o('checkpoint',45,G-2);b.o('sparkler',47,G-3);

 /* ---------- 第二幕 · 礼炮与掌声（48-80） ---------- */
 b.plats([[50,G-4,5],[58,G-6,5],[66,G-4,5]]);
 b.o('gift',52,G-6);b.o('gift',60,G-8);b.o('gift',68,G-6);
 b.o('popper',50,G-1);b.o('cake',70,G-3);
 b.o('balloonrow',54,G-2,{dx:20,speed:110,phase:0.4},{h:2});
 b.o('lightstring',56,G-9,{period:3.2,phase:0},{h:8});
 b.on('clown',62,G,{range:4});b.on('snowling',68,G,{range:5});
 b.fill(72,G-4,6,4,C.brick);b.on('rocketeer',74,G-4,{});b.o('gift',77,G-6);
 b.o('checkpoint',75,G-2);

 /* ---------- 终幕 · 报幕台（80-100） ---------- */
 b.fill(80,G-9,4,4,C.brick);b.o('ribbongate',81,G-5,{period:4,phase:0.5},{h:5});
 b.plats([[86,G-4,5]]);b.o('gift',88,G-6);
 b.o('cake',86,G-3);b.o('candy',94,G-3);
 b.on('host',92,G,{},{say:S('报幕员：五张节目卡都到齐了！','报幕员：请老师替雪镇报幕——今晚的最后一个节目，是全体同学一起说的：新年快乐！','报幕员：大钟还没响……请老师再上一层，去钟楼里看看究竟是谁舍不得这一年吧。')});
 b.o('gift',91,G-3);
 b.on('talkonce',89,G,{},{say:S('心愿签（空白）：“留给老师。您今年最想记住什么？”','我：就记住今晚吧——大家都在。')});
}));
