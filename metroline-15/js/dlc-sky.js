/* 星轨十五号 · 第 1 章「天梯基站」：超重与失重。
   电梯舱 / 滑轮配重台 / 缆索切割器 / 坠落残骸 / 惯性铁球，以及本章的远景、演出和重力表。 */
(function(){
var X=window.DLCX,G=window.GFX;if(!X||!G)return;
var TAU=6.2832,C=null,T=32,PERIOD=7.6,card=0,cardKey='',dust=[];
function h(n){var s=Math.sin(n*91.7)*43758.5453;return s-Math.floor(s)}
function wrap(x,w){return ((x%w)+w)%w}
function ov(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function inCh1(){return C&&C.R&&String(C.R.biome).indexOf('t_sr')===0}
var TITLE={t_sr1:'第 1 章 · 天梯基站 · 超重与失重',t_sr2:'第 2 章 · 空间站 · 气压与动量',t_sr3:'第 3 章 · 月背 · 反射与通信',t_sr4:'第 4 章 · 静默核心 · 波与干涉'};
/* 电梯舱节奏：匀速 → 超重 → 匀速 → 失重 */
var PH=[[1.4,1,'匀速上升','#bff8ff'],[3.6,1.5,'超重 · 加速上升','#ff9a5a'],[5,1,'匀速上升','#bff8ff'],[7.6,.38,'失重 · 减速上升','#8fd0ff']];
function phase(d){if(d.p.mode==='free')return {g:.3,n:'完全失重 · 自由下落',c:'#c9b3ff',left:9,i:3,show:0};
 if(d.p.mode==='moon')return {g:.35,n:'月球重力 · 约 1/6',c:'#ffe9b0',left:9,i:5,show:.17};
 if(d.p.mode==='spin'){var v=C.time%7;return v<4?{g:1,n:'环舱旋转 · 人造重力',c:'#bff8ff',left:4-v,i:0}:{g:.3,n:'环舱停转 · 失重',c:'#c9b3ff',left:7-v,i:3,show:0}}
 var u=(C.time+(+d.p.phase||0))%PERIOD;for(var i=0;i<4;i++)if(u<PH[i][0])return {g:PH[i][1],n:PH[i][2],c:PH[i][3],left:PH[i][0]-u,i:i,u:u}}

var _attach=X.attach;X.attach=function(c){C=c;T=c.T;return _attach.apply(this,arguments)};
var _build=X.build;X.build=function(r,d,kind,gs){
 switch(kind){
 case'liftcab':(r.sky=r.sky||{lifts:[],pulls:[],cuts:[],wreck:null}).lifts.push(d);return true;
 case'cutter':d.x0=d.x;d.y0=d.y;(r.sky=r.sky||{lifts:[],pulls:[],cuts:[],wreck:null}).cuts.push(d);return true;
 case'wreck':(r.sky=r.sky||{lifts:[],pulls:[],cuts:[],wreck:null}).wreck=d;d.front=d.x-200;d.on=false;return true;
 case'pulley':{var tr=(+d.p.travel||3)*T,a={x:d.x,y:d.y,w:d.w,h:T*.5,y0:d.y,pdx:0,pdy:0},b={x:d.x+(+d.p.bx||7)*T,y:d.y+(+d.p.by||0)*T,w:d.w,h:T*.5,pdx:0,pdy:0};b.y0=b.y;
   (r.sky=r.sky||{lifts:[],pulls:[],cuts:[],wreck:null}).pulls.push({a:a,b:b,tr:tr,s:0});return true}}
 if(kind==='ironball'){r.enemyDefs.push(d);return true}
 return _build.apply(this,arguments)};
var _init=X.initEnemy;X.initEnemy=function(e,d){if(e.kind!=='ironball')return _init.apply(this,arguments);e.armor=+d.p.hp||2;e.hp=e.phx=999;e.vx=0;e.vy=0;e.roll=0};
/* 惯性铁球：鞭子和粉笔只给冲量不掉血；没有摩擦，高速撞墙才掉耐久 */
X.ENEMY.ironball=function(e,dt,q){var p=C.P;
 if(e.hp<e.phx){var away=e.x+e.w/2>p.x+p.w/2?1:-1;e.vx=away*Math.min(430,Math.max(310,away*e.vx+240));e.phx=e.hp}
 if(!e.woke&&q.dist<230&&Math.abs(q.dy)<70){e.woke=true;e.vx=(q.dx>0?1:-1)*95}
 e.vy=Math.min(700,e.vy+1500*dt);var ny=e.y+e.vy*dt;
 if(C.solidAt(e.x+8,ny+e.h)||C.solidAt(e.x+e.w-8,ny+e.h)){e.y=Math.floor((ny+e.h)/T)*T-e.h;e.vy=0}else e.y=ny;
 var nx=e.x+e.vx*dt,fx=e.vx>0?nx+e.w-3:nx+3;
 if(e.vx&&(C.solidAt(fx,e.y+10)||C.solidAt(fx,e.y+e.h-6))){var sp=Math.abs(e.vx);
  if(sp>190){e.armor--;e.flash=.3;C.shake(8);C.hitstop(.06);C.emit(fx,e.y+e.h/2,'#ffd27a',20,260);if(e.armor<=0){e.dead=true;e.dyT=.4;C.emit(e.x+e.w/2,e.y+e.h/2,'#c9a27a',30,300);C.toast('动能全部砸在墙上——铁球碎了',1400)}}
  e.vx=-e.vx*.55}else e.x=nx;
 if(e.vx)e.face=e.vx>0?1:-1;e.roll+=e.vx*dt/(e.w/2);if(e.y>C.R.h){e.dead=true;e.dyT=0}};
var _en=G.enemy;G.enemy=function(g,e,t){if(e.kind!=='ironball')return _en.apply(this,arguments);
 var x=e.x+e.w/2,y=e.y+e.h/2,r=e.w*.44,i,fast=Math.abs(e.vx)>200;g.save();
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(x,e.y+e.h,r*.9,4,0,0,TAU);g.fill();
 if(fast){g.strokeStyle='rgba(255,210,122,.75)';g.lineWidth=3;for(i=-1;i<2;i++){g.beginPath();g.moveTo(x-e.face*r,y+i*r*.55);g.lineTo(x-e.face*(r+30+h(i+Math.floor(t*20))*22),y+i*r*.55);g.stroke()}}
 g.translate(x,y);g.rotate(e.roll);var gr=g.createRadialGradient(-r*.3,-r*.4,2,0,0,r);gr.addColorStop(0,'#f2d2a8');gr.addColorStop(.55,'#9a7350');gr.addColorStop(1,'#3b2a20');
 g.fillStyle=e.flash>0?'#fff':gr;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();g.lineWidth=2.5;g.strokeStyle='#1c1410';g.stroke();
 g.strokeStyle='rgba(40,25,15,.7)';g.beginPath();g.moveTo(-r,0);g.lineTo(r,0);g.stroke();for(i=0;i<6;i++){g.fillStyle='#e8c79a';g.beginPath();g.arc(Math.cos(i*TAU/6)*r*.72,Math.sin(i*TAU/6)*r*.72,2.4,0,TAU);g.fill()}
 g.restore();g.save();g.translate(x,y);g.fillStyle=e.woke?'#ff5a3a':'#1c1410';g.fillRect(-9,-6,6,e.woke?6:2);g.fillRect(3,-6,6,e.woke?6:2);
 for(i=0;i<e.armor;i++){g.fillStyle='#ffd27a';g.fillRect(-9+i*11,-r-12,8,4)}g.restore()};

var _reset=X.resetRoom;X.resetRoom=function(r){var s=r.sky;if(s){s.pulls.forEach(function(u){u.s=0;u.a.y=u.a.y0;u.b.y=u.b.y0});
  if(s.wreck){var w=s.wreck;w.on=false;w.front=(r.cp?r.cp.x:w.x)-420}}return _reset.apply(this,arguments)};

var _update=X.update;X.update=function(dt){_update.apply(this,arguments);if(!C)return;var R=C.R,p=C.P,s=R&&R.sky;card=Math.max(0,card-dt);
 if(inCh1()){var key=C.ci+'-'+C.li+'-'+R.lv.name;if(key!==cardKey){cardKey=key;card=3.2;dust=[]}}
 if(!s||!p)return;
 /* 滑轮：踩住的一端下降，另一端上升；没人时慢慢复位 */
 s.pulls.forEach(function(u){if(R.platforms.indexOf(u.a)<0)R.platforms.push(u.a,u.b);
  var want=p.standOn===u.a?1:0,rate=p.standOn===u.a?80:p.standOn===u.b?70:28,old=u.s;
  u.s+=(want>u.s?1:-1)*Math.min(Math.abs(want-u.s),rate*dt/u.tr);var dy=(u.s-old)*u.tr;u.a.y+=dy;u.b.y-=dy;u.a.pdy=dy;u.b.pdy=-dy});
 var z=null;s.lifts.forEach(function(d){if(ov(p,d))z=d});s.cur=z;
 if(z){var f=phase(z);p.gravS=f.g;if(z.last!==f.i){if(z.last!=null&&f.g>1){C.shake(6);C.cam.y-=18}if(z.last!=null&&f.g<1){C.shake(3);C.cam.y+=18}z.last=f.i}}
 s.cuts.forEach(function(d){var u=(1-Math.cos(C.time*TAU/(+d.p.period||3)))/2;d.x=d.x0+(+d.p.dx||0)*T*u;d.y=d.y0+(+d.p.dy||0)*T*u;
  var dx=Math.max(p.x,Math.min(d.x+d.w/2,p.x+p.w))-(d.x+d.w/2),dy=Math.max(p.y,Math.min(d.y+d.h/2,p.y+p.h))-(d.y+d.h/2);
  if(dx*dx+dy*dy<d.w*d.w*.16)C.damagePlayer(1,{dir:d.x>p.x?1:-1})});
 var w=s.wreck;if(w&&C.state==='play'){if(!w.on&&p.x>w.x+40){w.on=true;w.front=Math.min(w.front,w.x-200);C.toast('缆索断裂！快向右逃！',1800);C.shake(12)}
  if(w.on){w.front=Math.max(w.front+(+w.p.speed||78)*dt,p.x-640);if(Math.random()<.25)C.shake(2);
   if(p.x<w.front){C.damagePlayer(1,{dir:-1});p.vx=360;p.vy=-160}}}};

/* ---------- 画面 ---------- */
var _world=X.drawWorld;X.drawWorld=function(g,t){_world.apply(this,arguments);if(!C)return;var R=C.R,s=R.sky;
 /* 单向平台加亮边，和远景分开 */
 if(inCh1()){var cx=C.cam.x,cy=C.cam.y,x,y,x0=Math.max(0,Math.floor(cx/T)),x1=Math.min(R.cw,x0+Math.ceil(C.W/(C.sc||1)/T)+2);
  for(y=Math.max(0,Math.floor(cy/T));y<R.ch;y++)for(x=x0;x<x1;x++)if(R.cells[y][x]===2){g.fillStyle='#e9fdff';g.fillRect(x*T,y*T,T,3);g.fillStyle='rgba(111,240,255,.28)';g.fillRect(x*T,y*T+3,T,5)}}
 if(!s)return;
 s.lifts.forEach(function(d){if(d.p.mode==='free'||d.p.mode==='moon')return;var f=phase(d),i,y;g.save();g.fillStyle=f.g>1?'rgba(255,140,70,.10)':f.g<1?'rgba(110,180,255,.12)':'rgba(190,240,255,.05)';g.fillRect(d.x,d.y,d.w,d.h);
  g.strokeStyle=f.c;g.lineWidth=5;g.strokeRect(d.x+2,d.y-6,d.w-4,d.h+6);
  g.lineWidth=1.5;g.globalAlpha=.5;for(i=1;i<d.w/T/4;i++){g.beginPath();g.moveTo(d.x+i*T*4,d.y);g.lineTo(d.x+i*T*4,d.y+d.h);g.stroke()}
  /* 流动箭头：方向表示“感觉到的重力” */
  g.globalAlpha=.55;g.lineWidth=3;var dir=f.g>1?1:f.g<1?-1:0;for(i=0;i<d.w/70;i++){var ax=d.x+30+i*70;y=d.y+wrap(h(i)*d.h+t*(dir>0?260:dir<0?-90:0),d.h-24)+12;g.beginPath();if(dir){g.moveTo(ax-9,y-dir*6);g.lineTo(ax,y+dir*6);g.lineTo(ax+9,y-dir*6)}else{g.moveTo(ax-8,y);g.lineTo(ax+8,y)}g.stroke()}
  if(f.left<.7&&Math.floor(t*10)%2){g.globalAlpha=1;g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(d.x+2,d.y-6,d.w-4,d.h+6)}g.restore()});
 s.pulls.forEach(function(u){var top=Math.min(u.a.y0,u.b.y0-u.tr)-T*3,ax=u.a.x+u.a.w/2,bx=u.b.x+u.b.w/2;g.save();g.strokeStyle='#d9c08a';g.lineWidth=3;g.beginPath();g.moveTo(ax,u.a.y);g.lineTo(ax,top);g.lineTo(bx,top);g.lineTo(bx,u.b.y);g.stroke();
  [ax,bx].forEach(function(x){g.save();g.translate(x,top);g.rotate(u.s*u.tr/14*(x===ax?1:-1));g.fillStyle='#ffd27a';g.beginPath();g.arc(0,0,13,0,TAU);g.fill();g.strokeStyle='#4a3a1a';g.lineWidth=3;g.beginPath();g.moveTo(-12,0);g.lineTo(12,0);g.moveTo(0,-12);g.lineTo(0,12);g.stroke();g.restore()});
  [u.a,u.b].forEach(function(m){g.fillStyle='#6b5230';g.fillRect(m.x,m.y,m.w,m.h);g.fillStyle='#ffe3a3';g.fillRect(m.x,m.y,m.w,4);g.fillStyle='#2a2016';for(var i=8;i<m.w-8;i+=22)g.fillRect(m.x+i,m.y+7,11,6)});g.restore()});
 s.cuts.forEach(function(d){var x=d.x+d.w/2,y=d.y+d.h/2,r=d.w*.42,i,ex=d.x0+d.w/2,ey=d.y0+d.h/2;g.save();g.strokeStyle='rgba(255,106,106,.5)';g.lineWidth=3;g.setLineDash([6,6]);g.beginPath();g.moveTo(ex,ey);g.lineTo(ex+(+d.p.dx||0)*T,ey+(+d.p.dy||0)*T);g.stroke();g.setLineDash([]);
  g.translate(x,y);G.glow(g,0,0,r*2,'#ff5a4a',.4);g.rotate(t*14);g.fillStyle='#e8edf2';g.beginPath();for(i=0;i<20;i++){var rr=i%2?r*.72:r,a=i*TAU/20;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}g.closePath();g.fill();g.strokeStyle='#3a1a1a';g.lineWidth=2;g.stroke();
  g.fillStyle='#ff5a4a';g.beginPath();g.arc(0,0,r*.3,0,TAU);g.fill();g.restore()});
 var w=s.wreck;if(w&&w.on){var i,fx=w.front;g.save();var gr=g.createLinearGradient(fx-240,0,fx,0);gr.addColorStop(0,'rgba(30,6,6,.96)');gr.addColorStop(.7,'rgba(120,30,20,.85)');gr.addColorStop(1,'rgba(255,120,60,0)');g.fillStyle=gr;g.fillRect(fx-1400,0,1412,R.h);g.fillStyle='rgba(30,6,6,.96)';g.fillRect(fx-1400,0,1160,R.h);
  for(i=0;i<60;i++){var y=wrap(h(i)*R.h-t*(120+h(i+2)*300),R.h),px=fx-h(i+5)*130+Math.sin(t*5+i)*8,sz=5+h(i+9)*18;g.save();g.translate(px,y);g.rotate(t*(2+h(i)*4));g.fillStyle=i%3?'#2b3a4a':'#ff9a4a';g.fillRect(-sz/2,-sz/3,sz,sz*.66);g.restore()}g.restore()}};

var _screen=X.drawScreen;X.drawScreen=function(g,W,H,t){_screen.apply(this,arguments);if(!inCh1())return;var R=C.R,s=R.sky,z=s&&s.cur,k=Math.max(.7,Math.min(1.5,H/600)),i;
 if(z&&!s.mute){var f=phase(z);g.save();
  if(f.g<1){for(i=0;i<46;i++){g.fillStyle='rgba(214,240,255,'+(.25+h(i+3)*.4)+')';var x=wrap(h(i)*W+Math.sin(t*.7+i)*30,W),y=wrap(h(i+7)*H-t*(12+h(i+2)*36),H);g.beginPath();g.arc(x,y,1+h(i+1)*2.4,0,TAU);g.fill()}}
  else if(f.g>1){g.strokeStyle='rgba(255,190,140,.35)';g.lineWidth=2;for(i=0;i<34;i++){var lx=h(i)*W,ly=wrap(h(i+7)*H+t*(520+h(i+2)*300),H+60)-30;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx,ly+22);g.stroke()}
   var v=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.85);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(90,30,0,.4)');g.fillStyle=v;g.fillRect(0,0,W,H)}
  /* 重力表 */
  var bw=230*k,bh=58*k,bx=14*k,by=H-bh-14*k;g.fillStyle='rgba(5,16,34,.82)';g.beginPath();g.roundRect(bx,by,bw,bh,10*k);g.fill();g.strokeStyle=f.c;g.lineWidth=2;g.stroke();
  g.fillStyle=f.c;g.textAlign='left';g.textBaseline='middle';g.font='bold '+Math.round(16*k)+'px sans-serif';g.fillText(f.n,bx+12*k,by+19*k);
  g.fillStyle='rgba(255,255,255,.16)';g.fillRect(bx+12*k,by+36*k,bw-80*k,9*k);g.fillStyle=f.c;g.fillRect(bx+12*k,by+36*k,(bw-80*k)*Math.min(1,(f.show!=null?f.show:f.g)/1.5),9*k);
  g.fillStyle='#fff';g.font='bold '+Math.round(14*k)+'px monospace';g.fillText((f.show!=null?String(f.show):f.g.toFixed(1))+' g',bx+bw-56*k,by+41*k);g.restore()}
 if(card>0){var a=Math.max(0,Math.min(1,card*2,(3.2-card)*3)),bar=H*.09*a;g.save();g.fillStyle='rgba(0,4,12,.94)';g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);g.globalAlpha=a;g.textAlign='center';g.textBaseline='middle';
  g.fillStyle='#6ff0ff';g.font='bold '+Math.round(20*k)+'px sans-serif';g.fillText(TITLE[R.biome],W/2,H*.49);var lw=W*.36*Math.min(1,(3.2-card)*1.4);g.fillStyle='#ffb35a';g.fillRect(W/2-lw/2,H*.525,lw,3);g.restore()}};

/* ---------- 远景：随关卡爬升，从云层到太空 ---------- */
var SKY=[['#0e2a4c','#5d93ad'],['#08183a','#2b5f8c'],['#030615','#14325c']],cache={};
function base(W,H,i){var k=W+'x'+H+i,c=cache[k];if(c)return c;c=document.createElement('canvas');c.width=W;c.height=H;var q=c.getContext('2d'),gr=q.createLinearGradient(0,0,0,H);gr.addColorStop(0,SKY[i][0]);gr.addColorStop(1,SKY[i][1]);q.fillStyle=gr;q.fillRect(0,0,W,H);
 for(var j=0;j<40+i*70;j++){q.fillStyle='rgba(255,255,255,'+(.25+h(j)*.55)+')';q.fillRect(h(j+1)*W,h(j+2)*H*(.45+i*.2),1.6,1.6)}
 if(i>0){var cy=H*(i===1?2.55:2.15),r=H*(i===1?1.75:1.35),a=q.createRadialGradient(W/2,cy,r*.96,W/2,cy,r*1.06);a.addColorStop(0,'rgba(120,220,255,.75)');a.addColorStop(1,'rgba(120,220,255,0)');q.fillStyle=a;q.fillRect(0,0,W,H);q.fillStyle='#0d3157';q.beginPath();q.arc(W/2,cy,r,0,TAU);q.fill()}
 cache={};cache[k]=c;return c}
var _bg=G.drawBg;G.drawBg=function(g,key,W,H,cx,cy,sc,t){if(key!=='t_sr1')return _bg.apply(this,arguments);var i=C?Math.min(2,C.li):0,j,x,y;g.save();g.drawImage(base(Math.ceil(W),Math.ceil(H),i),0,0);
 var free=i===2&&C.R.sky&&C.R.sky.wreck&&C.R.sky.wreck.on,rise=free?-t*420:t*40;
 /* 云层（低空）或向后掠过的结构件 */
 if(i<2){g.fillStyle=i?'rgba(190,225,245,.10)':'rgba(215,240,250,.20)';for(j=0;j<9;j++){x=wrap(j*260+t*8-cx*.08,W+360)-180;y=H*(.62+h(j)*.3)+(i?H*.12:0);g.beginPath();g.ellipse(x,y,120+h(j+1)*90,18+h(j+2)*18,0,0,TAU);g.fill()}}
 /* 天梯缆索与轿厢灯 */
 for(j=0;j<3;j++){x=wrap(W*.3+j*W*.55-cx*(.05+j*.02),W*1.5)-W*.2;g.fillStyle='rgba(150,220,240,'+(.3-j*.07)+')';g.fillRect(x-2,0,4,H);g.fillRect(x+16,0,2,H);
  g.fillStyle=free?'#ff7a4a':'#ffb35a';for(y=0;y<4;y++)g.fillRect(x-6,wrap(y*H/4-rise*(1+j*.3),H),12,5)}
 g.strokeStyle='rgba(120,190,220,.16)';g.lineWidth=5;var off=wrap(cx*.2,190),sy=wrap(-rise*.6,150);for(x=-off-190;x<W+190;x+=190)for(y=sy-150;y<H+150;y+=150){g.beginPath();g.moveTo(x,y);g.lineTo(x+95,y+150);g.moveTo(x+95,y);g.lineTo(x,y+150);g.stroke()}
 g.restore()};
})();
