/* v1.3.4 极致画质 · 敌人与 Boss 受击、死亡特效。只观察状态变化，不改任何数值。 */
(function(){
var U=window.ULTRA;if(!U)return;
var room=null,mem=new Map(),parts=[],rings=[],M=null,last=0,dt=0,bossT=0;
function burst(x,y,col,n,speed,size){for(var i=0;i<n&&parts.length<320;i++){var a=Math.random()*6.283,v=speed*(.35+Math.random()*.65);parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:0,l:.22+Math.random()*.38,c:col,w:size*(.5+Math.random())})}}
function ring(x,y,col,r,l){if(rings.length<24)rings.push({x:x,y:y,c:col,r:r,a:0,l:l})}
function watch(o,boss){var m=mem.get(o),x=o.x+o.w/2,y=o.y+o.h/2,f=o.flash||0,gone=boss?!!(o.dead||o.deadT>0):!!(o.dead&&o.hp<=0),k=boss?2:1;
 if(!m){mem.set(o,{f:f,g:gone});return}
 if(f>m.f+.05&&!gone){burst(x,y,'255,236,190',(6+U.tier*4)*k,240*k,2*k);ring(x,y,'255,255,255',26*k,.18)}
 if(gone&&!m.g){burst(x,y,'255,190,110',(16+U.tier*8)*k,260*k,2.4*k);burst(x,y,'170,200,255',10*k,120*k,2);ring(x,y,'255,210,150',56*k,.38);ring(x,y,'150,200,255',84*k,.55)}
 m.f=f;m.g=gone}
var b=U.begin;U.begin=function(r,p,w,h,cam,s,paused){var v=b.apply(this,arguments),now=performance.now()/1000;dt=paused?0:Math.min(.05,now-(last||now));last=now;M=null;if(r!==room){room=r;mem=new Map();parts.length=rings.length=0}return v};
var tr=U.terrain;U.terrain=function(g,r){var v=tr.apply(this,arguments);if(U.on&&r){M=g.getTransform();
 /* 被立即移除的召唤物：上一帧还在、现在已死亡 */
 mem.forEach(function(m,o){if(o.temp&&o.dead&&!m.g){watch(o,false)}});
 (r.enemies||[]).forEach(function(e){watch(e,false)});var bs=r.boss;if(bs){watch(bs,true);if(bs.deadT>0&&!bs.dead){bossT+=dt;if(bossT>.16){bossT=0;var x=bs.x+Math.random()*bs.w,y=bs.y+Math.random()*bs.h;burst(x,y,'255,200,120',12,220,3);ring(x,y,'255,230,180',40,.3)}}}}return v};
var fr=U.front;U.front=function(g){var v=fr.apply(this,arguments);if(!U.on||!M||(window.GFX&&GFX.fx.light===false))return v;g.save();g.setTransform(M);g.globalCompositeOperation='lighter';g.lineCap='round';
 for(var i=parts.length-1;i>=0;i--){var q=parts[i];q.a+=dt;if(q.a>q.l){parts.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-4*dt;q.vy=q.vy*(1-4*dt)+220*dt;var u=1-q.a/q.l;
  g.globalAlpha=u;g.strokeStyle='rgb('+q.c+')';g.lineWidth=q.w*u+.4;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x-q.vx*.035,q.y-q.vy*.035);g.stroke()}
 for(i=rings.length-1;i>=0;i--){var c=rings[i];c.a+=dt;if(c.a>c.l){rings.splice(i,1);continue}var k=c.a/c.l;g.globalAlpha=(1-k)*.7;g.strokeStyle='rgb('+c.c+')';g.lineWidth=5*(1-k)+.5;g.beginPath();g.arc(c.x,c.y,c.r*(1-Math.pow(1-k,3)),0,6.283);g.stroke()}
 g.restore();return v};
})();
