/* v1.3.2 极致画质 · 各场景远景层次：平滑剪影分层视差（无描边），只负责画。 */
(function(){
var U=window.ULTRA;if(!U)return;
var LW=480,LH=200,cache={},cur=null,W=0,H=0,sc=1,cx=0,cy=0,time=0;
function h(n){var s=Math.sin(n*91.7+47.3)*43758.5453;return s-Math.floor(s)}
/* 每个图元画在 4px 网格上；g 当前填充色为本层剪影色，L 为点缀色 */
function R(g,x,y,w,hh){g.fillRect(x,y,Math.max(2,w),Math.max(2,hh))}
function cone(g,x,base,w,hh){g.beginPath();g.moveTo(x-w/2,base);g.quadraticCurveTo(x-w*.12,base-hh*.55,x,base-hh);g.quadraticCurveTo(x+w*.12,base-hh*.55,x+w/2,base);g.fill()}
function ridge(g,n,amp,base){g.beginPath();g.moveTo(0,LH);for(var x=0;x<=LW;x+=4){var a=x/LW*Math.PI*2;g.lineTo(x,base-amp*(.55+.3*Math.sin(a*2+n)+.15*Math.sin(a*5+n*3)))}g.lineTo(LW,LH);g.fill()}
function lit(g,L,x,y,w,hh){var f=g.fillStyle;g.fillStyle=L;R(g,x,y,w,hh);g.fillStyle=f}
var M={
 pines:function(g,r,L,s){ridge(g,s,30,180);for(var i=0;i<22;i++){var x=i*22+r()*12,b=170+r()*20,t=36+r()*46;cone(g,x,b,t*.5,t);cone(g,x,b-t*.35,t*.38,t*.6);R(g,x-2,b,4,LH-b);lit(g,L,x-2,b-t*.95,4,4)}},
 peaks:function(g,r,L){for(var i=0;i<6;i++){var x=i*80+r()*30,t=70+r()*70;cone(g,x,190,t*2,t);cone(g,x,190-t+t*.2,t*.4,t*.2);g.save();g.fillStyle='rgba(225,232,255,.4)';cone(g,x,190-t+24,48,24);g.restore()}R(g,0,188,LW,12)},
 town:function(g,r,L){for(var x=0;x<LW;){var w=32+r()*32,t=28+r()*40,b=182;R(g,x,b-t,w,t+20);cone(g,x+w/2,b-t,w+12,18+r()*12);R(g,x+w*.7,b-t-22,6,16);for(var i=8;i<w-8;i+=14)if(r()>.35)lit(g,L,x+i,b-t+10,6,8);x+=w+8}},
 clock:function(g,r,L){M.town(g,r,L);R(g,212,44,56,156);cone(g,240,44,72,40);g.save();g.fillStyle=L;g.beginPath();g.arc(240,73,17,0,6.283);g.fill();g.restore();R(g,238,60,4,14);R(g,240,70,12,4)},
 trees:function(g,r){ridge(g,2,20,188);for(var i=0;i<11;i++){var x=i*44+r()*20,t=80+r()*60;R(g,x-4,190-t,8,t);for(var k=0;k<7;k++){var rx=18+r()*22;R(g,x-rx/2+(r()-.5)*40,190-t+(r()-.4)*34,rx,14+r()*14)}}},
 cave:function(g,r,L){for(var i=0;i<20;i++){var x=i*24+r()*10,t=20+r()*60;g.beginPath();g.moveTo(x-t*.18,0);g.quadraticCurveTo(x-t*.04,t*.4,x,t);g.quadraticCurveTo(x+t*.04,t*.4,x+t*.18,0);g.fill();cone(g,x+12,200,16+r()*24,18+r()*46)}R(g,0,0,LW,8);for(i=0;i<14;i++)lit(g,L,r()*LW,150+r()*40,4,4+r()*8)},
 crystals:function(g,r,L){ridge(g,4,24,190);for(var i=0;i<14;i++){var x=i*34+r()*16,t=30+r()*70;cone(g,x,184,14+r()*10,t);cone(g,x+12,188,10,t*.6);lit(g,L,x-2,184-t+8,4,t*.4)}},
 volcano:function(g,r,L){for(var i=0;i<3;i++){var x=80+i*160,t=90+r()*50;g.beginPath();g.moveTo(x-18,190-t);g.lineTo(x+18,190-t);g.lineTo(x+18+t*.75,192);g.lineTo(x-18-t*.75,192);g.fill();lit(g,L,x-16,190-t,32,4);for(var q=0;q<t*.7;q+=4)lit(g,L,x+Math.sin(q*.09+i)*10+q*.2,192-t+q,4,4)}ridge(g,1,18,192)},
 ruins:function(g,r){ridge(g,5,18,190);for(var x=10;x<LW;x+=46){var t=40+r()*80;R(g,x,190-t,16,t);R(g,x-4,190-t,24,6);R(g,x+4,190-t-8*r(),6,8);if(r()>.55)R(g,x+16,196-t,30,8)}},
 city:function(g,r,L){for(var x=0;x<LW;){var w=20+r()*36,t=40+r()*110;R(g,x,190-t,w,t+10);if(r()>.6)R(g,x+w/2,176-t,4,16);for(var yy=198-t;yy<180;yy+=12)for(var i=4;i<w-6;i+=10)if(r()>.72)lit(g,L,x+i,yy,4,4);x+=w+4}},
 pillars:function(g,r,L){R(g,0,28,LW,12);for(var x=0;x<LW;x+=96){R(g,x+8,28,16,172);for(var i=0;i<5;i++){R(g,x+24+i*4,40+i*4,4,4);R(g,x+4-i*4,40+i*4,4,4)}lit(g,L,x+52,40,28,4)}R(g,0,180,LW,20)},
 poles:function(g,r,L){ridge(g,3,26,192);for(var x=20;x<LW;x+=120){R(g,x,50,6,150);R(g,x-12,58,30,4);lit(g,L,x-8,62,4,4)}for(x=0;x<LW;x+=4){var u=((x+100)%120)/120;R(g,x,60+Math.sin(u*Math.PI)*12,4,4)}},
 ribs:function(g,r,L){for(var x=0;x<LW;x+=80){for(var a=0;a<=Math.PI;a+=.06)R(g,x+40-Math.cos(a)*38,120-Math.sin(a)*90,8,8);R(g,x,116,10,84);R(g,x+74,116,10,84);lit(g,L,x+36,30,8,4)}},
 tanks:function(g,r,L){for(var x=12;x<LW;x+=60){var t=60+r()*50;R(g,x,190-t,32,t);R(g,x+4,182-t,24,8);R(g,x+32,160,28,8);lit(g,L,x+8,200-t,4,t-24)}R(g,0,188,LW,12);R(g,0,20,LW,6)},
 towers:function(g,r,L){for(var x=30;x<LW;x+=110){for(var y=10;y<196;y+=16){var w=14+y*.14;R(g,x-w/2,y,4,16);R(g,x+w/2,y,4,16);R(g,x-w/2,y,w,4)}R(g,x-2,0,4,196);lit(g,L,x-2,4,4,8)}R(g,0,190,LW,10)},
 orbit:function(g,r,L){R(g,0,96,LW,8);for(var x=0;x<LW;x+=120){R(g,x+30,72,52,56);R(g,x+54,30,4,140);for(var i=0;i<4;i++){lit(g,L,x+34,32+i*9,18,5);lit(g,L,x+60,32+i*9,18,5);lit(g,L,x+38+i*11,94,4,6)}}},
 moon:function(g,r,L){ridge(g,6,34,178);for(var i=0;i<5;i++){var x=i*96+r()*30;R(g,x,120,4,56);for(var k=0;k<5;k++)R(g,x-20+k*3,104+k*4,44-k*6,4);lit(g,L,x,100,4,4)}},
 shards:function(g,r,L){for(var i=0;i<16;i++){var x=r()*LW,y=30+r()*140,w=14+r()*40;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x+w/2,y);g.lineTo(x+w*.14,y+w*.7);g.fill();lit(g,L,x-w/2,y,w,4)}}
};
/* 场景: [远层图元, 近层图元, 远层色, 近层色, 点缀色] */
var S={
 snow:['peaks','pines','#6d86b5','#31486f','#dcecff'],t_ny1:['peaks','town','#47548a','#1e2850','#ffc468'],t_ny2:['town','clock','#4a4f80','#211f48','#ffd878'],
 forest:['pines','trees','#3f7a70','#17403a','#a8e08a'],redforest:['pines','trees','#8a4450','#431a28','#ff8a5c'],
 underground:['cave','crystals','#3c4478','#1d2046','#6effd0'],icecave:['cave','crystals','#4f86b8','#24497a','#d8f6ff'],lava:['volcano','cave','#73303a','#2e0f18','#ff8a30'],
 dawn:['peaks','ruins','#a06a80','#553450','#ffd0a0'],t_ruin:['city','ruins','#8c4f4c','#3e2026','#ffa060'],
 night:['city','city','#323a72','#151936','#ffd27a'],station:['city','pillars','#34486a','#18243c','#bfefff'],
 metro:['city','poles','#3c5080','#1a2448','#ffe0a0'],t_m1:['city','poles','#94566a','#452a46','#ffb060'],t_m2:['peaks','pines','#2c3f70','#111c3c','#c8ff90'],
 t_m3:['ribs','ribs','#3a3044','#1b1522','#ffa850'],t_m4:['peaks','poles','#7a6c9c','#372f56','#ffc0c8'],
 lab:['pillars','tanks','#2c5a68','#14303c','#7dffe4'],chaos:['shards','shards','#5a2c86','#2a1048','#e88cff'],
 t_sr1:['towers','tanks','#2f5478','#132a44','#8ce0ff'],t_sr2:['orbit','orbit','#3c4a68','#1c2438','#7ab8ff'],
 t_sr3:['moon','moon','#5c6280','#2a2e44','#8affc8'],t_sr4:['shards','towers','#68284c','#2c0c24','#ff6c9c']};
function build(key,i){var id=key+i;if(cache[id])return cache[id];var c=document.createElement('canvas');c.width=LW*2;c.height=LH*2;var g=c.getContext('2d');g.scale(2,2);var s=S[key],n=key.length*31+i*977+key.charCodeAt(key.length-1),r=function(){return h(++n)};
 g.fillStyle=s[2+i];for(var o=-LW;o<=LW;o+=LW){g.save();g.translate(o,0);var seed=n;M[s[i]](g,r,s[4],i+key.length);n=seed;g.restore()}/* 三次重复保证左右无缝 */
 /* 底部薄雾：把远层推远 */
 g.globalCompositeOperation='source-atop';var f=g.createLinearGradient(0,90,0,LH);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(1,i?'rgba(4,6,18,.45)':'rgba(200,215,255,.22)');g.fillStyle=f;g.fillRect(0,0,LW,LH);
 return cache[id]=c}
var OWN={snow:1,forest:1,underground:1,lava:1,dawn:1,icecave:1,lab:1,chaos:1,t_m1:1,t_m2:1,t_m3:1,t_m4:1};/* 这些场景的原背景已有远景，叠剪影会穿帮 */
function draw(g){if(OWN[cur])return;var lv=(window.L15&&L15.curLv)||{};/* 蛋房用自己的红森林背景 */if(cur==='redforest'&&/一棵树/.test(lv.intro||''))return;if(!U.on||!S[cur]||(window.GFX&&GFX.fx.atmo===false))return;g.save();g.imageSmoothingEnabled=true;
 var k=Math.max(H*.62/LH,1),w=LW*k,hh=LH*k;
 for(var i=U.tier?0:1;i<2;i++){var par=i?.16:.06,x=-(((cx*sc*par+(i?w*.37:0))%w)+w)%w,y=H-hh*(i?.86:1)-H*(i?0:.08)-Math.max(-12,Math.min(12,cy*sc*par*.12));
  g.globalAlpha=i?.62:.45;for(var X=x;X<W;X+=w)g.drawImage(build(cur,i),Math.floor(X),Math.floor(y),Math.ceil(w)+1,Math.ceil(hh));
  g.fillStyle=S[cur][2+i];var bot=Math.floor(y)+Math.ceil(hh);if(bot<H)g.fillRect(0,bot,W,H-bot)}
 g.restore()}
var b=U.begin;U.begin=function(room,P,w,hh,cam,s){var v=b.apply(this,arguments);cur=room?room.biome:'snow';if(!S[cur])cur=((window.L15&&L15.BIOMES&&L15.BIOMES[cur])||{}).base||'snow';W=w;H=hh;sc=s;time=performance.now()/1000;cx=room?cam.x:time*30;cy=room?cam.y:0;return v};
var bk=U.back;U.back=function(g){draw(g);return bk.apply(this,arguments)};
})();
