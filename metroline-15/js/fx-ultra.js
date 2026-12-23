/* v1.3.0 极致画质：场景主题、天气与氛围粒子、远景与前景层、地形光影、打击 / Boss 演出、GPU 后期调度、性能分档。
   只观察游戏状态、只负责画；不改玩法、数值、关卡和招式。需要在设置里手动选择才启用。 */
(function(){
var TAU=Math.PI*2,T=32;
function rnd(a,b){return a+Math.random()*(b-a)}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function hash(n){var s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
function wrap(v,m){return (v%m+m)%m}
function mk(w,h){var c=document.createElement('canvas');c.width=Math.max(1,w);c.height=Math.max(1,h);return c}
function dot(c,core){return FXD.dot(c,core==null?.25:core)}
function put(g,img,x,y,r,a){if(a<=.005||r<=0)return;g.globalAlpha=a>1?1:a;g.drawImage(img,x-r,y-r,r*2,r*2)}
function lin(g,x0,y0,x1,y1,stops){var gr=g.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<stops.length;i+=2)gr.addColorStop(stops[i],stops[i+1]);return gr}
function hex3(h){var n=parseInt(String(h).slice(1),16);return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}
var calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function fxk(k){return !window.GFX||GFX.fx[k]!==false}

/* ---------- 性能分档 ---------- */
var forced=/[?&]ultratier=([012])/.exec(location.search);
function detect(){
 if(forced)return +forced[1];
 var touch=('ontouchstart' in window)||navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches,
  mem=navigator.deviceMemory||0,cores=navigator.hardwareConcurrency||4,gpu=window.ULTRAGL?ULTRAGL.gpu():'';
 if(/swiftshader|llvmpipe|software|basic render/i.test(gpu))return 0;
 var weak=/mali-[4t]|mali-g(31|51|52)|adreno \(tm\) [345]|powervr|videocore/i.test(gpu)||(mem&&mem<=3)||cores<=2;
 if(weak)return 0;
 if(touch)return (cores>=6&&(!mem||mem>=6))?1:((mem&&mem<4)?0:1);
 if(/intel.*(hd|uhd) graphics/i.test(gpu)||cores<4||(mem&&mem<4))return 1;
 return 2}
var U={selected:false,off:false,tier:2,
 get on(){return this.selected&&!this.off},
 TIER_NAMES:['流畅档','均衡档','旗舰档'],
 select:function(v){v=!!v;if(v&&!this.selected){this.off=false;this.tier=detect();if(window.ULTRAGL)ULTRAGL.reset()}this.selected=v;if(!v){parts.length=0;title=null;document.body.classList.remove('ultra')}else document.body.classList.toggle('ultra',!this.off)},
 /* 帧率过低时逐级降档；返回提示语，空串表示已经降无可降（交给原有的自动降级） */
 degrade:function(){if(!this.on)return '';if(this.tier>0){this.tier--;return '画面卡顿，极致画质已调整为'+this.TIER_NAMES[this.tier]}this.off=true;document.body.classList.remove('ultra');return '帧率仍偏低，本次已暂时关闭极致画质'},
 maxPixels:function(){return this.on?[1.5e6,2.6e6,4.2e6][this.tier]:5.2e6},
 get gpuActive(){return this.on&&!!window.ULTRAGL&&ULTRAGL.ok}};

/* ---------- 场景主题 ---------- */
function T_(o){return Object.assign({amb:[.97,.98,1.03],sun:[.16,.06],sunC:[1,.86,.62],shadow:[-.02,.0,.05],hi:[.05,.025,-.02],th:.8,bloom:.7,rays:.2,sat:1.12,con:.2,vig:.3,fog:'205,228,250',fogA:.14,rim:'255,225,180',rimA:.75,wx:'snow',fg:'pine',sky:''},o)}
var THEMES={
 snow:T_({sunC:[1,.84,.6],th:.94,bloom:.45,rays:.13,fog:'214,234,252',sky:'day',rim:'255,226,188'}),
 forest:T_({amb:[.93,.99,.94],sun:[.84,.02],sunC:[1,.82,.45],shadow:[-.02,.015,.035],th:.8,bloom:.7,rays:.26,sat:1.16,fog:'170,215,185',fogA:.15,rim:'255,230,150',wx:'forest',fg:'leaf',sky:'day'}),
 cave:T_({amb:[.7,.8,.9],sun:[.62,-.08],sunC:[.35,.85,.75],shadow:[-.01,.01,.045],th:.66,bloom:.9,rays:.11,sat:1.18,con:.14,vig:.34,fog:'70,190,160',fogA:.1,rim:'150,255,215',wx:'cave',fg:'vine'}),
 lava:T_({amb:[.88,.74,.74],sun:[.5,1.12],sunC:[1,.42,.12],shadow:[.03,-.005,.02],hi:[.07,.02,-.03],th:.76,bloom:.75,rays:.13,sat:1.16,con:.24,vig:.36,fog:'255,90,40',fogA:.11,rim:'255,150,70',rimA:.95,wx:'lava',fg:'rock'}),
 ice:T_({amb:[.82,.9,1.04],sun:[.3,-.08],sunC:[.55,.82,1],th:.78,bloom:.8,rays:.2,sat:1.14,fog:'150,210,255',fogA:.13,rim:'190,235,255',wx:'ice',fg:'icicle'}),
 red:T_({amb:[.95,.82,.82],sun:[.8,.04],sunC:[1,.45,.25],shadow:[.04,-.01,.03],th:.72,bloom:.8,rays:.24,sat:1.14,fog:'230,90,80',fogA:.13,rim:'255,140,100',wx:'red',fg:'leaf'}),
 dawn:T_({sun:[.82,.34],sunC:[1,.66,.32],shadow:[.015,-.01,.05],hi:[.08,.035,-.03],th:.84,bloom:.7,rays:.27,sat:1.16,fog:'255,196,150',fogA:.15,rim:'255,196,110',rimA:.95,wx:'dawn',fg:'leaf',sky:'day'}),
 night:T_({amb:[.78,.83,1.04],sun:[.8,.14],sunC:[.55,.68,1],shadow:[-.01,-.005,.06],th:.68,bloom:.95,rays:.08,sat:1.18,fog:'90,120,220',fogA:.13,rim:'170,190,255',wx:'rain',fg:'cable',sky:'night'}),
 station:T_({amb:[.84,.9,1],sun:[.5,-.1],sunC:[.7,.92,1],th:.66,bloom:.85,rays:.06,fog:'150,220,230',fogA:.09,rim:'200,255,248',wx:'station',fg:'cable'}),
 lab:T_({amb:[.82,.92,1],sun:[.4,-.1],sunC:[.4,.95,.85],th:.62,bloom:.9,rays:.07,sat:1.14,fog:'90,210,220',fogA:.09,rim:'140,255,230',wx:'lab',fg:'cable'}),
 chaos:T_({amb:[.86,.74,.98],sun:[.5,.1],sunC:[.85,.4,1],shadow:[.02,-.01,.06],th:.58,bloom:1,rays:.13,sat:1.2,con:.24,fog:'180,80,255',fogA:.13,rim:'230,150,255',wx:'chaos',fg:'rock'}),
 ny:T_({amb:[.86,.88,1.04],sun:[.8,.14],sunC:[.7,.76,1],th:.68,bloom:.95,rays:.07,sat:1.18,fog:'150,160,255',fogA:.11,rim:'255,206,150',wx:'ny',fg:'pine',sky:'night'})};
var tcache={};
function themeName(key){var k=String(key),b=L15.BIOMES[key]||L15.BIOMES.snow,w=b.weather,base=b.base||'';
 var m=[[/^t_ny/,'ny'],[/icecave|^ice/,'ice'],[/redforest/,'red'],[/forest|jungle/,'forest'],[/lava/,'lava'],[/underground|cave/,'cave'],[/dawn|school/,'dawn'],[/night/,'night'],[/lab/,'lab'],[/chaos/,'chaos'],[/station|metro|train/,'station'],[/snow/,'snow']],i;
 for(i=0;i<m.length;i++)if(m[i][0].test(k))return m[i][1];
 if(base&&THEMES[base])return base;
 for(i=0;i<m.length;i++)if(base&&m[i][0].test(base))return m[i][1];
 if(w==='ember')return 'lava';if(w==='leaf')return 'forest';if(w==='redforest')return 'red';
 var s=hex3(b.sky[0]),l=s[0]*.3+s[1]*.59+s[2]*.11;return l<.13?'night':(w==='snow'?'snow':'station')}
function theme(key){return tcache[key]||(tcache[key]=THEMES[themeName(key)])}

/* ---------- 帧状态 ---------- */
var F={dt:0,t:0,last:0,key:'snow',th:THEMES.snow,W:0,H:0,m:null,cam:null,R:null,P:null,lights:[],heats:[],waves:[],punch:[.5,.5,0,0],ca:0,paused:false,camx:0,camy:0,sc:1};
var parts=[],waves=[],flashes=[],title=null,bars=0,barsT=0,caKick=0,punchK=0,punchAt=[0,0],speed=0,room=null,roomT=0;
function cap(){return [220,480,900][U.tier]}
function add(o){if(parts.length<cap()){o.t=0;parts.push(o)}}
/* 雪地等明亮场景里，叠加类特效减弱，避免糊成一片白 */
function glare(){return F.th.sky==='day'?.5:1}
function wave(x,y,r,s,life){if(waves.length<6&&fxk('spark'))waves.push({x:x,y:y,r:r,s:calm?s*.3:s,t:0,life:life||.55})}
function flash(x,y,r,col,life,i){if(flashes.length<24&&fxk('light'))flashes.push({x:x,y:y,r:r,c:col,t:0,life:life||.3,i:(i==null?1.4:i)*glare()})}
function sparks(x,y,col,n,sp,o){if(!fxk('spark'))return;n=Math.round(n*[.5,.8,1.15][U.tier]);for(var i=0;i<n;i++){var a=Math.random()*TAU,v=sp*rnd(.25,1);add({k:'spark',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o&&o.up||60),g:o&&o.g!=null?o.g:620,c:col,w:rnd(1.2,2.8),life:rnd(.25,.75)})}}
function embers(x,y,col,n,sp,rise){n=Math.round(n*[.5,.8,1.1][U.tier]);for(var i=0;i<n;i++){var a=Math.random()*TAU,v=sp*rnd(.2,1);add({k:'ember',x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,rise:rise==null?70:rise,c:col,r:rnd(1.4,3.6),p:rnd(0,9),life:rnd(.6,1.6)})}}
function smoke(x,y,col,n,sp,r){n=Math.round(n*[.5,.8,1][U.tier]);for(var i=0;i<n;i++)add({k:'smoke',x:x+rnd(-8,8),y:y+rnd(-4,4),vx:rnd(-sp,sp),vy:rnd(-sp*.5,sp*.15),c:col,r:r*rnd(.6,1.3),life:rnd(.45,1.05)})}
function debris(x,y,col,n,sp){if(!fxk('spark'))return;n=Math.round(n*[.5,.8,1][U.tier]);for(var i=0;i<n;i++)add({k:'debris',x:x+rnd(-10,10),y:y,vx:rnd(-sp,sp),vy:rnd(-sp*1.3,-sp*.2),c:col,s:rnd(2,5),a:rnd(0,TAU),va:rnd(-14,14),life:rnd(.5,1)})}
function ring(x,y,r,col,life,flat,w){add({k:'ring',x:x,y:y,r:r,c:col,f:flat||1,w:w||6,life:life||.45})}
function impact(x,y,col,r){add({k:'impact',x:x,y:y,c:col,r:r,a:rnd(0,TAU),life:.22})}
function pillar(x,y,col,w,h,life){add({k:'pillar',x:x,y:y,c:col,w:w,h:h,life:life||1})}

/* ---------- 观察游戏状态 ---------- */
var seen=new WeakMap(),pp=null,boss=null,bs=null;
var BOSS_C={frost:'#9fe4ff',ancient:'#b6ff7a',spore:'#e08bff',lava:'#ff8a3a',knight:'#ff4a6a',paradox:'#c890ff',midnight:'#ffd23f'};
function bossCol(b){return BOSS_C[b.type]||'#ffb060'}
function observe(R,P,playing){
 var i,dt=F.dt,cx,cy;
 if(R!==room){room=R;roomT=0;parts.length=0;waves.length=0;flashes.length=0;pp=null;boss=null;bs=null;title=null;barsT=0;bars=0;punchK=0;caKick=0}
 roomT+=dt;
 (R.enemies||[]).forEach(function(e){var s=seen.get(e),f=e.flash>0;cx=e.x+e.w/2;cy=e.y+e.h/2;
  if(s){if(f&&!s.f&&!e.dead){sparks(cx,cy,'#fff2b8',16,360);impact(cx,cy,'#fff6d0',34);flash(cx,cy,130,'#ffd28a',.2,1.5);wave(cx,cy,90,.45,.3);caKick=Math.max(caKick,.35)}
   if(e.dead&&!s.d){sparks(cx,cy,'#ffd27a',34,440);embers(cx,cy,'#ffb45a',18,150);smoke(cx,cy,'#c9d6f0',9,70,18);ring(cx,cy,86,'#fff0c0',.5);ring(cx,cy,52,'#ffffff',.3);impact(cx,cy,'#ffffff',60);flash(cx,cy,220,'#ffb45a',.45,1.9);wave(cx,cy,170,.85,.5);caKick=.7;punch(cx,cy,.018)}}
  seen.set(e,{f:f,d:!!e.dead})});
 /* 收集物与信标 */
 (R.shards||[]).concat(R.xblue||[],R.hearts||[]).forEach(function(d){var g=!!d.got,s=seen.get(d);
  if(s!==undefined&&g&&!s&&playing){cx=d.x+16;cy=d.y+16;var col=d.kind==='heart'?'#ff8aa8':d.kind==='yellowshard'?'#ffe066':d.kind==='gift'?'#ff7a9a':'#8fe4ff';
   sparks(cx,cy,col,22,300,{g:120,up:90});embers(cx,cy,col,16,110,120);ring(cx,cy,64,col,.55);ring(cx,cy,36,'#ffffff',.3);pillar(cx,cy+16,col,30,240,.8);flash(cx,cy,190,col,.55,1.5);wave(cx,cy,110,.35,.45);
   for(i=0;i<10;i++)add({k:'orbit',x:cx,y:cy,a:i*TAU/10,c:col,life:.75})}
  seen.set(d,g)});
 (R.checks||[]).forEach(function(c){var l=!!c.lit,s=seen.get(c);if(s!==undefined&&l&&!s){cx=c.x+c.w/2;cy=c.y+c.h;pillar(cx,cy,'#ffe27a',70,520,1.6);ring(cx,cy,150,'#ffe27a',.9,.28,8);ring(cx,cy,100,'#ffffff',.6,.28);embers(cx,cy-30,'#ffd86a',44,160,130);flash(cx,cy-40,360,'#ffd86a',1,1.7);wave(cx,cy-30,220,.55,.8)}seen.set(c,l)});
 (R.fire||[]).forEach(function(f){if(!seen.get(f)){seen.set(f,1);cx=f.x+f.w/2;cy=f.y+f.h;var col=f.col&&f.col.length===7?f.col:'#ff8a4a';sparks(cx,cy,col,20,380,{up:260});smoke(cx,cy,'#6a5a62',6,60,20);flash(cx,cy-40,260,col,.6,1.8);wave(cx,cy,150,.55,.45)}});
 (R.icicles||[]).forEach(function(c){var s=seen.get(c);if(s&&s!=='gone'&&c.gone){sparks(c.x+c.w/2,c.y+c.h,'#d8f4ff',18,280);smoke(c.x+c.w/2,c.y+c.h,'#dff4ff',6,60,14)}seen.set(c,c.gone?'gone':c.st||'x')});
 /* 主角动作 */
 if(P){cx=P.x+P.w/2;var by=P.y+P.h,snowy=/snow|ice|ny/.test(themeName(R.biome)),dustC=snowy?'#f0f8ff':'#d8c8b0';
  if(pp&&playing){
   if(P.ground&&!pp.ground){var hard=pp.vy>560;if(pp.slam){ring(cx,by,190,'#ffd28a',.6,.24,10);ring(cx,by,120,'#ffffff',.4,.24);smoke(cx-20,by-4,dustC,14,190,20);smoke(cx+20,by-4,dustC,14,190,20);debris(cx,by-4,'#8a96aa',22,300);sparks(cx,by-4,'#ffd28a',30,460,{up:200});flash(cx,by-10,300,'#ffb45a',.45,2);wave(cx,by,240,1,.6);caKick=.8;punch(cx,by,.025)}
     else if(pp.vy>220){smoke(cx,by-2,dustC,hard?14:7,hard?120:70,hard?14:9);ring(cx,by,hard?80:44,'#e8f6ff',.35,.22,3);if(hard){wave(cx,by,100,.3,.35);debris(cx,by-2,dustC,8,150)}}}
   if(P.jumps===2&&pp.jumps<2){embers(cx,by,'#7dffe8',16,120,-60);wave(cx,by,80,.35,.35);flash(cx,by,120,'#7dffe8',.25,1)}
   if(P.dash>0&&!(pp.dash>0)){speed=1;wave(cx,by-P.h/2,120,.55,.35);flash(cx,by-P.h/2,170,'#9ff4ff',.3,1.3);sparks(cx,by-P.h/2,'#c8fbff',12,260,{g:0,up:0});caKick=Math.max(caKick,.4)}
   if(P.dash>0){add({k:'ember',x:cx+rnd(-8,8),y:P.y+rnd(4,P.h-4),vx:-P.vx*rnd(.05,.2),vy:rnd(-20,20),rise:0,c:'#9ff4ff',r:rnd(2,4.5),p:0,life:rnd(.2,.45)})}
   if(P.atk>0&&!(pp.atk>0)){flash(cx+P.face*34,P.y+P.h*.45,110,'#cfefff',.18,1.1);for(i=0;i<8;i++){var a=rnd(-1,1);add({k:'ember',x:cx+P.face*(30+Math.cos(a)*14),y:P.y+P.h*.45+Math.sin(a)*40,vx:P.face*rnd(30,130),vy:a*90,rise:0,c:'#e8fbff',r:rnd(1.2,2.6),p:0,life:rnd(.18,.4)})}}
   if(P.hp<pp.hp){sparks(cx,P.y+P.h/2,'#ff6a7a',22,320);flash(cx,P.y+P.h/2,200,'#ff4a5a',.35,1.6);wave(cx,P.y+P.h/2,160,.7,.45);caKick=1}
   if(P.ground&&Math.abs(P.vx)>110){P._ut=(P._ut||0)+dt;if(P._ut>.07){P._ut=0;smoke(cx-Math.sign(P.vx)*10,by-3,dustC,1,30,6);if(P.ride){sparks(cx-P.face*22,by-3,'#9dffc0',3,110)}}}
   if(P.climb&&Math.random()<dt*12)embers(cx,P.y+P.h/2,'#c8ff9a',1,40,30)}
  pp={ground:P.ground,vy:P.vy,jumps:P.jumps,dash:P.dash,atk:P.atk,hp:P.hp,slam:P.slam}}
 observeBoss(R,playing)}
function punch(x,y,k){if(!calm){punchK=Math.max(punchK,k);punchAt=[x,y]}}
function observeBoss(R,playing){
 var b=R.boss;if(!b){return}
 var col=bossCol(b),cx=b.x+b.w/2,cy=b.y+b.h/2,dt=F.dt,size=Math.max(b.w,b.h),i,a,r;
 var ph=b.type==='paradox'?b.ph:b.phase,f=b.flash>0;
 if(b!==boss){boss=b;bs={started:!!b.started,state:b.state,f:f,ph:ph,dead:!!b.dead,acc:0,done:!!b.dead};return}
 if(b.started&&!bs.started&&!b.dead){barsT=2.6;title={a:'BOSS',b:b.label||'',c:col,t:0,life:2.6};wave(cx,cy,420,1,.9);ring(cx,cy,size*2.2,col,1,1,10);embers(cx,cy,col,60,300,40);flash(cx,cy,520,col,1.2,1.8);punch(cx,cy,.04);caKick=.8}
 if(!b.dead){
  if(b.state!==bs.state){
   if(b.state==='atk'){wave(cx,cy,260,.8,.55);ring(cx,cy,size*1.5,col,.45,1,8);flash(cx,cy,320,col,.35,1.8);sparks(cx,cy,col,28,420);punch(cx,cy,.015)}
   if(b.state==='trans'){wave(cx,cy,500,1,1);barsT=1.6;pillar(cx,cy+b.h/2,col,size*1.2,700,1.4)}
   if(b.state==='dying'){barsT=3;title={a:'',b:'击 破',c:'#ffe9a8',t:-.9,life:2.2};wave(cx,cy,520,1,.8);flash(cx,cy,520,col,.6,1.5);caKick=1;punch(cx,cy,.06);sparks(cx,cy,'#ffffff',60,700)}}
  if(f&&!bs.f&&b.state!=='dying'){sparks(cx+rnd(-b.w*.3,b.w*.3),cy+rnd(-b.h*.3,b.h*.3),'#ffe2a0',26,480);impact(cx,cy,'#fff6d0',size*.7);flash(cx,cy,230,'#ffd28a',.25,1.8);wave(cx,cy,150,.6,.35);debris(cx,cy,col,8,220);caKick=Math.max(caKick,.6);punch(cx,cy,.012)}
  if(ph>bs.ph){wave(cx,cy,560,1,1);for(i=0;i<3;i++)ring(cx,cy,size*(1.4+i*.8),i===1?'#ffffff':col,.6+i*.25,1,9-i*2);embers(cx,cy,col,80,380,60);smoke(cx,cy,col,16,160,34);flash(cx,cy,620,col,1.1,2.2);caKick=1;punch(cx,cy,.035)}
  /* 蓄力：向内汇聚的能量 */
  bs.acc+=dt;
  if(b.state==='wind'||b.state==='trans'){while(bs.acc>.018){bs.acc-=.018;a=Math.random()*TAU;r=size*rnd(1.1,2.2);add({k:'converge',x:cx,y:cy,a:a,r:r,c:col,life:rnd(.3,.55)})}}
  else if(b.started){while(bs.acc>.07){bs.acc-=.07;embers(b.x+rnd(0,b.w),b.y+rnd(b.h*.3,b.h),col,1,26,60)}}else bs.acc=0;
  if(b.state==='dying'){bs.boom=(bs.boom||0)-dt;if(bs.boom<=0){bs.boom=.14;var ex=b.x+rnd(0,b.w),ey=b.y+rnd(0,b.h);sparks(ex,ey,col,20,460);impact(ex,ey,'#ffffff',rnd(30,70));ring(ex,ey,rnd(40,90),'#fff0c0',.4);smoke(ex,ey,'#b9b0c8',4,70,18);flash(ex,ey,260,col,.3,1.8);wave(ex,ey,130,.5,.35)}}
 }
 if(b.dead&&!bs.done){bs.done=true;barsT=2;wave(cx,cy,760,1,1.3);wave(cx,cy,420,1,.8);for(i=0;i<4;i++)ring(cx,cy,size*(1.5+i),i%2?'#ffffff':col,.7+i*.3,1,12-i*2);
  sparks(cx,cy,'#ffffff',50,800,{up:120});sparks(cx,cy,col,80,600);embers(cx,cy,col,110,420,30);embers(cx,cy,'#ffe27a',70,300,90);smoke(cx,cy,'#d8d0ea',26,200,44);debris(cx,cy,col,40,420);pillar(cx,cy+b.h/2,'#fff3c4',size*1.6,900,1.8);flash(cx,cy,900,'#fff0c0',1.4,1.5);
  for(i=0;i<90;i++)add({k:'confetti',x:cx+rnd(-60,60),y:cy+rnd(-60,20),vx:rnd(-300,300),vy:rnd(-520,-100),c:['#ffd23f','#ff6a8a','#7dffe8','#9fb8ff','#c9ff7a'][i%5],a:rnd(0,TAU),va:rnd(-9,9),life:rnd(1.4,2.8)});caKick=1;punch(cx,cy,.07)}
 bs.started=!!b.started;bs.state=b.state;bs.f=f;bs.ph=ph;bs.dead=!!b.dead}

/* ---------- 世界层粒子 ---------- */
function drawParts(g,dt){var i,p,u,f;
 g.save();g.lineCap='round';
 /* 先画烟尘（正常混合），再画发光体（叠加） */
 for(i=0;i<parts.length;i++){p=parts[i];if(p.k!=='smoke'&&p.k!=='debris'&&p.k!=='confetti')continue;u=p.t/p.life;f=1-u;
  if(p.k==='smoke'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=Math.pow(.08,dt);p.vy=p.vy*Math.pow(.15,dt)-14*dt;put(g,dot(p.c,.15),p.x,p.y,p.r*(.7+u*1.8),f*.42)}
  else{p.vy+=(p.k==='debris'?900:360)*dt;if(p.k==='confetti'){p.vy*=Math.pow(.25,dt);p.vx*=Math.pow(.3,dt)}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;g.save();g.globalAlpha=Math.min(1,f*2.5);g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;if(p.k==='debris')g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.8);else g.fillRect(-4,-2.5*Math.abs(Math.sin(p.a*2)),8,5*Math.abs(Math.sin(p.a*2))+.5);g.restore()}}
 g.globalCompositeOperation='lighter';
 for(i=parts.length-1;i>=0;i--){p=parts[i];p.t+=dt;u=p.t/p.life;if(u>=1){parts.splice(i,1);continue}f=1-u;var e=1-f*f*f;
  switch(p.k){
  case'spark':p.vy+=p.g*dt;p.vx*=Math.pow(.12,dt);p.vy*=Math.pow(.4,dt);p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,f*1.8);g.strokeStyle=p.c;g.lineWidth=p.w*f+.4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.05,p.y-p.vy*.05);g.stroke();g.strokeStyle='#ffffff';g.lineWidth=p.w*.45*f;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.018,p.y-p.vy*.018);g.stroke();put(g,dot(p.c,.15),p.x,p.y,p.w*4,f*.55);break;
  case'ember':if(F.th.sky==='day')f*=.7;p.vx*=Math.pow(.2,dt);p.vy=p.vy*Math.pow(.2,dt)-p.rise*dt;p.x+=(p.vx+Math.sin(p.t*7+p.p)*18)*dt;p.y+=p.vy*dt;var tw=.75+.25*Math.sin(p.t*22+p.p);put(g,dot(p.c,.15),p.x,p.y,p.r*3.6,f*.6*tw);put(g,dot('#ffffff',.5),p.x,p.y,p.r*.9,f*tw);break;
  case'ring':g.globalAlpha=f*.35*glare();g.strokeStyle=p.c;g.lineWidth=p.w*f*3*glare()+1;g.beginPath();g.ellipse(p.x,p.y,p.r*e,p.r*e*p.f,0,0,TAU);g.stroke();g.globalAlpha=f*(.4+.6*glare());g.lineWidth=p.w*f*.8+.6;g.stroke();break;
  case'impact':var R0=p.r*(.4+e*.9);g.globalAlpha=f*glare();g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.a);for(var j=0;j<8;j++){g.rotate(TAU/8);var L=R0*(j%2?.6:1.25),W0=R0*.09*f;g.beginPath();g.moveTo(0,-W0);g.lineTo(L,0);g.lineTo(0,W0);g.fill()}g.restore();put(g,dot(p.c,.1),p.x,p.y,R0*1.2,f*.7*glare());break;
  case'pillar':var a=u<.15?u/.15:f/.85,w=p.w*(.55+.45*f);g.globalAlpha=Math.max(0,a)*.7*glare();g.drawImage(shaftSprite(p.c),p.x-w,p.y-p.h,w*2,p.h);g.drawImage(shaftSprite('#ffffff'),p.x-w*.3,p.y-p.h,w*.6,p.h);break;
  case'orbit':var rr=10+e*46,an=p.a+e*3.6;put(g,dot(p.c,.3),p.x+Math.cos(an)*rr,p.y+Math.sin(an)*rr-e*46,7*f+2,f);break;
  case'converge':var d=p.r*(1-u*u),x0=p.x+Math.cos(p.a)*d,y0=p.y+Math.sin(p.a)*d;g.globalAlpha=Math.min(1,u*3);g.strokeStyle=p.c;g.lineWidth=2.4;g.beginPath();g.moveTo(x0,y0);g.lineTo(x0+Math.cos(p.a)*(8+22*u),y0+Math.sin(p.a)*(8+22*u));g.stroke();put(g,dot(p.c,.2),x0,y0,7,u);break;
  }}
 g.restore()}
var shafts={};
function shaftSprite(col){var c=shafts[col];if(c)return c;c=mk(64,128);var x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,64,128);x.globalCompositeOperation='destination-in';x.fillStyle=lin(x,0,0,64,0,[0,'rgba(0,0,0,0)',.5,'#000',1,'rgba(0,0,0,0)']);x.fillRect(0,0,64,128);x.fillStyle=lin(x,0,0,0,128,[0,'rgba(0,0,0,0)',.7,'rgba(0,0,0,.7)',1,'#000']);x.fillRect(0,0,64,128);return shafts[col]=c}

/* Boss 法阵（画在 Boss 身后）与击破光芒 */
function bossAura(g,R,t){var b=R.boss;if(!b||b.dead||!b.started||!fxk('glow'))return;
 var col=bossCol(b),cx=b.x+b.w/2,cy=b.y+b.h/2,size=Math.max(b.w,b.h),wind=b.state==='wind'||b.state==='trans',i;
 g.save();g.globalCompositeOperation='lighter';
 put(g,dot(col,.05),cx,cy,size*(1.7+.12*Math.sin(t*3)),wind?.5:.26);
 if(wind){g.translate(cx,cy);g.strokeStyle=col;var R0=size*(1.15+.06*Math.sin(t*14));
  [1,-1].forEach(function(dir,k){g.save();g.rotate(t*dir*(1.3+k*.5));var r=R0*(1-k*.2),n=k?5:6;g.globalAlpha=.85;g.lineWidth=2.5;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke();g.lineWidth=1.3;g.globalAlpha=.7;
   g.beginPath();for(i=0;i<=n;i++){var a=i*TAU/n*2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.stroke();for(i=0;i<24;i++){var a2=i*TAU/24;g.beginPath();g.moveTo(Math.cos(a2)*r*1.04,Math.sin(a2)*r*1.04);g.lineTo(Math.cos(a2)*r*(i%3?1.1:1.18),Math.sin(a2)*r*(i%3?1.1:1.18));g.stroke()}g.restore()})}
 if(b.state==='dying'){g.translate(cx,cy);g.rotate(t*.8);g.fillStyle='#fff0c8';for(i=0;i<12;i++){g.rotate(TAU/12);g.globalAlpha=(.1+.08*Math.sin(t*11+i*2))*glare();var L=size*(2+1.2*hash(i)),w=.07+.05*hash(i+3);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(-w)*L,Math.sin(-w)*L);g.lineTo(Math.cos(w)*L,Math.sin(w)*L);g.fill()}}
 g.restore()}

/* ---------- 天气与氛围：屏幕空间，远 / 中 / 近三层 ---------- */
var seeds=[];for(var si=0;si<520;si++)seeds.push({x:Math.random(),y:Math.random(),z:Math.random(),p:Math.random()*TAU,q:Math.random()});
/* [种类, 颜色, 数量, 横速, 纵速, 大小, 层(0 远 1 中 2 近)] */
var WX={
 snow:[['snow','#eaf4ff',120,-30,32,1.2,0],['snow','#ffffff',80,-70,70,2.2,1],['bokeh','#eef7ff',14,-190,150,13,2],['dust','#cfe8ff',40,-18,6,1,1]],
 ny:[['snow','#dfe8ff',90,-14,28,1.2,0],['snow','#ffffff',55,-26,55,2.1,1],['bokeh','#ffd9a0',8,-10,30,14,2],['bokeh','#ff9ac0',6,12,-12,11,2],['confetti','#ffd23f',34,-20,48,3,1],['lantern','#ffb060',9,6,-20,5,0]],
 forest:[['dust','#fff0b0',70,8,6,1.3,0],['leaf','#a8e060',30,-42,34,4.5,1],['fly','#d8ff70',34,0,0,2,1],['leaf','#7ab848',7,-90,70,13,2],['bokeh','#e8ffb0',10,6,-4,14,2]],
 cave:[['spore','#7affd8',90,5,-10,1.4,0],['fly','#8affc8',26,0,0,2,1],['drip','#aee8ff',14,0,520,1.4,1],['bokeh','#70f0d0',9,8,-12,15,2]],
 lava:[['ember','#ff7a30',110,10,-55,1.4,0],['ember','#ffb050',70,22,-105,2.4,1],['ash','#8a7078',46,-20,24,2,1],['bokeh','#ff8a40',11,30,-140,12,2]],
 ice:[['glint','#dff6ff',60,3,6,2,0],['snow','#d8f0ff',60,-12,24,1.6,1],['spore','#a8e4ff',40,6,-8,1.2,0],['bokeh','#c0eaff',9,-14,20,13,2]],
 red:[['ember','#ff6a50',50,6,-28,1.4,0],['leaf','#ff5a3a',44,-50,40,4.5,1],['leaf','#d8402a',7,-100,75,13,2],['bokeh','#ff9a70',9,8,-8,14,2]],
 dawn:[['dust','#ffe8c0',80,10,4,1.3,0],['petal','#ffc0d4',44,-48,36,4,1],['petal','#ffd8e4',8,-100,70,11,2],['bokeh','#ffdca0',14,6,-8,16,2]],
 rain:[['rain','#9ab8ff',130,-130,640,1,0],['rain','#c8dcff',60,-200,900,1.5,1],['fly','#ffd880',14,0,0,1.8,1],['bokeh','#8aa8ff',8,4,-4,16,2]],
 station:[['dust','#ffe6b0',90,-30,3,1.3,0],['dust','#c8fff6',34,-60,5,1.8,1],['bokeh','#ffe0a0',10,-90,0,13,2]],
 lab:[['data','#7affe0',60,0,-26,1.6,0],['dust','#c0f0ff',50,8,-4,1.2,1],['bokeh','#80ffe8',8,6,-10,13,2]],
 chaos:[['shard','#d8a0ff',46,-16,-12,5,0],['spore','#e070ff',80,14,-22,1.6,1],['data','#ff70c8',30,0,-60,1.8,0],['bokeh','#c080ff',11,20,-18,15,2]]};
function weather(g,layer){var W=F.W,H=F.H,t=F.t,list=WX[F.th.wx]||WX.snow,sc=F.sc,k=Math.max(.7,sc*.62),dens=[.45,.72,1][U.tier],
 gust=Math.sin(t*.37)*.6+Math.sin(t*.91)*.4,n=0,i,j;
 if(!fxk('weather'))return;
 g.save();g.lineCap='round';
 for(j=0;j<list.length;j++){var w=list[j],kind=w[0],col=w[1],cnt=Math.round(w[2]*dens);if(w[6]!==layer){n+=w[2];continue}
  var par=[.18,.55,1.35][layer],soft=dot(col,kind==='bokeh'?.55:.3);
  g.globalCompositeOperation=(kind==='snow'||kind==='leaf'||kind==='petal'||kind==='ash'||kind==='confetti')?'source-over':'lighter';
  for(i=0;i<cnt;i++){var s=seeds[(n+i)%520],z=.6+s.z*.8,
    x=wrap(s.x*(W+120)+t*w[3]*z-F.camx*sc*par*z+(kind==='rain'?0:gust*22*z+Math.sin(t*(.5+s.q)+s.p)*14),W+120)-60,
    y=wrap(s.y*(H+120)+t*w[4]*z-F.camy*sc*par*z*.6,H+120)-60,r=w[5]*z*k;
   switch(kind){
   case'snow':put(g,soft,x,y,r*2,layer?.55+s.q*.4:.4+s.q*.3);break;
   case'bokeh':if(kind){var near=F.P?Math.hypot(x-F.px,y-F.py):999;put(g,soft,x,y,r*1.9,(.1+.09*Math.sin(t*1.2+s.p))*clamp((near-60)/160,.2,1))}break;
   case'dust':case'spore':put(g,soft,x,y,r*2.4,.22+.34*Math.abs(Math.sin(t*(.5+s.q)+s.p)));break;
   case'ember':var fl=.5+.5*Math.sin(t*(6+s.q*8)+s.p);put(g,soft,x+Math.sin(t*2+s.p)*9,y,r*3,(.4+.5*fl)*(layer?1:.65));if(layer)put(g,dot('#fff0c0',.5),x+Math.sin(t*2+s.p)*9,y,r*.7,fl);break;
   case'fly':x=wrap(s.x*W+Math.sin(t*.3*(1+s.q)+s.p)*70+Math.sin(t*1.1+s.p*3)*16-F.camx*sc*.5,W);y=H*(.28+s.y*.68)+Math.cos(t*.41*(1+s.z)+s.p)*40;var bl=Math.pow(Math.max(0,Math.sin(t*(.8+s.q)+s.p*5)),3);put(g,soft,x,y,r*6,.12+.55*bl);put(g,dot('#ffffff',.5),x,y,r*.9,.2+.8*bl);break;
   case'ash':g.globalAlpha=.55;g.fillStyle=col;g.save();g.translate(x,y);g.rotate(t*(1+s.q)+s.p);g.fillRect(-r,-r*.35,r*2,r*.7);g.restore();break;
   case'leaf':case'petal':g.save();g.translate(x,y);g.rotate(t*(.8+s.q)+s.p);g.scale(1,.25+.75*Math.abs(Math.sin(t*2.2+s.p)));g.globalAlpha=layer===2?.42:.85;g.fillStyle=col;g.beginPath();if(kind==='leaf'){g.moveTo(-r*1.5,0);g.quadraticCurveTo(0,-r,r*1.5,0);g.quadraticCurveTo(0,r,-r*1.5,0)}else{g.ellipse(0,0,r*1.15,r*.75,0,0,TAU)}g.fill();g.restore();break;
   case'confetti':g.save();g.translate(x,y);g.rotate(t*(2+s.q*3)+s.p);g.globalAlpha=.8;g.fillStyle=['#ffd23f','#ff6a8a','#7dffe8','#9fb8ff','#ff9ad5'][i%5];g.fillRect(-r,-r*.6*Math.abs(Math.sin(t*4+s.p)),r*2,r*1.2*Math.abs(Math.sin(t*4+s.p))+.4);g.restore();break;
   case'rain':g.globalAlpha=layer?.4:.24;g.strokeStyle=col;g.lineWidth=r*.9;g.beginPath();g.moveTo(x,y);g.lineTo(x+4*z*k,y-19*z*k);g.stroke();break;
   case'drip':g.globalAlpha=.5;g.strokeStyle=col;g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-11*k);g.stroke();put(g,soft,x,y,r*2.5,.6);break;
   case'glint':var a=Math.pow(Math.max(0,Math.sin(t*(1+s.q)+s.p)),10);if(a>.04){put(g,soft,x,y,r*3,a*.8);g.globalAlpha=a;g.fillStyle='#fff';g.fillRect(x-r*3,y-.5,r*6,1);g.fillRect(x-.5,y-r*3,1,r*6)}break;
   case'data':g.globalAlpha=.2+.45*Math.abs(Math.sin(t*3+s.p));g.fillStyle=col;g.fillRect(x,y,r*1.2,r*(3+s.q*7));break;
   case'shard':g.save();g.translate(x,y);g.rotate(t*.5*(s.q-.5)*4+s.p);g.globalAlpha=.3+.2*Math.sin(t*2+s.p);g.fillStyle=col;g.beginPath();g.moveTo(0,-r*1.6);g.lineTo(r*.7,0);g.lineTo(0,r);g.lineTo(-r*.5,-r*.2);g.fill();g.restore();break;
   case'lantern':g.globalCompositeOperation='lighter';put(g,soft,x,y,r*5,.3);g.globalAlpha=.85;g.fillStyle='#ffb860';g.beginPath();g.ellipse(x,y,r*.7,r,0,0,TAU);g.fill();g.globalCompositeOperation='source-over';break}}
  n+=w[2]}
 g.restore()}

/* ---------- 远景：天体、极光流星、飞鸟、雾层 ---------- */
var FOG={};function fogSprite(c){var s=FOG[c];if(s)return s;s=mk(128,64);var x=s.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba('+c+',1)');r.addColorStop(.55,'rgba('+c+',.45)');r.addColorStop(1,'rgba('+c+',0)');x.setTransform(1,0,0,.5,0,0);x.fillStyle=r;x.fillRect(0,0,128,128);return FOG[c]=s}
function farScene(g){var W=F.W,H=F.H,t=F.t,th=F.th,i,x,y;
 g.save();
 if(fxk('atmo')){
  var sx=th.sun[0]*W,sy=th.sun[1]*H,sc='rgb('+th.sunC.map(function(v){return Math.round(v*255)}).join()+')';
  g.globalCompositeOperation='lighter';
  if(th.sky==='day'){var hr=Math.max(W,H)*.36,gr=g.createRadialGradient(sx,sy,0,sx,sy,hr);gr.addColorStop(0,'rgba(255,248,226,.5)');gr.addColorStop(.08,'rgba(255,226,170,.24)');gr.addColorStop(1,'rgba(255,200,130,0)');g.fillStyle=gr;g.fillRect(sx-hr,sy-hr,hr*2,hr*2)}
  if(th.sky==='night'){
   for(var k=0;k<3;k++){var base=H*(.12+k*.075),col=['80,255,190','110,160,255','210,120,255'][k];g.fillStyle=lin(g,0,base-H*.12,0,base+H*.13,[0,'rgba('+col+',0)',.6,'rgba('+col+',.13)',1,'rgba('+col+',0)']);g.beginPath();
    for(x=-20;x<=W+40;x+=32){y=base-H*.08+Math.sin(x*.007+t*.3+k*2+F.camx*.0007)*H*.055+Math.sin(x*.019-t*.5)*H*.012;x<0?g.moveTo(x,y):g.lineTo(x,y)}
    for(x=W+40;x>=-20;x-=32){y=base+H*.08+Math.sin(x*.01-t*.22+k)*H*.045;g.lineTo(x,y)}g.fill()}
   var mt=(t%5.3)/1.1;if(mt<1){var n=Math.floor(t/5.3),x0=W*(.25+hash(n)*.7),y0=H*(.04+hash(n+1)*.2),mx=x0-mt*W*.28,my=y0+mt*H*.2;g.globalAlpha=Math.sin(mt*Math.PI);g.strokeStyle=lin(g,mx,my,mx+90,my-64,[0,'#ffffff',1,'rgba(160,190,255,0)']);g.lineWidth=2;g.beginPath();g.moveTo(mx,my);g.lineTo(mx+90,my-64);g.stroke();put(g,dot('#dce8ff',.3),mx,my,7,Math.sin(mt*Math.PI))}
   g.globalAlpha=1}
  g.globalCompositeOperation='source-over';
  if(th.sky==='day'){g.strokeStyle='rgba(30,45,70,.55)';g.lineCap='round';for(i=0;i<7;i++){var z=.6+hash(i)*.7;x=wrap(hash(i+2)*(W+600)+t*26*z-F.camx*F.sc*.08,W+600)-300;y=H*(.12+hash(i+4)*.2)+Math.sin(t*.8+i)*9;var fl=Math.sin(t*(6+i%3)+i*2)*4*z;g.lineWidth=1.6*z;g.beginPath();g.moveTo(x-7*z,y-fl);g.quadraticCurveTo(x-3*z,y-2,x,y);g.quadraticCurveTo(x+3*z,y-2,x+7*z,y-fl);g.stroke()}}
  /* 地平线雾气：拉开远中景 */
  g.fillStyle=lin(g,0,H*.38,0,H,[0,'rgba('+th.fog+',0)',.62,'rgba('+th.fog+','+th.fogA+')',1,'rgba('+th.fog+','+(th.fogA*1.5)+')']);g.fillRect(0,H*.38,W,H*.62);
  var img=fogSprite(th.fog),nf=[3,5,7][U.tier];
  for(i=0;i<nf;i++){var w=W*(.45+hash(i)*.4),h=H*(.16+hash(i+1)*.14);x=wrap(hash(i+2)*(W+w)+t*(7+i*3)-F.camx*F.sc*(.12+i*.035),W+w)-w;y=H*(.56+hash(i+3)*.3);g.globalAlpha=th.fogA*(1.1+.4*Math.sin(t*.3+i));g.drawImage(img,x,y,w,h)}}
 g.restore();
 weather(g,0)}

/* ---------- 前景遮挡物（虚化剪影），靠近主角时淡出 ---------- */
var fgCache={};
function fgSprite(kind,top,v,tint){var key=kind+top+v+tint,c=fgCache[key];if(c)return c;
 var s=mk(240,160),x=s.getContext('2d'),i,n=v*17+(top?3:9)+kind.length;function r(k){return hash(n+k*7.7)}
 x.fillStyle=tint;x.strokeStyle=tint;x.lineCap='round';
 /* 松枝：沿主干叠几层下垂的针叶团，轮廓圆厚，虚化后不会发碎 */
 function needle(bx,by,ex,ey,w){var N=9,j,k;x.lineWidth=5;x.beginPath();x.moveTo(bx,by);x.quadraticCurveTo((bx+ex)/2,(by+ey)/2-12,ex,ey);x.stroke();
  for(j=0;j<=N;j++){var u=j/N,px=bx+(ex-bx)*u,py=by+(ey-by)*u-Math.sin(u*Math.PI)*8,l=w*(1.15-u*.75)*(.8+hash(j+bx+w)*.4);x.beginPath();x.moveTo(px-l*.55,py-3);x.quadraticCurveTo(px,py-l*.45,px+l*.75,py-2);
   for(k=0;k<=4;k++){var q=1-k/4;x.lineTo(px-l*.55+l*1.3*q,py+l*(k%2?.38:.75)*(.7+Math.sin(q*Math.PI)*.4))}x.closePath();x.fill()}}
 function leaf(px,py,l,a){x.save();x.translate(px,py);x.rotate(a);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(l*.5,-l*.42,l,0);x.quadraticCurveTo(l*.5,l*.42,0,0);x.fill();x.restore()}
 if(top){
  if(kind==='pine'){needle(-8,-4,150+r(1)*60,52+r(2)*30,30);needle(14,-12,86+r(3)*40,88+r(4)*20,22);needle(196,-14,234,44,18);x.fillStyle='rgba(235,245,255,.75)';for(i=0;i<12;i++){var u=i/12;x.beginPath();x.ellipse(u*(150+r(1)*60),u*(52+r(2)*30)-10-Math.sin(u*Math.PI)*8,13-u*7,4,.3,0,TAU);x.fill()}}
  else if(kind==='leaf'){for(i=0;i<90;i++){var px=r(i)*240,py=Math.pow(r(i+1),2.2)*105;leaf(px,py,16+r(i+2)*20,r(i+3)*6.28)}for(i=0;i<3;i++){x.lineWidth=2;x.beginPath();var vx=40+i*70+r(i)*30;x.moveTo(vx,0);x.quadraticCurveTo(vx+18,60,vx+4,110+r(i+9)*40);x.stroke();for(var j=1;j<6;j++)leaf(vx+9,j*20+10,13,j%2?.5:2.6)}}
  else if(kind==='vine'){for(i=0;i<7;i++){var vx2=10+i*34+r(i)*14,len=40+r(i+3)*110;x.lineWidth=2+r(i+5)*3;x.beginPath();x.moveTo(vx2,0);x.bezierCurveTo(vx2+20,len*.3,vx2-18,len*.6,vx2+4,len);x.stroke();for(var q=14;q<len;q+=18)leaf(vx2+Math.sin(q*.08)*6,q,11,q%36?.6:2.5)}x.beginPath();x.moveTo(0,0);for(i=0;i<=12;i++)x.lineTo(i*20,10+r(i+20)*22);x.lineTo(240,0);x.fill()}
  else if(kind==='icicle'||kind==='rock'){x.beginPath();x.moveTo(0,0);var px2=0;for(i=0;i<9;i++){var w=18+r(i)*20,h=(kind==='rock'?30:40)+Math.pow(r(i+4),2)*(kind==='rock'?80:105);x.lineTo(px2,12+r(i+8)*12);x.lineTo(px2+w*(.4+r(i+2)*.2),h);px2+=w;x.lineTo(px2,10+r(i+6)*10)}x.lineTo(240,0);x.fill();if(kind==='icicle'){x.strokeStyle='rgba(210,240,255,.55)';x.lineWidth=2;x.stroke()}}
  else{for(i=0;i<4;i++){x.lineWidth=3+r(i)*4;x.beginPath();x.moveTo(-10,i*14+r(i+1)*20);x.quadraticCurveTo(110+r(i+2)*50,50+i*24+r(i+3)*30,250,6+r(i+4)*40);x.stroke()}x.fillRect(30+r(5)*40,0,10,46);x.fillRect(18+r(5)*40,42,34,18)}
 }else{
  if(kind==='pine'){x.beginPath();x.moveTo(0,160);x.quadraticCurveTo(60,70+r(1)*30,120,118);x.quadraticCurveTo(180,90+r(2)*40,240,160);x.fill();needle(40,160,30+r(3)*30,80,18);needle(150,160,190,92,16)}
  else if(kind==='leaf'||kind==='vine'){for(i=0;i<34;i++){var bx=20+r(i)*200;x.save();x.translate(bx,165);x.rotate(-1.57+(r(i+1)-.5)*1.7);leaf(0,0,40+r(i+2)*58,0);x.restore()}}
  else{x.beginPath();x.moveTo(0,160);var px3=0;for(i=0;i<8;i++){px3+=30;x.lineTo(px3-15-r(i)*8,74+r(i+2)*70);x.lineTo(px3,120+r(i+3)*34)}x.lineTo(240,160);x.fill()}
 }
 /* 缩小再放大，得到景深虚化 */
 var small=mk(120,80),sx=small.getContext('2d');sx.imageSmoothingQuality='high';sx.drawImage(s,0,0,120,80);c=mk(240,160);var cx=c.getContext('2d');cx.imageSmoothingQuality='high';cx.drawImage(small,0,0,240,160);return fgCache[key]=c}
var FGTINT={pine:'#122641',leaf:'#0c2220',vine:'#06171a',icicle:'#16344f',rock:'#160a12',cable:'#0a1120'};
function foreground(g){if(!fxk('atmo')||!F.R||F.R.lv&&F.R.lv.egg)return;var W=F.W,H=F.H,kind=F.th.fg,tint=FGTINT[kind],sc=F.sc,i,k=Math.min(1.25,H/620);
 g.save();
 function item(top,i,span,par){var x=wrap(i*span+hash(i*3+(top?1:2))*span*.5-F.camx*sc*par,W+span*2)-span,v=(i+(top?0:1))%3,w=240*k*(top?.95:.7)*(.8+hash(i+v)*.45),h=w*.667*(top?1:.72),y=top?-h*.14:H-h*.62,
   near=F.P?Math.hypot(clamp(F.px,x,x+w)-F.px,clamp(F.py,y,y+h)-F.py):999,a=clamp((near-30)/130,.15,1)*(top?.86:.8);
   /* 左上角留给血条与目标 */
   if(top&&x<250&&y<190)a*=.35;g.globalAlpha=a;g.drawImage(fgSprite(kind,top?1:0,v,tint),x,y,w,h)}
 var n=Math.ceil((W+1200)/560)+1;for(i=0;i<n;i++)item(true,i,560,1.3);
 var m=Math.ceil((W+1600)/760)+1;for(i=0;i<m;i++)item(false,i,760,1.55);
 g.restore()}

/* ---------- 地形：投影、环境光遮蔽、受光边、冰面 / 金属反光、熔岩 ---------- */
var shadowMap=null,shadowRoom=null,shadowCells=null;
function isSolid(v){return v===1||v===3||v===4||v===5}
function cellAt(R,x,y){if(x<0||x>=R.cw)return 1;if(y<0)return 0;if(y>=R.ch)return R.cells[R.ch-1][x]||0;return R.cells[y][x]||0}
function bakeShadow(R){var s=4,c=mk(R.cw*s,R.ch*s),x=c.getContext('2d'),cx,cy;x.fillStyle='#020616';
 for(cy=0;cy<R.ch;cy++)for(cx=0;cx<R.cw;cx++){var v=R.cells[cy][cx];if(isSolid(v))x.fillRect(cx*s,cy*s,s,s);else if(v===2)x.fillRect(cx*s,cy*s,s,s*.4)}
 var h=mk(R.cw*2,R.ch*2),hx=h.getContext('2d');hx.drawImage(c,0,0,h.width,h.height);shadowMap=h;shadowRoom=R}
function backShadow(g,R){if(!U.on||!fxk('light'))return;if(shadowRoom!==R)bakeShadow(R);
 var dir=F.th.sun[0]<.5?1:-1,w=R.cw*T,h=R.ch*T;g.save();g.imageSmoothingEnabled=true;
 g.globalAlpha=.2;g.drawImage(shadowMap,dir*9,11,w,h);g.globalAlpha=.11;g.drawImage(shadowMap,dir*24,28,w,h);g.restore()}
var edge={};
function edgeSprite(kind,col){var k=kind+col,c=edge[k];if(c)return c;c=mk(32,32);var x=c.getContext('2d');
 if(kind==='rim')x.fillStyle=lin(x,0,0,0,32,[0,'rgba('+col+',.85)',.1,'rgba('+col+',.45)',.36,'rgba('+col+',0)']);
 else if(kind==='under')x.fillStyle=lin(x,0,32,0,0,[0,'rgba(2,4,18,.62)',.55,'rgba(2,4,18,.12)',1,'rgba(2,4,18,0)']);
 else if(kind==='deep')x.fillStyle=lin(x,0,0,0,32,[0,'rgba(2,4,18,0)',1,'rgba(2,4,18,.3)']);
 else x.fillStyle=lin(x,0,0,32,0,[0,'rgba('+col+',.7)',.14,'rgba('+col+',.2)',.4,'rgba('+col+',0)']);
 x.fillRect(0,0,32,32);return edge[k]=c}
function terrain(g,R,t,x0,x1,y0,y1){if(!U.on||!fxk('light'))return;
 var th=F.th,cx,cy,a=Math.max(0,Math.floor(x0/T)),b=Math.min(R.cw-1,Math.ceil(x1/T)),c=Math.max(0,Math.floor(y0/T)),d=Math.min(R.ch-1,Math.ceil(y1/T)),
  sunLeft=th.sun[0]<.5,rim=edgeSprite('rim',th.rim),side=edgeSprite('side',th.rim),under=edgeSprite('under',''),deep=edgeSprite('deep',''),shade=edgeSprite('side','2,4,18'),
  glossy=/snow|ice|ny|station/.test(themeName(R.biome)),sweeps=[];
 g.save();
 for(cy=c;cy<=d;cy++)for(cx=a;cx<=b;cx++){if(!isSolid(R.cells[cy][cx]))continue;var x=cx*T,y=cy*T,up=isSolid(cellAt(R,cx,cy-1)),dn=isSolid(cellAt(R,cx,cy+1)),lf=isSolid(cellAt(R,cx-1,cy)),rt=isSolid(cellAt(R,cx+1,cy));
  g.globalCompositeOperation='source-over';
  if(up){var u2=isSolid(cellAt(R,cx,cy-2));g.globalAlpha=u2?1:.55;g.drawImage(deep,x,y,T,T);if(u2&&isSolid(cellAt(R,cx,cy-3))){g.globalAlpha=.3;g.fillStyle='#02040f';g.fillRect(x,y,T,T)}}
  if(!dn){g.globalAlpha=1;g.drawImage(under,x,y,T,T)}
  if(!(sunLeft?rt:lf)){g.globalAlpha=.8;g.save();g.translate(x+(sunLeft?T:0),y);g.scale(sunLeft?-1:1,1);g.drawImage(shade,0,0,T,T);g.restore()}
  g.globalCompositeOperation='lighter';
  if(!(sunLeft?lf:rt)){g.globalAlpha=.42;g.save();g.translate(x+(sunLeft?0:T),y);g.scale(sunLeft?1:-1,1);g.drawImage(side,0,0,T,T);g.restore()}
  if(!up){g.globalAlpha=.55;g.drawImage(rim,x,y,T,T);
   if(glossy){var s=Math.sin((x-t*190)*.0075);if(s>.985){g.globalAlpha=(s-.985)*48;g.drawImage(shaftSprite('#ffffff'),x,y,T,9)}
    var tw=Math.pow(Math.max(0,Math.sin(t*(1.3+hash(cx+cy*9))+hash(cx*7+cy)*TAU)),18);if(tw>.05){var gx=x+hash(cx*3+cy)*T,gy=y+3;put(g,dot('#dff4ff',.2),gx,gy,7*tw+2,tw);g.globalAlpha=tw;g.fillStyle='#fff';g.fillRect(gx-7*tw,gy-.5,14*tw,1);g.fillRect(gx-.5,gy-7*tw,1,14*tw)}}}}
 /* 金属机关上的扫光 */
 (R.movers||[]).concat(R.convs||[],R.gates||[],R.switches||[],R.saws||[]).forEach(function(m){if(m.gone||m.x+m.w<x0||m.x>x1)return;
  var u=wrap(t*.55+m.x*.0031+m.y*.0017,1.7);if(u<1){g.save();g.beginPath();g.rect(m.x,m.y,m.w,m.h);g.clip();g.globalCompositeOperation='lighter';g.globalAlpha=.55*Math.sin(u*Math.PI);g.translate(m.x-18+(m.w+36)*u,m.y+m.h/2);g.rotate(.45);var hh=Math.max(m.h,T)*1.6;g.drawImage(shaftSprite('#e8f6ff'),-10,-hh/2,20,hh);g.restore()}});
 /* 熔岩：液面高光、气泡、火星 */
 g.globalCompositeOperation='lighter';
 (R.lavas||[]).forEach(function(l){var lx=Math.max(l.x,x0),rx=Math.min(l.x+l.w,x1),x;if(rx<=lx)return;
  g.globalAlpha=.75;g.fillStyle=lin(g,0,l.y-46,0,l.y+10,[0,'rgba(255,120,30,0)',.85,'rgba(255,150,40,.42)',1,'rgba(255,230,140,0)']);g.fillRect(lx,l.y-46,rx-lx,56);
  for(x=Math.floor(lx/26)*26;x<rx;x+=26){var n=x*.13+l.y,u=wrap(t*(.5+hash(n))+hash(n+1)*5,1),px=clamp(x+hash(n+2)*22,l.x+4,l.x+l.w-4);
   put(g,dot('#ffd070',.35),px,l.y+5,3+u*7,(1-u)*.85);if(hash(n+3)>.55)put(g,dot('#ff9a40',.3),px+Math.sin(u*7+n)*8,l.y-u*(50+hash(n+4)*70),2.6*(1-u)+1,(1-u))}});
 g.restore()}

/* ---------- 世界层入口 ---------- */
function world(g,R,P,t,playing){if(!U.on||!R)return;observe(R,P,playing);drawParts(g,F.dt)}

/* ---------- 每帧开始 ---------- */
function begin(R,P,W,H,cam,sc,paused){
 if(!U.on)return false;var now=performance.now()/1000,dt=Math.min(.05,Math.max(0,now-F.last));F.last=now;
 F.paused=paused;F.dt=paused?0:dt;F.t+=F.dt;F.W=W;F.H=H;F.sc=sc;F.R=R;F.P=P;F.key=R?R.biome:'snow';F.th=theme(F.key);
 if(R){F.camx=cam.x;F.camy=cam.y}else{F.camx=F.t*30;F.camy=0}
 F.m=null;
 if(P&&R){F.px=(P.x+P.w/2-cam.x)*sc;F.py=(P.y+P.h/2-cam.y)*sc}else{F.px=F.py=-999}
 return true}
function back(g){if(U.on)farScene(g)}
/* 世界变换就绪后记录，给光照和扭曲换算坐标用 */
function mark(g){if(U.on)F.m=g.getTransform()}
function front(g){if(!U.on)return;
 weather(g,1);
 var i;if(speed>0&&fxk('atmo')&&!calm){var W=F.W,H=F.H;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#dff8ff';g.lineCap='round';for(i=0;i<26;i++){var y=hash(i*3+Math.floor(F.t*24))*H,side=i%2,len=(40+hash(i)*170)*speed,x=side?W-len-hash(i+4)*W*.12:hash(i+4)*W*.12;g.globalAlpha=speed*.34;g.lineWidth=1+hash(i+2)*1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y);g.stroke()}g.restore()}
 speed=Math.max(0,speed-F.dt*3.2);if(F.P&&F.P.dash>0)speed=Math.max(speed,.8);
 weather(g,2);foreground(g)}

/* ---------- 灯光收集 ---------- */
function lights(R,LIGHTS,t){var L=[],m=F.m,vx0=-m.e/m.a,vy0=-m.f/m.d,vw=F.W*F.dpr/m.a,vh=F.H*F.dpr/m.d,P=F.P;
 function add_(x,y,r,col,i,sh,pri){if(x+r<vx0||x-r>vx0+vw||y+r<vy0||y-r>vy0+vh)return;var c=hex3(col.length===7?col:'#ffffff');L.push([x,y,r,c[0],c[1],c[2],i,sh==null?1:sh,(pri||1)*i*r/(1+Math.hypot(x-(vx0+vw/2),y-(vy0+vh/2))/500)])}
 for(var k=0;k<flashes.length;k++){var f=flashes[k],u=f.t/f.life;add_(f.x,f.y,f.r*(1.05+u*.3),f.c,f.i*(1-u)*(1-u),.8,6)}
 if(!R){return L}
 var b=R.boss;if(b&&!b.dead){var wind=b.state==='wind'||b.state==='trans'||b.state==='dying';add_(b.x+b.w/2,b.y+b.h/2,wind?430:300,bossCol(b),wind?1.15+.35*Math.sin(t*16):.7,.8,5)}
 if(P&&!(P.dead>0)){add_(P.x+P.w/2,P.y+P.h*.35,190,'#bcd8ff',.14,.9,4);if(P.ride)add_(P.x+P.w/2+P.face*70,P.y+P.h-20,200,'#fff0a0',.9,1,4);if(P.dash>0)add_(P.x+P.w/2,P.y+P.h/2,170,'#8ff0ff',.8,.6,4)}
 (R.decor||[]).forEach(function(d){var l=LIGHTS[d.kind];if(l)add_(d.x+d.w/2,d.y+d.h*l[3],l[1]*3,l[0],.7+.09*Math.sin(t*7+d.x)+.05*Math.sin(t*17+d.y),1,2)});
 (R.checks||[]).forEach(function(c){if(c.lit)add_(c.x+c.w/2,c.y,250,'#ffe27a',.85,1,2)});
 (R.lavas||[]).forEach(function(l){var n=Math.max(1,Math.round(l.w/190)),j;for(j=0;j<n;j++)add_(l.x+l.w*(j+.5)/n,l.y-6,210,'#ff6a20',.75+.15*Math.sin(t*3+j*2+l.x),.9,1.5)});
 (R.fire||[]).concat(R.flames||[]).forEach(function(f){if(f.on===false||f.active===false)return;add_(f.x+f.w/2,f.y+f.h/2,Math.max(170,f.h*1.6),'#ff8a40',1.1,.8,2)});
 (R.lasers||[]).forEach(function(z){if(z.active)add_(z.x+z.w/2,z.y+z.h/2,160,'#ff4a6a',.9,.6)});
 (R.proj||[]).forEach(function(q){add_(q.x,q.y,100,q.col&&q.col.length===7?q.col:'#ffb060',.8,.5,1.5)});
 (R.shards||[]).concat(R.xblue||[]).forEach(function(o){if(!o.got)add_(o.x+16,o.y+16,105,o.kind==='yellowshard'?'#ffd84a':o.kind==='gift'?'#ff7a9a':'#5ac8ff',.42+.12*Math.sin(t*4+o.x),.7,.8)});
 (R.gems||[]).forEach(function(o){if(!o.gone)add_(o.x+o.w/2,o.y+o.h/2,95,'#7affd8',.65,.7)});
 if(R.exit)add_(R.exit.x+R.exit.w/2,R.exit.y+R.exit.h/2,230,'#8affd8',.75+.12*Math.sin(t*2.4),.8,1.5);
 L.sort(function(a,b){return b[8]-a[8]});return L}
/* 角色轮廓光：优先取附近最强的光，否则用场景主光 */
U.rimLight=function(x,y){var th=F.th,best=null,bv=.16,L=F.lights,i;
 for(i=0;i<L.length;i++){var l=L[i],dx=l[0]-x,dy=l[1]-y,d=Math.hypot(dx,dy);if(d<14||d>l[2])continue;var v=(1-d/l[2])*l[6]*(1-(l[3]*l[4]*l[5])*.4);if(v>bv){bv=v;best={dx:dx/d,dy:dy/d,c:Math.round(l[3]*255)+','+Math.round(l[4]*255)+','+Math.round(l[5]*255),a:clamp(.3+v*.6,.35,.7)}}}
 if(best)return best;var sx=th.sun[0]<.5?-.75:.75;return {dx:sx,dy:th.sun[1]>1?.66:-.66,c:th.rim,a:th.rimA*.75}};

/* ---------- GPU 后期 ---------- */
var occ=null;
function occupancy(R){var w=R.cw,h=R.ch,n=w*h,x,y;if(!occ||occ.w!==w||occ.h!==h)occ={w:w,h:h,data:new Uint8Array(n),base:new Uint8Array(n),room:null};
 if(occ.room!==R||occ.cells!==R.cells){occ.room=R;occ.cells=R.cells;for(y=0;y<h;y++)for(x=0;x<w;x++){var v=R.cells[y][x];occ.base[y*w+x]=isSolid(v)?255:v===2?90:0}}
 occ.data.set(occ.base);
 (R.movers||[]).concat(R.crumbles||[],R.convs||[],R.gates||[]).forEach(function(m){if(m.gone||m.openT>.5)return;var a=Math.max(0,Math.round(m.x/T)),b=Math.min(w,Math.round((m.x+m.w)/T)),c=Math.max(0,Math.floor(m.y/T)),d=Math.min(h,Math.ceil((m.y+m.h)/T));for(var yy=c;yy<d;yy++)for(var xx=a;xx<b;xx++)occ.data[yy*w+xx]=m.h<T?140:255});
 return occ}
function post(g,canvas,R,LIGHTS){if(!U.on)return;
 var dt=F.dt,i,dpr=canvas.width/Math.max(1,F.W);F.dpr=dpr;
 /* 计时放在这里，保证后期不可用时也能正常消退 */
 for(i=waves.length-1;i>=0;i--){waves[i].t+=dt;if(waves[i].t>=waves[i].life)waves.splice(i,1)}
 for(i=flashes.length-1;i>=0;i--){flashes[i].t+=dt;if(flashes[i].t>=flashes[i].life)flashes.splice(i,1)}
 caKick=Math.max(0,caKick-dt*2.6);punchK*=Math.pow(.015,dt);
 var m=F.m||{a:dpr,d:dpr,e:0,f:0},th=F.th;F.m=m;
 F.lights=R&&fxk('light')?lights(R,LIGHTS,F.t):[];
 if(!window.ULTRAGL||!ULTRAGL.ok)return;
 var W=canvas.width,H=canvas.height,view=[W/m.a,H/m.d],org=[-m.e/m.a,-m.f/m.d];
 function uv(x,y){return [(x*m.a+m.e)/W,1-(y*m.d+m.f)/H]}
 var ws=waves.map(function(w){var p=uv(w.x,w.y),u=w.t/w.life;return [p[0],p[1],w.r*(1-Math.pow(1-u,3))*m.d/H,w.s*(1-u)]});
 var hs=[];if(R&&fxk('atmo'))(R.lavas||[]).forEach(function(l){var a=uv(l.x,l.y),b=uv(l.x+l.w,l.y);if(b[0]<0||a[0]>1||a[1]<-.2||a[1]>1||hs.length>=4)return;hs.push([a[0],b[0],a[1],150*m.d/H])});
 var pu=punchK>.001?uv(punchAt[0],punchAt[1]):[.5,.5],lit=R&&fxk('light')?1:0,sx=th.sun[0]<.5?-.55:.55,sy=th.sun[1]>1?.83:-.83;
 var out=ULTRAGL.render(canvas,{tier:U.tier,org:org,view:view,room:R?[R.cw*T,R.ch*T]:view,occ:R&&fxk('light')?occupancy(R):null,lights:F.lights,theme:R?th:THEMES.snow,
  sunP:[th.sun[0],1-th.sun[1]],sunDir:[sx,sy],waves:ws,heats:hs,punch:[pu[0],pu[1],punchK,0],ca:calm?0:.0022+caKick*.011,time:F.t,lit:lit,rays:fxk('atmo')?th.rays:0,bloom:fxk('glow')?th.bloom*(th.sky==='day'&&waves.length>2?.6:1):0,vig:fxk('vig')?th.vig:0});
 if(!out)return;
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(out,0,0);g.restore()}
/* ---------- 画在后期之上：镜头光晕、电影黑边、Boss 名牌 ---------- */
function overlay(g){if(!U.on)return;var W=F.W,H=F.H,th=F.th,dt=F.dt,i;
 if(F.R&&fxk('atmo')&&th.sky==='day'){var sx=th.sun[0]*W,sy=Math.max(10,th.sun[1]*H),dx=W/2-sx,dy=H/2-sy,fl=.75+.25*Math.sin(F.camx*.004);g.save();g.globalCompositeOperation='lighter';
  [[.45,26,'#8fd0ff',.1],[.7,12,'#ffd28a',.16],[1.15,52,'#a890ff',.06],[1.5,18,'#7dffe0',.1],[1.82,80,'#ffb070',.05]].forEach(function(f){put(g,dot(f[2],.75),sx+dx*f[0],sy+dy*f[0],f[1]*Math.min(1.4,H/600),f[3]*fl)});
  g.globalAlpha=.1*fl;g.drawImage(shaftSprite('#fff2d0'),sx-2,sy-W*.18,4,W*.18);g.translate(sx,sy);g.rotate(Math.PI/2);g.globalAlpha=.13*fl;g.drawImage(shaftSprite('#fff2d0'),-3,-W*.22,6,W*.22);g.rotate(Math.PI);g.drawImage(shaftSprite('#fff2d0'),-3,-W*.22,6,W*.22);g.restore()}
 barsT=Math.max(0,barsT-dt);bars+=((barsT>0?1:0)-bars)*Math.min(1,dt*7);
 if(bars>.01){var bh=Math.min(H*.065,46)*bars;g.fillStyle='rgba(2,3,8,.88)';g.fillRect(0,0,W,bh);g.fillRect(0,H-bh*.55,W,bh*.55)}
 if(title){title.t+=dt;if(title.t>title.life)title=null;else if(title.t>0){var u=title.t,a=Math.min(1,u*4,(title.life-u)*3),cy=H*.34,fs=Math.round(Math.min(46,W*.062)),slide=Math.pow(1-Math.min(1,u*2.2),3)*120;
   g.save();g.globalAlpha=a;g.fillStyle=lin(g,0,0,W,0,[0,'rgba(4,6,16,0)',.5,'rgba(4,6,16,.68)',1,'rgba(4,6,16,0)']);g.fillRect(0,cy-fs*1.05,W,fs*1.9);
   g.fillStyle=lin(g,0,0,W,0,[0,'rgba(255,255,255,0)',.5,title.c,1,'rgba(255,255,255,0)']);g.fillRect(0,cy-fs*1.05,W,2);g.fillRect(0,cy+fs*.85,W,2);
   g.textAlign='center';g.textBaseline='middle';
   if(title.a){g.font='900 '+Math.round(fs*.34)+'px sans-serif';g.fillStyle=title.c;g.fillText(title.a.split('').join('  '),W/2-slide,cy-fs*.66)}
   g.font='900 '+fs+'px "Noto Sans SC",sans-serif';g.shadowColor=title.c;g.shadowBlur=22;g.fillStyle='#ffffff';g.fillText(title.b,W/2+slide,cy+(title.a?fs*.14:-fs*.08));g.restore()}}
}
U.begin=begin;U.back=back;U.backShadow=backShadow;U.terrain=terrain;U.aura=function(g,R,t){if(U.on)bossAura(g,R,F.t)};U.world=world;U.mark=mark;U.front=front;U.post=post;U.overlay=overlay;
U.stats=function(){return {on:U.on,tier:U.tier,gpu:U.gpuActive,parts:parts.length,lights:F.lights.length}};
window.ULTRA=U;
})();
