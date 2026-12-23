/* v1.2.25 按关卡设定画背景：暮色森林、第三章设施、第五章校园、彩蛋房奇幻森林 */
(function(){
var TAU=6.283;
function h(n){var s=Math.sin(n*91.17)*43758.5453;return s-Math.floor(s)}
function lin(g,H,c){var r=g.createLinearGradient(0,0,0,H);for(var i=0;i<c.length;i++)r.addColorStop(i/(c.length-1),c[i]);return r}
function box(g,c,x,y,w,hh){g.fillStyle=c;g.fillRect(x,y,w,hh)}
function oval(g,c,x,y,a,b){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b||a,0,0,TAU);g.fill()}
function tri(g,c,a,b,d,e,f,k){g.fillStyle=c;g.beginPath();g.moveTo(a,b);g.lineTo(d,e);g.lineTo(f,k);g.fill()}
function each(W,off,s,fn){for(var i=Math.floor(off/s)-2;i*s-off<W+s*2;i++)fn(i*s-off,i)}
function motes(g,W,H,t,c,n){if(GFX.fx.weather===false)return;for(var i=0;i<n;i++){var x=(h(i)*W+Math.sin(t*.6+i)*30+W)%W,y=H*(.25+h(i+3)*.65)+Math.cos(t*.9+i*2)*14,a=.35+.35*Math.sin(t*2.2+i*1.7);oval(g,'rgba('+c+','+a*.25+')',x,y,7);oval(g,'rgba('+c+','+a+')',x,y,2)}}
/* 第二章：暮色森林与萤火 */
function forest(g,W,H,c,t){box(g,lin(g,H,['#1d2148','#5b3f6b','#c9776a','#e8b27a']),0,0,W,H);
 [[.06,120,'#5c4a68',.3],[.15,170,'#31364f',.22],[.28,250,'#142532',.1]].forEach(function(L,k){each(W,c*L[0],L[1],function(x,i){var cx=x+h(i+k*7)*L[1]*.6,w=8+k*8+h(i)*8,top=H*(L[3]+h(i+3)*.16),j;box(g,L[2],cx-w/2,top,w,H);for(j=0;j<4;j++)oval(g,L[2],cx+(j-1.5)*w*1.5,top+h(i+j)*22,w*2,w*1.3)})});
 motes(g,W,H,t,'255,226,120',18)}
/* 第三章：按房间加设施 */
function facility(g,W,H,c,t,name){box(g,lin(g,H,['#0b151d','#17303a','#24464a']),0,0,W,H);
 if(/蝙蝠|母巢/.test(name)){each(W,c*.12,190,function(x,i){var a=H*(.18+h(i)*.25),b=H*(.14+h(i+9)*.2);tri(g,'#102b2e',x-42,0,x+42,0,x+8,a);tri(g,'#102b2e',x+50,H,x+95,H-b,x+140,H);if(/母巢/.test(name)){oval(g,'rgba(140,255,160,.14)',x+95,H-b,34);oval(g,'#6fae7a',x+95,H-b,12,16)}});return}
 if(/温室/.test(name)){each(W,c*.08,150,function(x,i){box(g,'rgba(150,230,200,.09)',x+4,0,142,H);box(g,'#2c5650',x,0,6,H);box(g,'#2c5650',x,H*.3,150,4);var y=H*(.72+h(i)*.1);box(g,'#3f7a58',x+72,y,6,H-y);oval(g,'rgba(120,255,214,.18)',x+75,y,34);oval(g,'#8ff0c8',x+75,y,20,10)});motes(g,W,H,t,'150,255,200',14);return}
 each(W,c*.07,170,function(x,i){box(g,'#142a33',x+6,0,158,H);box(g,'#1f3b44',x,0,8,H);for(var j=0;j<6;j++)oval(g,'#3d5f66',x+4,26+j*H/6,2.2);var p=.5+.2*Math.sin(t*3+i*2);oval(g,'rgba(255,196,100,'+p*.2+')',x+86,H*.22,40);box(g,'rgba(255,214,140,'+(p+.25)+')',x+76,H*.2,20,7)});
 [[.34,'#3a6068'],[.62,'#4a4650']].forEach(function(p){var y=H*p[0];box(g,p[1],0,y,W,15);box(g,'rgba(255,255,255,.18)',0,y+2,W,2);each(W,c*.18,120,function(x){box(g,'#58747c',x,y-3,12,21)})});
 each(W,c*.18,330,function(x){g.save();g.translate(x+90,H*.82);g.rotate(t*(/车间/.test(name)?.9:.25));for(var j=0;j<8;j++){g.rotate(TAU/8);box(g,'#2b4a52',-8,-58,16,20)}oval(g,'#2b4a52',0,0,44);oval(g,'#142a33',0,0,16);g.restore()})}
/* 第五章：夕阳天空 + 各关的校园景物 */
function school(g,W,H,c,t,name){box(g,lin(g,H,['#3b3a7a','#b76a8e','#ffb56b','#ffe2a6']),0,0,W,H);oval(g,'rgba(255,224,170,.35)',W*.22,H*.5,H*.2);oval(g,'#fff1cf',W*.22,H*.5,H*.075);
 each(W,c*.06,210,function(x,i){var y=H*(.56+h(i)*.1);box(g,'#8a5a86',x,y,150,H);for(var q=0;q<6;q++)box(g,'rgba(255,216,150,.45)',x+12+q*23,y+12,9,12)});
 var D='#3a2748',M='#5e3f68',y=H*.78;
 if(/外墙/.test(name)){each(W,c*.2,96,function(x){box(g,'#7d4f66',x,0,97,H);box(g,D,x,0,6,H);for(var j=0;j<6;j++){box(g,'#ffcf8a',x+24,20+j*H/6,54,34);box(g,D,x+49,20+j*H/6,4,34);box(g,'#a8707c',x+18,54+j*H/6,66,6)}});return}
 if(/天台/.test(name)){each(W,c*.24,190,function(x,i){box(g,M,x+20,y-30,54,34);oval(g,D,x+47,y-13,12);if(h(i)>.5){box(g,D,x+120,y-84,4,88);box(g,D,x+100,y-84,44,3)}});box(g,D,0,y,W,5);each(W,c*.3,26,function(x){box(g,D,x,y,3,H-y)})}
 else if(/操场/.test(name)){each(W,c*.2,380,function(x){box(g,D,x+60,y-110,6,150);box(g,'#f4e6e0',x+40,y-132,48,32);box(g,'#d8603c',x+50,y-102,28,4)});box(g,'#a8505a',0,H*.86,W,H*.14);box(g,'rgba(255,240,230,.6)',0,H*.9,W,3);each(W,c*.28,44,function(x){box(g,D,x,y+4,2,H*.08)})}
 else if(/校门/.test(name)){each(W,c*.22,520,function(x){box(g,M,x,y-130,30,H);box(g,M,x+210,y-130,30,H);box(g,D,x-8,y-154,256,30);g.fillStyle='#ffe2a6';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('学 校',x+120,y-133);for(var q=0;q<12;q++)box(g,D,x+36+q*15,y-60,3,H)})}
 else{var road=/大道/.test(name);each(W,c*.22,road?230:140,function(x,i){if(road){box(g,D,x,y-130,5,H);box(g,D,x,y-130,34,4);oval(g,'rgba(255,220,150,.35)',x+32,y-124,18);oval(g,'#ffe8b0',x+32,y-124,5)}else{box(g,D,x+40,y-50,12,H);oval(g,M,x+46,y-74,52,40);oval(g,D,x+66,y-58,36,28)}});box(g,'#4a3450',0,H*.88,W,H*.12)}}
/* 第一章冰窖阁楼：室内木梁、冰墙和小窗 */
function attic(g,W,H,c,t){box(g,lin(g,H,['#152238','#27415c','#3d6078']),0,0,W,H);
 each(W,c*.08,210,function(x,i){var j;for(j=0;j<7;j++){box(g,'rgba(190,230,255,.07)',x+(j%2)*40,H*.14+j*H*.12,96,H*.1)}
  box(g,'#9cd6f0',x+128,H*.3,44,52);box(g,'#eaf8ff',x+132,H*.3+4,36,44);box(g,'#4a3628',x+148,H*.3,4,52);box(g,'#4a3628',x+128,H*.3+24,44,4);
  tri(g,'rgba(200,235,255,.08)',x+130,H*.3+52,x+172,H*.3+52,x+230,H)});
 box(g,'#3a2a22',0,0,W,H*.08);box(g,'rgba(255,220,180,.2)',0,H*.08-3,W,3);
 each(W,c*.18,170,function(x,i){box(g,'#4a3628',x,0,14,H);box(g,'rgba(255,220,180,.18)',x,0,3,H);for(var j=0;j<4;j++){var u=x+28+j*30,l=14+h(i*5+j)*30;tri(g,'rgba(215,242,255,.8)',u-5,H*.08,u+5,H*.08,u,H*.08+l)}})}
/* 地铁历险：车厢内景，车窗外按章节换景 */
function metro(g,W,H,c,t,name,key){var n=+key.slice(3)-1,P=[['#2b1d4a','#f0a060','#4a2c50','#ffcf7a'],['#050a1a','#1d2f5a','#0b1228','#ffe08a'],['#030407','#101a24','#0c141c','#ffd27a'],['#304a7a','#ffc890','#2f4366','#ffe9b0']][n],top=H*.2,hh=H*.42;
 box(g,lin(g,H,['#1b2633','#33465a','#202b38']),0,0,W,H);
 each(W,c*.3,230,function(x){g.save();g.beginPath();g.roundRect(x+20,top,180,hh,22);g.clip();var q=g.createLinearGradient(0,top,0,top+hh);q.addColorStop(0,P[0]);q.addColorStop(1,P[1]);box(g,q,x+20,top,180,hh);
  if(n===2){each(W,t*260,96,function(u){box(g,'rgba(255,210,122,.75)',u,top+hh*.3,34,4)});box(g,P[2],x+20,top+hh*.75,180,hh)}
  else each(W,t*(n===1?90:60),n===1?70:54,function(u,i){var bh=hh*(n===1?.12+h(i)*.18:.25+h(i)*.45);if(n===1){tri(g,P[2],u-40,top+hh,u,top+hh-bh*2,u+40,top+hh)}else{box(g,P[2],u,top+hh-bh,40,bh);box(g,P[3],u+9,top+hh-bh+8,5,6);box(g,P[3],u+24,top+hh-bh+20,5,6)}});
  if(n===1)oval(g,'#e8f0ff',x+160,top+28,11);tri(g,'rgba(255,255,255,.09)',x+50,top,x+100,top,x+30,top+hh);g.restore();
  g.strokeStyle='#6d8096';g.lineWidth=6;g.beginPath();g.roundRect(x+20,top,180,hh,22);g.stroke();
  box(g,'#2a3947',x+212,H*.1,12,H);box(g,'rgba(255,255,255,.18)',x+212,H*.1,3,H)});
 box(g,'#141c26',0,0,W,H*.08);each(W,c*.3,230,function(x){var f=n===1&&Math.sin(t*9+x*.01)>.8?.25:.8;box(g,'rgba(255,240,200,'+f+')',x+60,H*.065,110,6);oval(g,'rgba(255,230,170,'+f*.12+')',x+115,H*.1,80,26)});
 box(g,'#8fa0b4',0,H*.13,W,4);each(W,c*.45,58,function(x){var sw=Math.sin(t*2.4+x*.03)*3;box(g,'#7b8798',x+sw*.5,H*.13,3,24);g.strokeStyle='#e8d9a8';g.lineWidth=3;g.beginPath();g.arc(x+1.5+sw,H*.13+33,8,0,TAU);g.stroke()});
 box(g,'rgba(12,18,28,.28)',0,0,W,H)}
/* 深渊回响：竖井关卡，上下左右都有视差 */
function rows(H,off,s,fn){for(var i=Math.floor(off/s)-1;i*s-off<H+s;i++)fn(i*s-off,i)}
function icecave(g,W,H,c,t,name,key,cy){box(g,lin(g,H,['#0b1a33','#1d4568','#3f7fa0']),0,0,W,H);
 [[.08,150,'rgba(120,190,225,.16)'],[.2,230,'rgba(20,52,84,.85)']].forEach(function(L,k){rows(H,cy*L[0],L[1],function(y,j){each(W,c*L[0],L[1],function(x,i){var r=h(i*7+j*13+k);if(r<.3)return;var w=26+r*40,u=x+h(i+j)*60;
  tri(g,L[2],u-w,y,u+w,y,u+w*.2,y+60+r*80);tri(g,'rgba(215,245,255,.2)',u-w,y,u-w*.4,y,u+w*.2,y+60+r*80);box(g,L[2],u-w,y-8,w*2,9)})})});
 motes(g,W,H,t,'200,240,255',14)}
function lab(g,W,H,c,t,name,key,cy){box(g,lin(g,H,['#101828','#1b2b3d','#22384a']),0,0,W,H);
 rows(H,cy*.12,150,function(y,j){each(W,c*.12,210,function(x,i){box(g,'#1f3346',x+6,y+6,198,138);box(g,'rgba(160,220,255,.1)',x+6,y+6,198,3);var r=h(i*5+j*11);
  if(r>.6){box(g,'#0a1420',x+40,y+34,130,70);for(var k=0;k<5;k++)box(g,'rgba(90,240,200,.6)',x+50+k*23,y+90-Math.abs(Math.sin(t*1.6+k+i))*40,14,3)}
  else if(r<.25){box(g,'rgba(120,200,255,.14)',x+80,y+22,50,112);oval(g,'rgba(120,255,210,.3)',x+105,y+84+Math.sin(t*2+i)*6,14,22);box(g,'#4a6178',x+74,y+16,62,9);box(g,'#4a6178',x+74,y+130,62,9)}})});
 rows(H,cy*.25,260,function(y){box(g,'#31485c',0,y+100,W,9);var u=(t*90)%(W+80)-40;oval(g,'rgba(110,230,255,.25)',u,y+104,16,6)})}
/* 混沌领域：雪原、森林、洞窟、熔岩、实验室的碎片拼在一起 */
function chaos(g,W,H,c,t,name,key,cy){box(g,lin(g,H,['#120a28','#2c1248','#4a1a3c']),0,0,W,H);var C=['#cfe4f6','#3f7d5a','#4a5a78','#c0502e','#3c7f92'];
 [[.07,240,.35],[.18,330,.75]].forEach(function(L,k){rows(H,cy*L[0],L[1],function(y,j){each(W,c*L[0],L[1],function(x,i){var n=Math.floor(h(i*3+j*17+k)*5),u=x+h(i+j)*90,v=y+Math.sin(t*.7+i*2+j)*10+60,r=30+h(i*9+j)*34;
  g.save();g.globalAlpha=L[2];g.translate(u,v);g.rotate(Math.sin(t*.25+i+j)*.2);tri(g,'#241634',-r,0,r,0,r*.15,r*1.1);box(g,C[n],-r,-7,r*2,8);
  if(n===0)tri(g,'#f4faff',-r*.5,-6,0,-r*.9,r*.5,-6);else if(n===1){box(g,'#2c4a34',-3,-28,6,22);oval(g,C[1],0,-34,18,15)}else if(n===2){tri(g,'#8fa4c8',-16,-6,-7,-34,2,-6);tri(g,'#aabddc',0,-6,10,-24,18,-6)}else if(n===3){oval(g,'rgba(255,150,60,.3)',0,-10,26);tri(g,'#ffb04a',-8,-6,0,-30,8,-6)}else{box(g,'#2b5866',-14,-30,28,24);box(g,'#8ff0e8',-9,-25,18,5)}
  g.restore()})})});motes(g,W,H,t,'220,150,255',20)}
/* 彩蛋房：茂密红森林（平滑矢量画风、无描边），三层视差；预渲染后平铺 */
var RF=null;
function redLayers(){if(RF)return RF;var n=0,r=function(){return h(++n*1.37)},PW=640,PH=360;
 /* [树干色, 树冠三色, 棵数, 树干宽, 冠径, 视差] */
 RF=[['#6e2434',['#7c2838','#963444','#ac4248'],34,8,34,.05],['#46101f',['#5a1224','#7e1a2c','#a02a32'],18,16,48,.12],['#2a0814',['#3a0a18','#5c1020','#86182a'],6,24,42,.24]].map(function(L,k){
  var c=document.createElement('canvas');c.width=PW;c.height=PH;var g=c.getContext('2d');
  function px(col,x,y,w,hh){g.fillStyle=col;for(var o=-PW;o<=PW;o+=PW){g.beginPath();g.roundRect(x+o,y,w,hh,Math.min(w,hh)/2);g.fill()}}
  function blob(col,x,y,rad){g.fillStyle=col;for(var o=-PW;o<=PW;o+=PW){g.beginPath();g.ellipse(x+o,y,rad,rad*.7,0,0,TAU);g.fill()}}
  function clump(x,y,rad){blob(L[1][0],x,y+8,rad);blob(L[1][1],x-4,y,rad*.8);blob(L[1][2],x-rad*.25,y-rad*.25,rad*.4);
   for(var q=0;q<14;q++)blob(L[1][1+(q&1)],x+(r()-.5)*rad*2,y+(r()-.5)*rad*1.4,3+r()*3)}
  for(var i=0;i<L[2];i++){var x=i*PW/L[2]+(r()-.5)*20,w=L[3]*(.7+r()*.6),top=70+r()*80+k*10;var sw=(r()-.5)*40;
   [[L[0],1],[L[1][0],.3]].forEach(function(C,m){if(m&&!k)return;g.fillStyle=C[0];for(var o=-PW;o<=PW;o+=PW){var a=x+o,d=w*C[1]/2;g.beginPath();g.moveTo(a-w,PH);g.quadraticCurveTo(a-w*.45,PH-40,a-w*.4+sw*.3,PH-110);g.quadraticCurveTo(a+sw,(top+PH)/2,a-d*.7,top);g.lineTo(a-d*.7+w*.7*C[1],top);g.quadraticCurveTo(a+sw+d,(top+PH)/2,a-w*.4+sw*.3+d*2,PH-110);g.quadraticCurveTo(a+(m?0:w*.45),PH-40,a+(m?-w*.5:w),PH);g.fill()}});
   for(var br=0;br<2;br++){var by=top+50+r()*110,dir=br?1:-1;g.strokeStyle=L[0];g.lineWidth=7;g.lineCap='round';for(var o=-PW;o<=PW;o+=PW){g.beginPath();g.moveTo(x+o,by+10);g.quadraticCurveTo(x+o+dir*30,by-4,x+o+dir*(w/2+46),by-46);g.stroke()}clump(x+dir*(w/2+46),by-48,L[4]*.38)}px(L[0],x-w,PH-30,w*2,30);
   clump(x,top,L[4]*(.8+r()*.5));clump(x+(r()-.5)*50,top+28,L[4]*.6)}
  /* 顶部垂下的树冠与底部灌木 */
  for(i=0;i<PW/(L[4]*.8);i++){var bx=i*L[4]*.8;if(k!==1||r()>.3)clump(bx,r()*20-k*8,L[4]*(.5+r()*.35));clump(bx+20,PH-12+r()*14,L[4]*.55)}
  return {c:c,p:L[5]}});return RF}
function egg(g,W,H,c,t){box(g,lin(g,H,['#2a0712','#571225','#8c2a36','#b8503c']),0,0,W,H);
 var k=Math.max(1,H/360),w=640*k,hh=360*k,i;g.imageSmoothingEnabled=true;
 redLayers().forEach(function(L,n){var x=-(((c*L.p)%w)+w)%w;for(;x<W;x+=w)g.drawImage(L.c,Math.floor(x),Math.floor(H-hh),Math.ceil(w)+1,Math.ceil(hh));
  if(n<2)box(g,n?'rgba(150,40,50,.14)':'rgba(220,100,80,.2)',0,0,W,H)});
 /* 林间飘落的红叶 */
 if(GFX.fx.weather!==false)for(i=0;i<34;i++){var x=((h(i)*W-t*(14+h(i+7)*20)-c*.2)%W+W)%W,y=(h(i+3)*H+t*(22+h(i+9)*26))%H;oval(g,i%3?'#e0483c':'#f08a4a',x+Math.sin(t*2+i)*8,y,3.5,Math.sin(t*3+i)>0?2.2:1.2)}
 box(g,'rgba(30,2,10,.18)',0,0,W,H)}
/* 雪镇跨年、星轨十五号：保留原背景，只叠气氛层 */
function newyear(g,W,H,t,key){if(GFX.fx.weather===false)return;var i,j;
 if(key==='t_ny1'){for(i=0;i<3;i++){var p=(t*.28+i*.37)%1,x=W*(.2+.3*i),y=H*(.14+h(i+Math.floor(t*.28+i*.37))*.14),c=['255,200,110','255,130,170','140,220,255'][i];
   for(j=0;j<18;j++){var a=j*TAU/18,r=p*H*.13;oval(g,'rgba('+c+','+(1-p)*.8+')',x+Math.cos(a)*r,y+Math.sin(a)*r+p*p*26,2.2)}}}
 motes(g,W,H,t,'255,196,120',12)}
function star(g,W,H,t,key){var c={t_sr1:'120,220,255',t_sr2:'183,166,255',t_sr3:'230,228,214',t_sr4:'255,120,220'}[key]||'160,200,255';
 var q=g.createLinearGradient(0,H*.6,0,H);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(1,'rgba('+c+',.13)');box(g,q,0,H*.6,W,H*.4);motes(g,W,H,t*.4,c,12)}
var bg=GFX.drawBg;GFX.drawBg=function(g,key,W,H,camX,camY,sc,time){var lv=L15.curLv||{},name=lv.name||'',f=null;
 if(key==='icecave')f=icecave;else if(key==='lab')f=lab;else if(key==='chaos')f=chaos;else if(/^t_m[1-4]$/.test(key))f=metro;else if(key==='snow'&&/冰窖/.test(name))f=attic;else if(key==='forest')f=forest;else if(key==='underground')f=facility;else if(key==='dawn')f=school;else if(key==='redforest'&&/一棵树/.test(lv.intro||''))f=egg;
 if(!f){bg.apply(GFX,arguments);var k=String(key),over=k.indexOf('t_ny')===0?newyear:k.indexOf('t_sr')===0?star:null;if(over){g.save();over(g,W,H,time,k);g.restore()}return}g.save();f(g,W,H,camX*sc,time,name,key,camY*sc);g.restore()};
})();
