/* v1.2.40 手感反馈：残血红边 + 触屏震动。只做表现，不改玩法与数值 */
(function(){
if(!window.GFX||!GFX.hero)return;
var el=document.createElement('div'),lastHp=null,seen=0,on=false;
el.setAttribute('aria-hidden','true');
el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity .35s;box-shadow:inset 0 0 14vmin 3vmin rgba(200,20,40,.55)';
document.body.appendChild(el);
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(el.animate&&!calm)el.animate([{filter:'opacity(.55)'},{filter:'opacity(1)'},{filter:'opacity(.55)'}],{duration:1100,iterations:Infinity});
function buzz(ms){try{if(GFX.fx.vibe===false)return;if(navigator.vibrate)navigator.vibrate(ms)}catch(e){}}
function show(v){if(v!==on){on=v;el.style.opacity=v?'1':'0'}}
var hero=GFX.hero;
GFX.hero=function(g,o){
 if(o&&o.hp!==undefined){seen=Date.now();
  if(lastHp!==null&&o.hp<lastHp&&'ontouchstart' in window)buzz(40);
  lastHp=o.hp;show(o.hp===1&&GFX.fx.lowhp!==false)}
 return hero.apply(GFX,arguments)};
/* 离开关卡（不再绘制主角）后收起红边 */
setInterval(function(){if(Date.now()-seen>600)show(false)},300);
Array.prototype.forEach.call(document.querySelectorAll('[data-act]'),function(b){
 b.addEventListener('pointerdown',function(e){if(e.pointerType==='touch')buzz(8)})});
})();

/* v1.2.43 Boss 击破光环 + 分场景调色 */
(function(){
if(!window.GFX)return;var pos=null,boss=GFX.boss;
GFX.boss=function(g,b){if(b&&b.w&&g.getTransform){var m=g.getTransform(),c=g.canvas,k=c.width/(c.clientWidth||c.width);
  pos=[(m.a*(b.x+b.w/2)+m.e)/k,(m.d*(b.y+b.h/2)+m.f)/k]}
 return boss.apply(GFX,arguments)};
GFX.bossRing=function(){if(GFX.fx.spark===false)return;var p=pos||[innerWidth/2,innerHeight/2];
 [0,160].forEach(function(delay){var e=document.createElement('div');if(!e.animate)return;
  e.style.cssText='position:fixed;left:'+(p[0]-40)+'px;top:'+(p[1]-40)+'px;width:80px;height:80px;border-radius:50%;border:4px solid #fff3c4;box-shadow:0 0 24px #ffd56a;pointer-events:none;z-index:2;opacity:0';
  document.body.appendChild(e);
  e.animate([{transform:'scale(.3)',opacity:.9},{transform:'scale(9)',opacity:0}],{duration:700,delay:delay,easing:'ease-out'}).onfinish=function(){e.remove()}})};
var TINT={snow:'120,170,255',icecave:'90,210,255',forest:'190,230,120',dawn:'255,180,120',lava:'255,110,60',lab:'120,255,220',underground:'170,130,255',chaos:'255,80,190'};
if(window.FXScene&&FXScene.grade){var grade=FXScene.grade;FXScene.grade=function(g,key,W,H){grade.apply(this,arguments);
 var c=TINT[key];if(!c||GFX.fx.light===false)return;
 g.save();g.globalCompositeOperation='soft-light';g.fillStyle='rgba('+c+',.22)';g.fillRect(0,0,W,H);g.restore()}}
})();

/* v1.2.47 提示卡、Boss 预警与击破光环、首次操作引导 */
(function(){
if(!window.GFX)return;
var cur=null;GFX.card=function(text,ms){if(cur)cur.remove();var e=cur=document.createElement('div');e.textContent=text;
 e.style.cssText='position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:30;pointer-events:none;white-space:pre-line;text-align:center;line-height:1.7;font-size:15px;color:#f2f9ff;background:rgba(10,20,35,.86);border:1px solid rgba(180,220,255,.35);border-radius:14px;padding:10px 18px;max-width:86vw;width:max-content';
 document.body.appendChild(e);setTimeout(function(){e.remove()},ms||3200)};
var rung=new WeakSet(),boss=GFX.boss;
GFX.boss=function(g,b){boss.apply(GFX,arguments);if(!b||!b.w)return;
 if(b.state==='wind'){var t=performance.now()/1000,cx=b.x+b.w/2,cy=b.y+b.h/2,r=Math.max(b.w,b.h)*(.75+.12*Math.sin(t*18));
  g.save();g.strokeStyle='rgba(255,70,70,.9)';g.lineWidth=4;g.setLineDash([12,8]);g.lineDashOffset=-t*60;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
  g.fillStyle='#ffdc4a';g.strokeStyle='#40100c';g.setLineDash([]);g.font='900 34px sans-serif';g.textAlign='center';g.strokeText('!',cx,b.y-18);g.fillText('!',cx,b.y-18);g.restore()}
 if(b.state==='dying'&&!rung.has(b)){rung.add(b);GFX.bossRing()}};
var hero=GFX.hero,told=false;
GFX.hero=function(g,o){if(!told&&o&&o.hp!==undefined){told=true;var seen=false;try{seen=localStorage.getItem('l15_tip')}catch(e){}
  if(!seen){setTimeout(function(){GFX.card('ontouchstart' in window?'左侧摇杆移动，右下按钮跳跃、冲刺、攻击\n下 + 攻击 = 俯冲':'方向键移动与攀爬，跳跃、冲刺、攻击的按键可在设置里查看\n下 + 攻击 = 俯冲',6000);},3800);try{localStorage.setItem('l15_tip','1')}catch(e){}}}
 return hero.apply(GFX,arguments)};
})();
