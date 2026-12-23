/* 星轨十五号 · 第 2–4 章：气压与反冲、反射与延迟、声波与干涉。 */
(function(){
var X=window.DLCX,G=window.GFX;if(!X||!G)return;
var TAU=6.2832,C=null,T=32,lastSwing=0,lastChalk=0;
function h(n){var s=Math.sin(n*91.7)*43758.5453;return s-Math.floor(s)}
function ov(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function bag(r){var s=r.sky=r.sky||{lifts:[],pulls:[],cuts:[],wreck:null};if(!s.br){s.br=[];s.vac=[];s.met=[];s.rocks=[];s.opt=[];s.relays=[];s.echo=[];s.wave=[];s.tuners=[];s.rings=[];s.beams=[]}return s}
function srcs(d){var R=C.R;return (R.lv.links||[]).filter(function(l){return l.to===d.id}).map(function(l){return R.byId[l.from]}).filter(Boolean)}
function powered(d){return srcs(d).some(function(o){return o.on||o.solved})}
var MON={jelly:2,moth:1,prism:2,lurker:2,anti:2};

var _attach=X.attach;X.attach=function(c){C=c;T=c.T;return _attach.apply(this,arguments)};
var _build=X.build;X.build=function(r,d,kind,gs){
 if(MON[kind]){r.enemyDefs.push(d);return true}
 switch(kind){
 case'breach':bag(r).br.push(d);return true;
 case'vacuum':bag(r).vac.push(d);return true;
 case'meteor':d.t=0;bag(r).met.push(d);return true;
 case'emitter':case'mirror':case'receiver':if(kind==='mirror')d.s=d.s0=+d.p.s||2;bag(r).opt.push(d);return true;
 case'relay':d.wait=0;d.live=0;d.solved=false;bag(r).relays.push(d);return true;
 case'tuner':d.solved=false;bag(r).tuners.push(d);return true;
 case'echoplat':case'wavebridge':{var m={x:d.x,y:d.y,w:d.w,h:T*.5,pdx:0,pdy:0,gone:kind==='echoplat',t:0,id:d.id,p:d.p};bag(r)[kind==='echoplat'?'echo':'wave'].push(m);r.byId[d.id]=m;return true}}
 return _build.apply(this,arguments)};
var _init=X.initEnemy;X.initEnemy=function(e,d){var n=MON[e.kind];if(!n)return _init.apply(this,arguments);e.hp=+d.p.hp||n;e.vx=0;e.vy=0;e.timer=1.2;e.state='idle';
 if(e.kind==='prism'){var rg=(+d.p.range||6)*T;e.min=d.x-rg/2;e.max=d.x+rg/2;e.vx=45;e.face=1}
 if(e.kind==='lurker')e.phased=true;if(e.kind==='anti')e.lpx=null};

X.ENEMY.jelly=function(e,dt,q){e.timer-=dt;if(e.timer<=0&&q.dist<420&&q.dist>1){e.vx=q.dx/q.dist*230;e.vy=q.dy/q.dist*230;e.timer=1.8;C.emit(e.x+e.w/2-e.vx*.1,e.y+e.h/2-e.vy*.1,'#d8d0ff',10,90)}
 var k=Math.pow(.25,dt);e.vx*=k;e.vy*=k;var nx=e.x+e.vx*dt,ny=e.y+e.vy*dt;if(C.solidAt(nx+(e.vx>0?e.w:0),e.y+e.h/2))e.vx=-e.vx;else e.x=nx;if(C.solidAt(e.x+e.w/2,ny+(e.vy>0?e.h:0)))e.vy=-e.vy;else e.y=ny;e.face=e.vx>0?1:-1};
X.ENEMY.moth=function(e,dt,q){e.timer-=dt;if(e.state==='dive'){e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.timer<=0){e.state='idle';e.timer=2}}
 else{var tx=(q.dist<380?q.pcx+Math.sin(e.t*1.7)*130:e.hx+Math.sin(e.t)*40),ty=(q.dist<380?q.pcy-110:e.hy);e.x+=(tx-e.w/2-e.x)*Math.min(1,dt*1.6);e.y+=(ty+Math.sin(e.t*5)*12-e.y)*Math.min(1,dt*1.6);
  if(e.timer<=0&&q.dist<250){e.state='dive';e.timer=.75;e.vx=q.dx/.6;e.vy=q.dy/.6}}
 e.face=q.dx>0?1:-1};
X.ENEMY.prism=function(e,dt){var nx=e.x+e.vx*dt;if(nx<e.min||nx>e.max||C.solidAt(nx+(e.vx>0?e.w:0),e.y+e.h/2))e.vx=-e.vx;else e.x=nx;e.face=e.vx>0?1:-1;
 var R=C.R,i;for(i=R.chalk.length-1;i>=0;i--){var c=R.chalk[i];if(c.x>e.x-18&&c.x<e.x+e.w+18&&c.y>e.y-12&&c.y<e.y+e.h+8){R.chalk.splice(i,1);C.shoot(e.x+e.w/2,c.y,c.vx>0?-300:300,0,{col:'#cfe8ff',r:6});e.flash=.1;C.emit(c.x,c.y,'#cfe8ff',10,160)}}};
X.ENEMY.lurker=function(e,dt,q){e.timer-=dt;
 if(e.state==='idle'){e.phased=true;if(e.timer<=0&&Math.abs(q.dx)<150){e.state='warn';e.timer=.55}}
 else if(e.state==='warn'){if(Math.random()<.5)C.emit(e.x+e.w/2,e.y+e.h,'#d8d4c8',2,90);if(e.timer<=0){e.state='up';e.timer=1.9;e.phased=false}}
 else if(e.timer<=0){e.state='idle';e.timer=1.3;e.phased=true}
 e.face=q.dx>0?1:-1};
X.ENEMY.anti=function(e,dt,q){var px=C.P.x;if(e.lpx!=null&&q.dist<380){var mv=-(px-e.lpx);if(Math.abs(mv)<20){var nx=e.x+mv*.85;if(!C.solidAt(nx+(mv>0?e.w:0),e.y+e.h/2)&&C.groundAt(nx+e.w/2,e.y+e.h+4))e.x=nx}}e.lpx=px;e.face=q.dx>0?1:-1};

var _en=G.enemy;G.enemy=function(g,e,t){if(!MON[e.kind])return _en.apply(this,arguments);
 var x=e.x+e.w/2,y=e.y+e.h/2,w=e.w,i,f=e.flash>0;g.save();g.lineWidth=2.5;
 if(e.kind==='jelly'){var sq=1+Math.max(0,e.timer-1.4)*.7;G.glow(g,x,y,w,'#b7a6ff',.35);g.strokeStyle='rgba(216,208,255,.85)';for(i=-2;i<=2;i++){g.beginPath();g.moveTo(x+i*9,y+4);g.quadraticCurveTo(x+i*9+Math.sin(t*5+i)*9-e.vx*.05,y+22,x+i*11-e.vx*.1,y+34);g.stroke()}
  g.fillStyle=f?'#fff':'rgba(183,166,255,.92)';g.beginPath();g.ellipse(x,y,w*.45/sq,w*.34*sq,0,Math.PI,TAU);g.fill();g.stroke();g.fillStyle='#241a4a';g.fillRect(x-9,y-9,5,7);g.fillRect(x+4,y-9,5,7);
  if(e.timer<.4){g.fillStyle='#ffdf4a';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('!',x,y-26)}}
 else if(e.kind==='moth'){var fl=Math.abs(Math.sin(t*(e.state==='dive'?28:12)));g.fillStyle=f?'#fff':'#6b5a8c';for(i=-1;i<2;i+=2){g.beginPath();g.ellipse(x+i*18,y-4,17,7+fl*11,i*.5,0,TAU);g.fill()}g.fillStyle='#2a1f3a';g.beginPath();g.ellipse(x,y,8,12,0,0,TAU);g.fill();g.fillStyle='#ff6fd8';g.fillRect(x-6,y-6,4,4);g.fillRect(x+2,y-6,4,4);
  g.strokeStyle='rgba(138,122,168,.3)';for(i=0;i<3;i++){g.beginPath();g.arc(x,y,((t*.6+i/3)%1)*70,0,TAU);g.stroke()}}
 else if(e.kind==='prism'){g.fillStyle=f?'#fff':'#9fc9e8';g.strokeStyle='#24445c';g.beginPath();g.moveTo(e.x+4,e.y+e.h);g.lineTo(x-16,e.y+6);g.lineTo(x,e.y-6);g.lineTo(x+18,e.y+8);g.lineTo(e.x+w-4,e.y+e.h);g.closePath();g.fill();g.stroke();
  ['#ff6a8a','#ffe36a','#6fe0ff'].forEach(function(c,j){g.strokeStyle=c;g.beginPath();g.moveTo(x-10+j*9,e.y+e.h-4);g.lineTo(x-4+j*5,e.y+2+Math.sin(t*3+j)*2);g.stroke()});g.fillStyle='#10202c';g.fillRect(x+e.face*12-3,y,6,6)}
 else if(e.kind==='lurker'){var up=e.state==='up'?Math.min(1,(1.9-e.timer)*5,e.timer*4):0;g.fillStyle='#8d897f';g.beginPath();g.ellipse(x,e.y+e.h,w*.55,e.state==='warn'?13+Math.sin(t*40)*4:7,0,Math.PI,TAU);g.fill();
  if(up>0){var hh=e.h*up;g.fillStyle=f?'#fff':'#c9c4b8';g.strokeStyle='#4a463e';g.beginPath();g.moveTo(x-20,e.y+e.h);g.quadraticCurveTo(x-18,e.y+e.h-hh*1.2,x,e.y+e.h-hh);g.quadraticCurveTo(x+18,e.y+e.h-hh*1.2,x+20,e.y+e.h);g.fill();g.stroke();g.fillStyle='#ff5a3a';g.fillRect(x-9,e.y+e.h-hh*.7,6,6);g.fillRect(x+3,e.y+e.h-hh*.7,6,6)}}
 else{g.globalAlpha=.6+.3*Math.sin(t*9);for(i=0;i<2;i++){g.fillStyle=f?'#fff':i?'#1a0624':'#ff6fd8';var ox=i?0:Math.sin(t*14)*4;g.beginPath();g.arc(x+ox,e.y+11,11,0,TAU);g.fill();g.beginPath();g.roundRect(x-11+ox,e.y+22,22,e.h-24,6);g.fill()}g.globalAlpha=1;g.fillStyle='#fff';g.fillRect(x-7,e.y+8,4,4);g.fillRect(x+3,e.y+8,4,4)}
 g.restore()};

var _reset=X.resetRoom;X.resetRoom=function(r){var s=r.sky;if(s&&s.br){s.rocks=[];s.rings=[];s.boss=null;s.drift=0;s.opt.forEach(function(o){if(o.kind==='mirror')o.s=o.s0});s.relays.forEach(function(d){d.wait=d.live=0;d.solved=false});s.tuners.forEach(function(d){d.solved=false});s.echo.forEach(function(m){m.t=0;m.gone=true});s.wave.forEach(function(m){m.gone=false})}return _reset.apply(this,arguments)};

/* 光路：从信号源向右出发，遇镜子转 90°。s=1 是 ╱，s=2 是 ╲ */
function trace(s){s.beams=[];var R=C.R,at={};s.opt.forEach(function(o){at[Math.round(o.x/T)+','+Math.round(o.y/T)]=o;if(o.kind==='receiver')o.solved=false});
 s.opt.forEach(function(e){if(e.kind!=='emitter')return;var x=Math.round(e.x/T),y=Math.round(e.y/T),dx=1,dy=0,pts=[[x,y]],n;
  for(n=0;n<80;n++){x+=dx;y+=dy;if(x<0||y<0||x>=R.cw||y>=R.ch)break;var o=at[x+','+y];
   if(o){pts.push([x,y]);if(o.kind==='mirror'){var a=dx,b=dy;if(o.s===1){dx=-b;dy=-a}else{dx=b;dy=a}continue}if(o.kind==='receiver')o.solved=true;break}
   if(C.isSolid(C.cellAt(x,y)))break}
  pts.push([x,y]);s.beams.push(pts)})}

var _update=X.update;X.update=function(dt){_update.apply(this,arguments);if(!C)return;var R=C.R,p=C.P,s=R&&R.sky;if(!s||!s.br||!p)return;
 var i,swung=p.swing!==lastSwing&&p.atk>.03,threw=R.chalk.length>lastChalk;
 if(p.swing<lastSwing)lastSwing=p.swing;lastChalk=R.chalk.length;
 var slash=p.atk>.03&&p.atk<.2?{x:p.face>0?p.x+p.w-2:p.x-54,y:p.y-8,w:56,h:p.h+16}:null;
 function struck(d,cool){if(d.cool>0){d.cool-=dt;return false}var b={x:d.x-6,y:d.y-6,w:d.w+12,h:d.h+12};
  if(slash&&d.sw!==p.swing&&ov(slash,b)){d.sw=p.swing;d.cool=cool;return true}
  for(var j=R.chalk.length-1;j>=0;j--)if(ov({x:R.chalk[j].x-6,y:R.chalk[j].y-6,w:12,h:12},b)){R.chalk.splice(j,1);d.cool=cool;return true}return false}
 /* 气闸破口：空气把人推向破口 */
 s.br.forEach(function(d){d.off=powered(d);if(d.off)return;var dir=d.p.dir<0?-1:1,hole=dir>0?d.x+d.w:d.x;if(!ov(p,d))return;var nx=p.x+dir*(+d.p.speed||140)*dt;if(!C.solidAt(dir>0?nx+p.w:nx,p.y+p.h/2))p.x=nx;
  if(Math.abs(p.x+p.w/2-hole)<40){C.damagePlayer(1,{dir:dir});p.vx=-dir*380;p.vy=-300}});
 /* 真空：离地后保持动量，只能靠反冲改变 */
 var inv=s.vac.some(function(d){return ov(p,d)});s.inv=inv;
 if(inv){p.gravS=.3;p.stam=0;
  if(p.ground){s.drift=p.vx;s.air=false}
  else{if(!s.air){s.air=true;s.drift=p.vx}else if(Math.abs(p.vx)<4&&Math.abs(s.drift)>120)s.drift=0;
   var kick=swung?210:threw?120:0;if(kick){s.drift=Math.max(-460,Math.min(460,s.drift-p.face*kick));p.vy=Math.max(-420,Math.min(p.vy,0)-(swung?170:90));C.emit(p.x+p.w/2+p.face*24,p.y+16,'#ffffff',14,200)}
   p.vx=s.drift;p.jumps=2}}
 else s.air=false;
 if(swung)lastSwing=p.swing;
 /* 陨石雨 */
 s.met.forEach(function(d){if(p.x<d.x-200||p.x>d.x+d.w+200)return;d.t-=dt;if(d.t<=0){d.t=+d.p.period||1.3;var mx=Math.max(d.x,Math.min(d.x+d.w,p.x+(Math.random()-.4)*260)),ty=Math.floor(p.y/T),gy;for(gy=ty;gy<R.ch&&!C.isSolid(C.cellAt(Math.floor(mx/T),gy));gy++);s.rocks.push({x:mx,y:gy*T-430,gy:gy*T,age:0})}});
 for(i=s.rocks.length-1;i>=0;i--){var m=s.rocks[i];m.age+=dt;if(m.age>.7)m.y+=760*dt;if(m.age>.7&&ov(p,{x:m.x-13,y:m.y-13,w:26,h:26})){C.damagePlayer(1,{dir:m.x>p.x?1:-1});s.rocks.splice(i,1)}else if(m.y>=m.gy){C.emit(m.x,m.gy,'#d8d4c8',18,200);C.shake(3);s.rocks.splice(i,1)}}
 /* 镜子与光路 */
 s.opt.forEach(function(o){if(o.kind==='mirror'&&struck(o,.3)){o.s=3-o.s;C.emit(o.x+16,o.y+16,'#cfe8ff',8,120)}});if(s.opt.length)trace(s);
 /* 延迟开关：2.6 秒后生效，维持 5 秒 */
 s.relays.forEach(function(d){if(d.wait<=0&&d.live<=0&&struck(d,.5)){d.wait=2.6;C.toast('指令已发出……2.6 秒后到达',1800)}
  if(d.wait>0){d.wait-=dt;if(d.wait<=0){d.live=5;d.solved=true}}
  else if(d.live>0){d.live-=dt;if(d.live<=0){var near=(R.lv.links||[]).some(function(l){var gt=R.byId[l.to];return l.from===d.id&&gt&&Math.abs(p.x+p.w/2-(gt.x+gt.w/2))<60});if(near)d.live=.3;else d.solved=false}}});
 /* 相位器 */
 s.tuners.forEach(function(d){if(struck(d,.6)){var on=!d.solved;/* 同一道门的几个相位器保持同步 */
   var tos=(R.lv.links||[]).filter(function(l){return l.from===d.id}).map(function(l){return l.to});
   s.tuners.forEach(function(o){if(o===d||R.bossDef||(R.lv.links||[]).some(function(l){return l.from===o.id&&tos.indexOf(l.to)>=0}))o.solved=on});C.toast(on?'相位：相消':'相位：相长',900);C.emit(d.x+16,d.y+10,on?'#ff6fd8':'#6ff0ff',20,220)}});
 s.wave.forEach(function(m){if(R.platforms.indexOf(m)<0)R.platforms.push(m);m.gone=powered(m)});
 /* 声波 */
 if((swung||threw)&&s.echo.length){s.rings.push({x:p.x+p.w/2,y:p.y+p.h/2,a:0});s.echo.forEach(function(m){if(Math.hypot(m.x+m.w/2-p.x,m.y-p.y)<330)m.t=4.5})}
 s.echo.forEach(function(m){if(R.platforms.indexOf(m)<0)R.platforms.push(m);m.t=Math.max(0,m.t-dt);m.gone=m.t<=0});
 for(i=s.rings.length-1;i>=0;i--){s.rings[i].a+=dt;if(s.rings[i].a>.7)s.rings.splice(i,1)}
 bossStep(dt);
 s.mute=R.enemies.some(function(e){return e.kind==='moth'&&!e.dead&&Math.hypot(e.x-p.x,e.y-p.y)<230});
 /* 静默协议：回答正确后落幕 */
 var bs=R.boss;if(bs&&bs.ask&&bs.ask.solved&&!bs.dead&&!bs.deadT){bs.hp=0;bs.deadT=.01;bs.state='dying';R.proj=[];R.warns=[];R.fire=[]}};

function finale(){return C.R.biome==='t_sr4'&&C.R.boss&&C.R.boss.type==='silence'}
function want(){return Math.floor(C.time/10)%2===1}
window.SKYX={block:function(b,n){if(!C||!finale()||!b.started)return false;var s=C.R.sky,tn=s&&s.tuners&&s.tuners[0];if(!tn)return false;
 if(b.ask)return true;
 if(!!tn.solved!==want()){if(!(b.told>C.time)){b.told=C.time+1.5;C.toast('被抵消了！相位要和它头上的字一样',1200)}C.emit(b.x+b.w/2,b.y+b.h/2,'#8a7aa8',10,140);return true}
 if(b.hp-n<=0){b.hp=1;b.ask={id:'final',x:b.x,y:b.y,w:b.w,solved:false,say:'Q#静默协议问：“没有答案的时候，我还能留下吗？”#能。没有答案的问题，正是明天上课的理由#不能。回答不了的就该删掉#你自己决定吧，和我无关#1#问题不需要立刻有答案。#它怕的是没有人和它一起想'};X.quiz(b.ask);return true}
 return false}};

/* ---------- 静默协议的专属招式 ---------- */
var NAMES={sweep:'相位扫描',wall:'静默波墙',collapse:'相消坍缩',well:'重力篡改',shadow:'反相回声',mute:'静默领域'},NEED={wall:1,shadow:1,mute:2};
function fx(){var s=bag(C.R);return s.boss||(s.boss={beams:[],walls:[],holes:[],ghost:null,well:0,mute:0,trail:[],name:'',nameT:0})}
SKYX.atk=function(b){if(!finale()||!NAMES[b.atk])return false;var f=fx(),ph=b.phase||0,a=b.atk,p=C.P,floor=b.hy+b.h,i;
 if((NEED[a]||0)>ph)a='collapse';
 if(a==='well'&&f.well>0)a='sweep';if(a==='shadow'&&f.ghost)a='wall';
 f.name=NAMES[a];f.nameT=1.4;var dur=2;
 if(a==='sweep'){var low=Math.random()<.5;for(i=0;i<=ph;i++){var l=i%2?!low:low;f.beams.push({y:l?floor-24:floor-150,h:l?18:88,wait:.9+i*.85,live:.35,low:l})}dur=1.6+ph*.85}
 else if(a==='wall'){var left=(b.p.left||0)*T,right=b.p.right!=null?b.p.right*T:C.R.w-T;for(i=0;i<(ph>1?2:1);i++){var fromR=i%2===0;f.walls.push({x:fromR?right:left,dir:fromR?-1:1,left:left,right:right,gap:Math.random()<.5?floor-70:floor-190,floor:floor,wait:.8+i*1.5})}dur=3.2+ph*.6}
 else if(a==='collapse'){for(i=0;i<3+ph;i++)f.holes.push({x:0,y:0,wait:i*.55,t:.95,set:false});dur=1.8+ph*.55}
 else if(a==='well'){f.well=6;f.wellG=Math.random()<.5?.35:1.7;C.toast(f.wellG<1?'重力被调低了！':'重力被调高了！',1400);dur=1}
 else if(a==='shadow'){f.ghost={t:7,delay:1.5};C.toast('它在重放您 1.5 秒前的动作',1600);dur=.8}
 else if(a==='mute'){f.mute=5;C.toast('静默领域：只看得见身边',1400);dur=.8}
 b.state='recover';b.timer=dur;return true};
function bossStep(dt){var s=C.R.sky,f=s&&s.boss,p=C.P,b=C.R.boss;if(!f)return;
 if(!b||b.dead||b.deadT>0){f.beams=[];f.walls=[];f.holes=[];f.ghost=null;f.well=f.mute=0;return}
 if(C.state!=='play')return;var i;f.nameT-=dt;f.mute=Math.max(0,f.mute-dt);
 f.trail.push({x:p.x,y:p.y,t:C.time});while(f.trail.length&&f.trail[0].t<C.time-2)f.trail.shift();
 if(f.well>0){f.well-=dt;p.gravS=f.wellG}
 for(i=f.beams.length-1;i>=0;i--){var e=f.beams[i];if(e.wait>0){e.wait-=dt;if(e.wait<=0)C.shake(6)}else{e.live-=dt;if(p.y<e.y+e.h&&p.y+p.h>e.y&&p.x>(b.p.left||0)*T-40)C.damagePlayer(1,{dir:1});if(e.live<=0)f.beams.splice(i,1)}}
 for(i=f.walls.length-1;i>=0;i--){var w=f.walls[i];if(w.wait>0){w.wait-=dt;continue}w.x+=w.dir*330*dt;
  if(p.dash<=0&&p.x+p.w>w.x-9&&p.x<w.x+9&&!(p.y>w.gap-46&&p.y+p.h<w.gap+74))C.damagePlayer(1,{dir:-w.dir});if(w.x<w.left||w.x>w.right)f.walls.splice(i,1)}
 for(i=f.holes.length-1;i>=0;i--){var o=f.holes[i];if(o.wait>0){o.wait-=dt;continue}if(!o.set){o.set=true;o.x=p.x+p.w/2;o.y=p.y+p.h/2}o.t-=dt;
  if(o.t<=0){if(Math.hypot(p.x+p.w/2-o.x,p.y+p.h/2-o.y)<58)C.damagePlayer(1,{dir:o.x>p.x?1:-1});C.emit(o.x,o.y,'#ff6fd8',26,260);C.shake(5);f.holes.splice(i,1)}}
 var gh=f.ghost;if(gh){gh.t-=dt;gh.pos=null;for(i=0;i<f.trail.length;i++)if(f.trail[i].t>=C.time-gh.delay){gh.pos=f.trail[i];break}
  if(gh.pos&&gh.t<5.5&&Math.abs(gh.pos.x-p.x)<18&&Math.abs(gh.pos.y-p.y)<30)C.damagePlayer(1,{dir:gh.pos.x>p.x?1:-1});if(gh.t<=0)f.ghost=null}}
function bossDraw(g,t){var s=C.R.sky,f=s&&s.boss,b=C.R.boss;if(!f||!b||b.dead)return;var left=(b.p.left||0)*T;g.save();
 f.beams.forEach(function(e){var w=C.R.w-left;if(e.wait>0){g.strokeStyle='rgba(255,111,216,'+(.4+.4*Math.sin(t*24))+')';g.setLineDash([14,10]);g.lineWidth=3;g.strokeRect(left,e.y,w,e.h);g.setLineDash([]);g.fillStyle='#ffc4ef';g.font='bold 15px sans-serif';g.textAlign='center';g.fillText(e.low?'▲ 跳！':'▼ 别跳！',C.P.x+11,e.y-8)}
  else{g.fillStyle='rgba(255,111,216,.55)';g.fillRect(left,e.y,w,e.h);g.fillStyle='#fff';g.fillRect(left,e.y+e.h/2-2,w,4)}});
 f.walls.forEach(function(w){g.globalAlpha=w.wait>0?.35+.3*Math.sin(t*20):1;g.strokeStyle='#ff6fd8';g.lineWidth=10;[[w.floor-520,w.gap-50],[w.gap+74,w.floor]].forEach(function(seg){if(seg[1]<=seg[0])return;g.beginPath();for(var y=seg[0];y<=seg[1];y+=8)g[y===seg[0]?'moveTo':'lineTo'](w.x+Math.sin(y*.08+t*12)*7,y);g.stroke()});
  g.strokeStyle='#6fffb0';g.lineWidth=2;g.strokeRect(w.x-14,w.gap-48,28,122);g.globalAlpha=1});
 f.holes.forEach(function(o){if(!o.set)return;var r=58+o.t*90;g.strokeStyle='#ff6fd8';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y,r,0,TAU);g.stroke();g.setLineDash([6,6]);g.beginPath();g.arc(o.x,o.y,58,0,TAU);g.stroke();g.setLineDash([]);g.fillStyle='rgba(255,111,216,'+(.3*(1-o.t))+')';g.fill()});
 var gh=f.ghost;if(gh&&gh.pos){g.globalAlpha=gh.t<5.5?.8:.35;var x=gh.pos.x,y=gh.pos.y;G.glow(g,x+11,y+20,40,'#ff6fd8',.5);g.fillStyle='#1a0624';g.strokeStyle='#ff6fd8';g.lineWidth=2;g.beginPath();g.arc(x+11,y+9,11,0,TAU);g.fill();g.stroke();g.beginPath();g.roundRect(x+1,y+20,20,20,5);g.fill();g.stroke();g.globalAlpha=1}
 if(f.nameT>0){g.globalAlpha=Math.min(1,f.nameT*2);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('「'+f.name+'」',b.x+b.w/2,b.y-44);g.globalAlpha=1}
 g.restore()}
/* ---------- 中景：让舱里、月面和核心里有东西 ---------- */
var PROPS={
 t_sr1:function(g,k,t){if(k<.34){g.fillStyle='#123049';g.fillRect(0,-74,58,74);g.fillStyle='#1d4a68';g.fillRect(4,-70,50,30);g.fillStyle='rgba(111,240,255,.55)';for(var i=0;i<4;i++)g.fillRect(9,-65+i*7,12+((i*13+Math.floor(t*3))%30),3)}
  else if(k<.67){g.fillStyle='#153249';g.fillRect(0,-46,52,46);g.fillRect(10,-82,40,36);g.strokeStyle='#2b6280';g.lineWidth=3;g.strokeRect(2,-44,48,42);g.strokeRect(12,-80,36,32);g.fillStyle='#c99a4a';g.fillRect(18,-70,18,6)}
  else{g.fillStyle='#10283f';g.fillRect(20,-220,12,220);for(var j=0;j<7;j++){g.fillStyle=Math.sin(t*3+j)>0?'#ffb35a':'#3a4a5a';g.fillRect(23,-205+j*28,6,8)}}},
 t_sr2:function(g,k,t){if(k<.34){g.fillStyle='#05060f';g.beginPath();g.arc(48,-130,42,0,TAU);g.fill();g.save();g.clip();g.fillStyle='#1d5a9a';g.beginPath();g.arc(30+Math.sin(t*.1)*20,-80,48,0,TAU);g.fill();g.fillStyle='#fff';for(var i=0;i<9;i++)g.fillRect(h(i)*92,-170+h(i+4)*60,2,2);g.restore();g.strokeStyle='#5a5f96';g.lineWidth=7;g.beginPath();g.arc(48,-130,42,0,TAU);g.stroke()}
  else if(k<.67){g.strokeStyle='#3a3f70';g.lineWidth=9;g.beginPath();g.moveTo(0,0);g.lineTo(0,-150);g.quadraticCurveTo(0,-175,30,-175);g.lineTo(110,-175);g.stroke();g.fillStyle='#565c95';[-40,-100,-150].forEach(function(y){g.fillRect(-7,y,14,7)})}
  else{g.fillStyle='#1c1f45';g.fillRect(0,-64,70,64);g.fillStyle='#2e3266';g.fillRect(6,-58,58,20);for(var n=0;n<6;n++){g.fillStyle=Math.floor(t*2+n)%3?'#6fffb0':'#ff6a8a';g.fillRect(10+n*9,-30,5,5)}}},
 t_sr3:function(g,k,t){if(k<.34){g.fillStyle='#3a3d44';g.beginPath();g.moveTo(0,0);g.lineTo(14,-28);g.lineTo(34,-40);g.lineTo(58,-18);g.lineTo(70,0);g.fill();g.fillStyle='#50545c';g.fillRect(24,-34,14,6)}
  else if(k<.67){g.strokeStyle='#6b7280';g.lineWidth=4;g.beginPath();g.moveTo(30,0);g.lineTo(30,-60);g.stroke();g.fillStyle='#565d6a';g.beginPath();g.ellipse(30,-76,34,17,-.5,0,TAU);g.fill();g.fillStyle=Math.sin(t*4)>0?'#ff6a6a':'#4a1a1a';g.beginPath();g.arc(30,-92,4,0,TAU);g.fill()}
  else{for(var i=0;i<5;i++){g.save();g.translate(10+h(i)*60,-6-i*7);g.rotate((h(i+2)-.5)*.6);g.fillStyle='#3f434c';g.fillRect(-16,-5,32,11);g.strokeStyle='#8a8f99';g.lineWidth=1;g.beginPath();g.moveTo(-16,-5);g.lineTo(0,2);g.lineTo(16,-5);g.stroke();g.restore()}}},
 t_sr4:function(g,k,t){var i;if(k<.34){g.fillStyle='#2a1030';g.fillRect(0,-38,54,7);g.fillRect(5,-31,5,31);g.fillRect(44,-31,5,31);g.fillRect(16,-18,22,5);g.fillRect(34,-42,4,42)}
  else if(k<.67){var f=Math.sin(t+k*30)*8;g.fillStyle='#1a0a22';g.fillRect(0,-170+f,96,56);g.strokeStyle='#6a2a70';g.lineWidth=4;g.strokeRect(0,-170+f,96,56);g.fillStyle='rgba(255,196,239,.4)';g.font='bold 22px sans-serif';g.textAlign='center';g.fillText('？',48+Math.sin(t*.7)*20,-134+f)}
  else{for(i=0;i<6;i++){var u=(t*.12+h(i))%1;g.fillStyle='rgba(255,111,216,'+(.5*(1-u))+')';g.fillRect(h(i+3)*80,-u*190,6,6)}g.fillStyle='#34103c';g.beginPath();g.moveTo(18,0);g.lineTo(34,-92);g.lineTo(50,0);g.fill()}}};
var _bg=G.drawBg;G.drawBg=function(g,key,W,H,cx,cy,sc,t){_bg.apply(this,arguments);var f=PROPS[key];if(!f||!C||!C.R||C.state==='story')return;
 var floor=(C.R.ch-2)*T,sy=(floor-cy)*sc;if(sy<0||sy>H+240*sc)return;var step=6*T,i0=Math.floor(cx/step)-1,i1=i0+Math.ceil(W/sc/step)+3,i;
 for(i=i0;i<i1;i++){if(h(i*3+1)<.14)continue;g.save();g.translate((i*step+h(i)*70-cx)*sc,sy);g.scale(sc,sc);g.globalAlpha=.9;f(g,h(i*7+2),t);g.restore()}};

var _world=X.drawWorld;X.drawWorld=function(g,t){_world.apply(this,arguments);if(!C)return;var R=C.R,s=R.sky;if(!s||!s.br)return;var p=C.P,i;g.save();
 s.br.forEach(function(d){var dir=d.p.dir<0?-1:1,hx=dir>0?d.x+d.w:d.x,hy=d.y+d.h-60;
  g.fillStyle='#050208';g.beginPath();g.ellipse(hx,hy,14,44,0,0,TAU);g.fill();g.strokeStyle=d.off?'#6fffb0':'#ff5a4a';g.lineWidth=5;g.stroke();
  if(d.off){g.fillStyle='#4a5f6f';g.fillRect(hx-16,hy-48,32,96);g.fillStyle='#6fffb0';g.fillRect(hx-16,hy-3,32,6);return}
  g.strokeStyle='rgba(220,240,255,.5)';g.lineWidth=2;for(i=0;i<46;i++){var u=(t*(.5+h(i)*.5)+h(i+3))%1,yy=d.y+h(i+7)*d.h,x=hx-dir*(1-u)*d.w,y=yy+(hy-yy)*u*u;g.globalAlpha=u;g.beginPath();g.moveTo(x,y);g.lineTo(x-dir*(10+u*30),y-(hy-yy)*u*.06);g.stroke()}g.globalAlpha=1});
 s.vac.forEach(function(d){g.strokeStyle='rgba(183,166,255,.5)';g.setLineDash([4,14]);g.lineWidth=3;[d.x,d.x+d.w].forEach(function(x){g.beginPath();g.moveTo(x,d.y);g.lineTo(x,d.y+d.h);g.stroke()});g.setLineDash([])});
 if(s.inv&&p&&!p.ground&&Math.abs(s.drift)>60){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;var sg=s.drift>0?1:-1;for(i=0;i<3;i++){g.beginPath();g.moveTo(p.x+p.w/2-sg*18,p.y+8+i*12);g.lineTo(p.x+p.w/2-sg*(30+Math.abs(s.drift)*.12),p.y+8+i*12);g.stroke()}}
 s.rocks.forEach(function(m){g.strokeStyle='rgba(255,80,60,'+(.5+.5*Math.sin(t*22))+')';g.lineWidth=3;g.beginPath();g.ellipse(m.x,m.gy-2,20,6,0,0,TAU);g.stroke();if(m.age>.7){G.glow(g,m.x,m.y,34,'#ff8a5a',.5);g.fillStyle='#8a7a6a';g.beginPath();g.arc(m.x,m.y,13,0,TAU);g.fill();g.strokeStyle='rgba(255,200,150,.8)';g.beginPath();g.moveTo(m.x,m.y-13);g.lineTo(m.x,m.y-52);g.stroke()}});
 if(s.beams.length){g.save();g.globalCompositeOperation='lighter';s.beams.forEach(function(pts){[[9,'rgba(255,60,60,.3)'],[3,'#ff9a9a']].forEach(function(st){g.lineWidth=st[0];g.strokeStyle=st[1];g.beginPath();pts.forEach(function(q,j){g[j?'lineTo':'moveTo'](q[0]*T+16,q[1]*T+16)});g.stroke()})});g.restore()}
 s.opt.forEach(function(o){var x=o.x+16,y=o.y+16,fy=(R.ch-2)*T;if(o.y+o.h<fy-2){g.strokeStyle='#4a5462';g.lineWidth=5;g.beginPath();g.moveTo(o.x+5,o.y+o.h);g.lineTo(o.x+5,fy);g.stroke();g.fillStyle='#39424e';g.fillRect(o.x-2,fy-6,16,6)}g.fillStyle='#2a3038';g.fillRect(o.x+2,o.y+2,28,28);
  if(o.kind==='mirror'){g.strokeStyle='#e8f6ff';g.lineWidth=5;g.beginPath();g.moveTo(x-13,y+(o.s===1?13:-13));g.lineTo(x+13,y+(o.s===1?-13:13));g.stroke()}
  else{g.fillStyle=o.kind==='emitter'?'#ff6a6a':o.solved?'#6fffb0':'#3a5a4a';g.beginPath();g.arc(x,y,9,0,TAU);g.fill();if(o.solved)G.glow(g,x,y,34,'#6fffb0',.6)}});
 s.relays.forEach(function(d){var x=d.x+16,y=d.y+d.h;g.strokeStyle='#cfd6dd';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-44);g.stroke();g.fillStyle=d.live>0?'#6fffb0':d.wait>0?'#ffd27a':'#ff6a6a';g.beginPath();g.arc(x,y-48,10,0,TAU);g.fill();
  if(d.wait>0||d.live>0){g.fillStyle='#fff';g.font='bold 16px monospace';g.textAlign='center';g.fillText((d.wait>0?d.wait:d.live).toFixed(1)+'s',x,y-68);if(d.wait>0)for(i=0;i<3;i++){g.strokeStyle='rgba(255,210,122,'+(1-((t+i/3)%1))+')';g.lineWidth=2;g.beginPath();g.arc(x,y-48,12+((t+i/3)%1)*30,0,TAU);g.stroke()}}});
 s.tuners.forEach(function(d){var x=d.x+16,y=d.y+d.h,c=d.solved?'#ff6fd8':'#6ff0ff';g.fillStyle='#2a1236';g.fillRect(x-12,y-48,24,48);g.strokeStyle=c;g.lineWidth=2;g.strokeRect(x-12,y-48,24,48);g.beginPath();for(i=0;i<=20;i++)g[i?'lineTo':'moveTo'](x-10+i,y-32+Math.sin(i*.6+t*6)*6);g.stroke();g.beginPath();for(i=0;i<=20;i++)g[i?'lineTo':'moveTo'](x-10+i,y-16+Math.sin(i*.6+t*6+(d.solved?Math.PI:0))*6);g.stroke()});
 s.wave.forEach(function(m){g.strokeStyle=m.gone?'rgba(255,111,216,.25)':'#ffc4ef';g.lineWidth=m.gone?2:5;g.beginPath();for(var x=0;x<=m.w;x+=6)g[x?'lineTo':'moveTo'](m.x+x,m.y+4+Math.sin(x*.12-t*6)*(m.gone?1.5:5));g.stroke();if(!m.gone){g.fillStyle='rgba(255,111,216,.28)';g.fillRect(m.x,m.y,m.w,m.h)}});
 s.echo.forEach(function(m){if(m.gone){g.strokeStyle='rgba(255,196,239,.22)';g.setLineDash([3,7]);g.lineWidth=2;g.strokeRect(m.x,m.y,m.w,m.h);g.setLineDash([])}else{g.globalAlpha=m.t<1?(.4+.6*Math.abs(Math.sin(t*14))):1;g.fillStyle='#8a3f8f';g.fillRect(m.x,m.y,m.w,m.h);g.fillStyle='#ffe6fb';g.fillRect(m.x,m.y,m.w,4);g.globalAlpha=1}});
 s.rings.forEach(function(r){g.strokeStyle='rgba(255,196,239,'+(1-r.a/.7)+')';g.lineWidth=3;g.beginPath();g.arc(r.x,r.y,r.a*470,0,TAU);g.stroke()});
 var b=R.boss;if(b&&!b.dead&&b.started&&finale()&&b.deadT<=0){var w=want(),on=s.tuners[0]&&s.tuners[0].solved;g.fillStyle=w?'#ff6fd8':'#6ff0ff';g.font='bold 20px sans-serif';g.textAlign='center';g.fillText('需要：'+(w?'相消':'相长')+(!!on===w?' ✔':' ✘'),b.x+b.w/2,b.y-18)}
 g.restore();bossDraw(g,t)};

var _screen=X.drawScreen;X.drawScreen=function(g,W,H,t){_screen.apply(this,arguments);if(!C||!C.R.sky)return;var bf=C.R.sky.boss;
 if(bf&&bf.mute>0){var px=(C.P.x+11-C.cam.x)*(C.sc||1),py=(C.P.y+20-C.cam.y)*(C.sc||1),dk=g.createRadialGradient(px,py,H*.14,px,py,H*.34);dk.addColorStop(0,'rgba(5,1,10,0)');dk.addColorStop(1,'rgba(5,1,10,'+Math.min(.95,bf.mute)+')');g.fillStyle=dk;g.fillRect(0,0,W,H)}
 if(!C.R.sky.mute)return;g.save();var v=g.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,6,20,.82)');g.fillStyle=v;g.fillRect(0,0,W,H);g.fillStyle='rgba(216,208,255,.75)';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('……什么也听不见',W/2,H*.9);g.restore()};
})();
