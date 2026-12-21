/* 动效层：只观察游戏状态、只负责画，不改玩法。烟花、冲击波、刀光、光轨、收集爆闪。开关：glow（光影）、atmo（烟花）。 */
(function(){
var list=[],trail=[],prev=null,last=0,room=null,fw=[],nextFw=0;
var COL=['#ffd23f','#ff6a8a','#7dffe8','#9fb8ff','#c9ff7a','#ff9ad5'];
function rnd(a,b){return a+Math.random()*(b-a)}
function pick(){return COL[Math.random()*COL.length|0]}
function add(o){if(list.length<260){o.t=0;list.push(o)}}
function ring(x,y,r,col,life,flat){add({k:'ring',x:x,y:y,r:r,c:col,life:life||.45,f:flat||1})}
function burst(x,y,col,n,spd){for(var i=0;i<n;i++){var a=i/n*6.283+rnd(-.2,.2),s=spd*rnd(.5,1);add({k:'ray',x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,c:col||pick(),life:rnd(.35,.7)})}}
/* 每帧在世界坐标里调用 */
function world(g,R,P,t,playing){
 var dt=Math.min(.05,Math.max(0,t-last));last=t;
 if(R!==room){room=R;list=[];trail=[];prev=null}
 if(!GFX.fx.on||!P)return;
 var cx=P.x+P.w/2,by=P.y+P.h,got={},i;
 (R.xblue||[]).concat(R.shards).forEach(function(d){got[d.id]=d.got?1:0});
 var lit={};R.checks.forEach(function(c){lit[c.id]=c.lit?1:0});
 if(prev&&playing){
  if(P.ground&&!prev.ground&&prev.vy>250){ring(cx,by,prev.vy>600?80:48,'#e8f6ff',.4,.25);burst(cx,by-3,'#dff1ff',8,150)}
  if(P.jumps===2&&prev.jumps<2){ring(cx,by,46,'#7dffe8',.45,.35);ring(cx,by,26,'#ffffff',.3,.35)}
  if(P.dash>0&&!(prev.dash>0)){ring(cx,by-P.h/2,58,'#7fe3e6',.35);burst(cx,by-P.h/2,'#bff8ff',10,260)}
  if(P.atk>0&&!(prev.atk>0))add({k:'slash',x:cx,y:by-P.h*.55,d:P.face,life:.2});
  if(!!P.ride!==prev.ride){ring(cx,by-12,62,'#7dff9a',.5);burst(cx,by-16,'#c9ffd8',12,190)}
  (R.xblue||[]).concat(R.shards).forEach(function(d){if(got[d.id]&&prev.got[d.id]===0){var x=d.x+16,y=d.y+16;ring(x,y,54,'#ffe27a');burst(x,y,null,16,230);add({k:'text',x:x,y:y,s:'✦ +1',life:.9})}});
  R.checks.forEach(function(c){if(lit[c.id]&&prev.lit[c.id]===0){var x=c.x+c.w/2,y=c.y+c.h;add({k:'beam',x:x,y:y,life:1.1});ring(x,y,90,'#ffe27a',.7,.3)}})}
 prev={ground:P.ground,vy:P.vy,jumps:P.jumps,dash:P.dash,atk:P.atk,ride:!!P.ride,got:got,lit:lit};
 /* 电瓶车光轨 */
 if(P.ride&&Math.abs(P.vx)>80)trail.push({x:cx-P.face*24,y:by-14,t:0});
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 for(i=trail.length-1;i>=0;i--){trail[i].t+=dt;if(trail[i].t>.3)trail.splice(i,1)}
 for(i=1;i<trail.length;i++){var a=trail[i-1],b=trail[i],k=1-b.t/.3;if(Math.abs(a.x-b.x)>50)continue;g.globalAlpha=k*.75;g.strokeStyle='#5dff9a';g.lineWidth=9*k;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();g.strokeStyle='#eafff0';g.lineWidth=2.5*k;g.stroke()}
 for(i=list.length-1;i>=0;i--){var o=list[i];o.t+=dt;var u=o.t/o.life;if(u>=1){list.splice(i,1);continue}var f=1-u,e=1-f*f*f;g.globalAlpha=f;
  if(o.k==='ring'){g.strokeStyle=o.c;g.lineWidth=5*f+.5;g.beginPath();g.ellipse(o.x,o.y,o.r*e,o.r*e*o.f,0,0,6.283);g.stroke()}
  else if(o.k==='ray'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=.92;o.vy=o.vy*.92+240*dt;g.strokeStyle=o.c;g.lineWidth=3*f;g.beginPath();g.moveTo(o.x,o.y);g.lineTo(o.x-o.vx*.05,o.y-o.vy*.05);g.stroke()}
  else if(o.k==='slash'){var a0=-1.5+e*1.1;g.save();g.translate(o.x,o.y);g.scale(o.d,1);g.strokeStyle='#bfefff';g.lineWidth=12*f;g.beginPath();g.arc(8,0,38,a0,a0+1.7);g.stroke();g.strokeStyle='#fff';g.lineWidth=3*f;g.beginPath();g.arc(8,0,42,a0,a0+1.7);g.stroke();g.restore()}
  else if(o.k==='beam'){var w=22*f+4,gr=g.createLinearGradient(o.x,o.y-260,o.x,o.y);gr.addColorStop(0,'rgba(255,226,122,0)');gr.addColorStop(1,'rgba(255,240,180,.8)');g.fillStyle=gr;g.fillRect(o.x-w/2,o.y-260,w,260)}
  else if(o.k==='text'){g.fillStyle='#fff3b0';g.font='900 18px sans-serif';g.textAlign='center';g.fillText(o.s,o.x,o.y-14-e*34)}}
 g.restore()}
/* 天空烟花（仅雪镇），屏幕坐标，画在地图之后面 */
function fireworks(g,key,W,H,t){if(key.indexOf('t_ny')!==0||!GFX.fx.atmo)return;var i,j;
 if(t>nextFw||nextFw-t>9){nextFw=t+rnd(.8,2.4);fw.push({x:rnd(.08,.92),y:rnd(.1,.38),t0:t,c:pick(),n:22+(Math.random()*14|0),r:rnd(.09,.17)});if(fw.length>6)fw.shift()}
 g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
 for(i=0;i<fw.length;i++){var f=fw[i],a=t-f.t0,x=f.x*W,y=f.y*H;if(a<0||a>2.1)continue;
  if(a<.6){var k=a/.6,yy=H*.75+(y-H*.75)*(1-(1-k)*(1-k));g.globalAlpha=.8;g.strokeStyle=f.c;g.lineWidth=2.5;g.beginPath();g.moveTo(x,yy);g.lineTo(x,yy+18);g.stroke();continue}
  var u=(a-.6)/1.5,e=1-Math.pow(1-u,3),R=H*f.r*e,drop=u*u*H*.06;g.globalAlpha=Math.max(0,1-u);g.strokeStyle=f.c;g.fillStyle='#fff';
  for(j=0;j<f.n;j++){var an=j/f.n*6.283,m=j%2?1:.68,px=x+Math.cos(an)*R*m,py=y+Math.sin(an)*R*m+drop;g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(an)*R*m*.82,y+Math.sin(an)*R*m*.82+drop);g.lineTo(px,py);g.stroke();if((j+(t*14|0))%4===0)g.fillRect(px-1.5,py-1.5,3,3)}
  if(u<.2){g.globalAlpha=(.2-u)*2;var gr=g.createRadialGradient(x,y,0,x,y,H*.3);gr.addColorStop(0,f.c);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(x-H*.3,y-H*.3,H*.6,H*.6)}}
 g.restore()}
window.FXMotion={world:world,fireworks:fireworks};
})();
