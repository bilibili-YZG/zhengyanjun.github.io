/* v1.3.3 极致画质 · 角色与场景互动：脚步、起跳、落地扬尘与环境光。只读取角色状态。 */
(function(){
var U=window.ULTRA;if(!U)return;
var P=null,key='snow',list=[],last=0,dt=0,air=false,fall=0,step=0,room=null;
/* 场景: [颜色, 类型 0扬尘 1火星(发光) 2碎叶] */
var S={snow:['235,246,255',0],t_ny1:['235,240,255',0],t_ny2:['255,222,140',1],forest:['160,215,95',2],redforest:['220,75,60',2],underground:['120,255,210',1],icecave:['200,240,255',1],lava:['255,140,50',1],
 dawn:['230,200,170',0],t_ruin:['200,140,110',0],night:['160,200,255',1],station:['190,200,215',0],metro:['255,200,120',1],t_m1:['255,180,110',1],t_m2:['200,255,130',1],t_m3:['255,160,80',1],t_m4:['255,190,210',0],
 lab:['120,255,230',1],chaos:['200,120,255',1],t_sr1:['140,220,255',1],t_sr2:['150,190,255',1],t_sr3:['205,205,220',0],t_sr4:['255,100,160',1]};
function emit(x,y,n,spread,up,life){for(var i=0;i<n&&list.length<160;i++)list.push({x:x+(Math.random()-.5)*12,y:y,vx:(Math.random()-.5)*spread,vy:-Math.random()*up,a:0,l:life*(.6+Math.random()*.6),r:1.5+Math.random()*2.5,s:Math.random()*6})}
var HA={};function halo(c){if(HA[c])return HA[c];var e=document.createElement('canvas');e.width=e.height=108;var x=e.getContext('2d'),gr=x.createRadialGradient(54,54,4,54,54,54);gr.addColorStop(0,'rgb('+c+')');gr.addColorStop(1,'rgba('+c+',0)');x.fillStyle=gr;x.fillRect(0,0,108,108);return HA[c]=e}
var b=U.begin;U.begin=function(r,p,w,h,cam,s,paused){var v=b.apply(this,arguments);var now=performance.now()/1000;dt=paused?0:Math.min(.05,now-(last||now));last=now;
 if(r!==room){room=r;list.length=0;air=false;fall=0}P=r?p:null;key=r?r.biome:'snow';if(!S[key])key=((window.L15&&L15.BIOMES&&L15.BIOMES[key])||{}).base||'snow';if(!S[key])key='snow';return v};
var tr=U.terrain;U.terrain=function(g){var v=tr.apply(this,arguments);if(!U.on||!P||(window.GFX&&GFX.fx.weather===false))return v;
 var c=S[key]||S.snow,x=P.x+P.w/2,y=P.y+P.h,ground=Math.abs(P.vy||0)<1,n=U.tier+1;
 if(dt){if(ground){if(air&&fall>150)emit(x,y,n*(fall>420?9:5),fall*.4,60,.6);else if(Math.abs(P.vx||0)>40){step+=dt;if(step>.11){step=0;emit(x-Math.sign(P.vx)*6,y,n,34,34,.45)}}fall=0}
  else{if(!air&&P.vy<-60)emit(x,y,n*4,90,30,.4);fall=Math.max(fall,P.vy)}air=!ground}
 g.save();
 /* 环境光：把角色与背景分开 */
 g.globalCompositeOperation='lighter';g.globalAlpha=.13;g.drawImage(halo(c[0]),x-54,y-P.h/2-54,108,108);g.globalAlpha=1;
 if(c[1]!==1)g.globalCompositeOperation='source-over';g.fillStyle='rgb('+c[0]+')';
 for(var i=list.length-1;i>=0;i--){var q=list[i];q.a+=dt;if(q.a>q.l){list.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=(c[1]===1?60:130)*dt;q.vx*=1-2*dt;var u=q.a/q.l;g.globalAlpha=(1-u)*.85;
  if(c[1]===2){g.beginPath();g.ellipse(q.x,q.y,q.r*1.4,q.r*.6,q.s+q.a*7,0,7);g.fill()}else if(c[1]===1){g.fillRect(q.x-1,q.y-1,2.5,2.5)}else{g.beginPath();g.arc(q.x,q.y,q.r*(1+u*1.6),0,7);g.globalAlpha*=.6;g.fill()}}
 g.restore();return v};
})();
