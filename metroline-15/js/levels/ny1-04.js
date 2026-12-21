/* ny1-04 礼炮巷 —— 雪镇跨年 · 第 1 章 第 4 关（116 格宽：礼炮阵 · 气球串 · 烟花巷） */
L15.addLevel('ny1',4,L15.R("04 · 礼炮巷",'t_ny1',116,26,"踩着节拍穿过礼炮巷，把祝福送到钟楼广场（礼物不强制收集）","礼炮巷里，引线「嘶嘶」地烧着。礼花一朵接一朵升上夜空，祝福也跟着亮了起来。",function(b){
 var G=b.G,C=L15.CELL,S=L15.S;
 b.o('scooter',4,b.G-2);
 b.floors([[0,116]]);b.base();
 b.o('bunting',0,3,{},{w:24});b.o('bunting',24,3,{},{w:24});b.o('bunting',48,3,{},{w:24});b.o('bunting',72,3,{},{w:24});b.o('bunting',96,3,{},{w:20});
 b.o('snowhouse',15,G-5,{});b.o('snowhouse',106,G-5,{});b.o('partytree',12,G-6,{});b.o('partytree',86,G-6,{});b.o('firetower',17,G-6,{});b.o('firetower',64,G-6,{});b.o('firetower',96,G-6,{});
 b.o('stagebanner',4,6,{},{w:10,h:2});b.o('balloons',36,G-4,{});b.o('balloons',74,G-4,{});b.o('giftpile',103,G-1,{});
 for(var x=6;x<114;x+=10){b.o('lamp',x,5)}

 /* ---------- 巷口（0-16） ---------- */
 b.on('mate',6,G,{tex:'b'},{say:S('四班同学：老师！前面是礼炮巷，引线的火花会一个接一个炸过去。','四班同学：礼炮口亮起来的时候就跳上屋顶，或者等它炸完再过！','四班同学：气球串会在地上飘来飘去，看准了再跳哦～')});
 b.o('checkpoint',12,G-2);b.o('gift',9,G-3);b.o('candy',14,G-3);
 b.plats([[16,G-4,5]]);b.o('gift',18,G-6);

 /* ---------- 第一段礼炮阵（16-48） ---------- */
 b.o('salute',20,G-1,{period:4,phase:0},{w:10,h:1});
 b.o('balloonrow',22,G-2,{dx:26,speed:120,phase:0.15},{h:2});
 b.plats([[28,G-5,5]]);b.o('gift',30,G-7);
 b.on('snowling',34,G,{range:4});
 b.o('salute',36,G-1,{period:3.6,phase:0.25},{w:8,h:1});
 b.plats([[34,G-4,4]]);b.o('gift',38,G-6);
 b.o('sparkler',41,G-3);
 b.o('checkpoint',45,G-2);

 /* ---------- 礼炮高台（48-84） ---------- */
 b.fill(48,G-4,6,4,C.brick);b.on('rocketeer',50,G-4,{});b.o('gift',52,G-6);
 b.o('salute',56,G-1,{period:4,phase:0.5},{w:12,h:1});
 b.plats([[56,G-5,5],[65,G-7,5],[74,G-4,5]]);
 b.o('gift',58,G-7);b.o('gift',67,G-9);b.o('gift',76,G-6);
 b.o('candy',60,G-7);
 b.o('balloonrow',61,G-2,{dx:30,speed:120,phase:0.5},{h:2});
 b.o('lightstring',70,G-10,{period:3.2,phase:0},{h:8});
 b.on('clown',68,G,{range:4});b.on('toysoldier',80,G,{range:5});
 b.o('salute',82,G-1,{period:3.6,phase:0},{w:10,h:1});
 b.o('checkpoint',78,G-2);b.o('cake',80,G-3);

 /* ---------- 巷尾 · 钟楼广场前的最后一段（84-116） ---------- */
 b.o('checkpoint',87,G-2);
 b.fill(90,G-4,5,4,C.brick);b.on('rocketeer',92,G-4,{});b.o('gift',95,G-6);
 b.o('salute',98,G-1,{period:4,phase:0.2},{w:10,h:1});
 b.plats([[96,G-4,5],[105,G-6,5]]);
 b.o('gift',98,G-6);b.o('gift',107,G-8);b.o('candy',100,G-6);
 b.o('balloon',109,G-8,{range:5});
 b.o('sparkler',108,G-3);b.o('cake',111,G-3);
 b.on('mate',110,G,{tex:'c'},{say:S('四班同学：礼炮巷也通关啦！每一发礼炮里装的，都是大家写给新年的愿望。','四班同学：听说钟楼的大钟今年不肯报时……老师，前面就是钟楼广场了！')});
 b.o('gift',109,G-3);
 b.on('talkonce',43,G,{},{say:S('心愿签：“想记住终于做对那道力学题的下午。”','我：（清了清嗓子）这一张，我很喜欢。')});
}));
