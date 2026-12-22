/* v1.2.10 质感层：只做表现，不碰玩法与数值 */
(function(){
var TAU=Math.PI*2,now=function(){return performance.now()/1000},on=function(k){return !window.GFX||GFX.fx[k]!==false};
/* 主光源：[水平方向(-1左 1右), 光色]。影子投向反方向 */
var SUN={snow:[-1,'170,200,255'],forest:[-1,'255,232,170']},DEF=[-1,'255,220,180'];
function sun(){return SUN[L15.curBiome]||DEF}
function cold(k){return k==='snow'||String(k).indexOf('t_ny')===0}
function sprite(rgb){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,'rgba('+rgb+',1)');r.addColorStop(1,'rgba('+rgb+',0)');x.fillStyle=r;x.fillRect(0,0,64,64);return c}
var SH=sprite('0,6,18'),HOT=sprite('255,190,110'),MOTE=sprite('235,244,255'),FOG=sprite('190,208,235');
function blob(g,img,x,y,rx,ry,a){var o=g.globalAlpha;g.globalAlpha=o*Math.max(0,Math.min(1,a));g.drawImage(img,x-rx,y-ry,rx*2,ry*2);g.globalAlpha=o}
function shadow(g,x,y,w,a){blob(g,SH,x-sun()[0]*w*.22,y,w*.85,w*.24,a);blob(g,SH,x,y,w*.45,w*.12,a)}

/* 爆点与照亮周围的闪光 */
var booms=[],foes=[],info=new WeakMap(),px=0,last=0;
function boom(x,y,big){if(booms.length<16)booms.push({x:x,y:y,l:.35,r:big?220:95})}
function watch(name){var f=GFX[name];if(!f)return;GFX[name]=function(g,e){
 if(!e||typeof e!=='object')return f.apply(GFX,arguments);
 var s=info.get(e),big=name==='boss',hit=e.flash>0;
 if(!s){s={hit:false,dead:!!e.dead,k:0,d:1,big:big};info.set(e,s);if(foes.length>60)foes.shift();foes.push(e)}
 if(hit&&!s.hit){s.k=1;s.d=e.x+e.w/2>px?1:-1;boom(e.x+e.w/2,e.y+e.h/2,false);}
 s.hit=hit;s.k*=.82;
 if(!e.dead)shadow(g,e.x+e.w/2,e.y+e.h,e.w,.5);
 g.save();g.translate(big?0:s.d*s.k*7,0);
 if(hit&&'filter' in g&&on('glow'))g.filter='brightness(2.4)';
 f.apply(GFX,arguments);g.restore()}}
watch('enemy');watch('boss');

/* 主角：接触阴影与雪地倒影（挤压拉伸和倾斜引擎已有） */
var hero=GFX.hero,floor=0;
GFX.hero=function(g,o,t,accent){if(!o||o.hp===undefined)return hero.apply(GFX,arguments);
 var x=o.x+o.w/2,y=o.y+o.h;px=x;if(o.ground)floor=y;
 var high=floor-y;if(high>-4&&high<160)shadow(g,x,floor,o.w*(1-high/260),.6*(1-high/170));
 if(o.ground&&on('glow')&&cold(L15.curBiome)){g.save();g.translate(0,y*2);g.scale(1,-1);hero.call(GFX,g,o,t,accent,.16);g.restore()}
 hero.apply(GFX,arguments)};

var ground=FXScene.ground;FXScene.ground=function(g){ground.apply(this,arguments);
 var t=now(),dt=Math.min(.05,t-last),i;last=t;
 for(i=foes.length-1;i>=0;i--){var e=foes[i],s=info.get(e);if(e.dead&&!s.dead){s.dead=true;boom(e.x+e.w/2,e.y+e.h/2,true);foes.splice(i,1)}else s.dead=!!e.dead}
 g.save();g.globalCompositeOperation='lighter';
 for(i=booms.length-1;i>=0;i--){var b=booms[i];b.l-=dt;if(b.l<=0){booms.splice(i,1);continue}
  if(on('glow')){var r=b.r*(1.3-b.l);blob(g,HOT,b.x,b.y,r,r,b.l*2.2)}}
 g.restore()};

/* 远景：轻虚化 + 雾 */
var small=document.createElement('canvas'),sg=small.getContext('2d'),bg=GFX.drawBg;
GFX.drawBg=function(g,key,W,H0,camX,camY,sc,time){bg.apply(GFX,arguments);
 if(on('glow')){var w=Math.ceil(W/2.5),h=Math.ceil(H0/2.5);if(small.width!==w||small.height!==h){small.width=w;small.height=h}
  sg.globalCompositeOperation='copy';sg.drawImage(g.canvas,0,0,w,h);g.save();g.globalAlpha=.7;g.drawImage(small,0,0,W,H0);g.restore()}
 if(on('atmo')){for(var i=0;i<5;i++){var span=W+600,x=((i*span/5+time*(6+i*2)-camX*sc*.12)%span+span)%span-300;blob(g,FOG,x,H0*(.68+.05*(i%3)),300,H0*.16,.16)}}};

/* 前景层、主光方向、场景淡入 */
var key0=null,fade=0,gl=0,grade=FXScene.grade;
FXScene.grade=function(g,key,W,H0){grade.apply(this,arguments);var t=now(),dt=Math.min(.05,t-gl),i;gl=t;
 if(key!==key0){key0=key;fade=1}
 g.save();
 if(on('glow')){var s=sun(),x0=s[0]<0?0:W,gr=g.createLinearGradient(x0,0,W-x0,H0);gr.addColorStop(0,'rgba('+s[1]+',.14)');gr.addColorStop(.5,'rgba('+s[1]+',0)');gr.addColorStop(1,'rgba(4,8,24,.22)');g.fillStyle=gr;g.fillRect(0,0,W,H0)}
 if(on('weather')){var snow=cold(key);for(i=0;i<9;i++){var z=1+(i%3)*.6,x=((i*137+t*(snow?-60:9)*z)%(W+80)+W+80)%(W+80)-40,y=((i*89+t*(snow?45:-12)*z)%(H0+80)+H0+80)%(H0+80)-40,r=(snow?5:3)*z;blob(g,MOTE,x,y,r,r,snow?.45:.3)}}
 if(fade>0){g.globalAlpha=fade*fade;g.fillStyle='#050b16';g.fillRect(0,0,W,H0);fade-=dt*2.2}
 g.restore()};

/* 界面：碎片数字与红心弹跳；红心只在掉血时重建样式 */
function bounce(el){if(el&&el.animate)el.animate([{transform:'scale(1)'},{transform:'scale(1.4)'},{transform:'scale(.92)'},{transform:'scale(1)'}],{duration:320,easing:'ease-out'})}
var num=document.getElementById('shardNum'),hp=document.getElementById('hearts'),seen='',lost=0;
if(num)new MutationObserver(function(){if(num.textContent===seen)return;seen=num.textContent;num.style.display='inline-block';bounce(num)}).observe(num,{childList:true,characterData:true,subtree:true});
if(hp)new MutationObserver(function(){var n=hp.querySelectorAll('i.lost').length;if(n>lost){bounce(hp);[].slice.call(hp.querySelectorAll('i.lost'),0,n-lost).forEach(function(el){el.classList.add('q-hurt')})}lost=n}).observe(hp,{childList:true});
})();
