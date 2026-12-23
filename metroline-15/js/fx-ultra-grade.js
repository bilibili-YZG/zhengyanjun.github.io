/* v1.3.7 极致画质 · 场景调色、暗角、收集物与出口光效。只负责画。 */
(function(){
var U=window.ULTRA;if(!U)return;
var W=0,H=0,key='snow',cache={};
/* 场景: [顶部色, 底部色, 暗角色] */
var G={snow:['#7fb4ff','#e8d8ff','8,20,52'],t_ny1:['#5a6cff','#ffb070','8,10,40'],t_ny2:['#7a5cff','#ffd070','16,8,36'],forest:['#fff0a0','#1f8f6a','4,26,18'],redforest:['#ff9a60','#8a1038','36,4,12'],
 underground:['#4a50d0','#20d8b0','6,4,28'],icecave:['#60d8ff','#3050c0','2,16,44'],lava:['#701830','#ff7a20','30,2,4'],dawn:['#8090ff','#ffb070','30,10,30'],t_ruin:['#c06080','#ff9040','32,8,8'],
 night:['#3048c0','#e050b0','4,4,26'],station:['#90e0ff','#405878','4,10,22'],metro:['#4870d0','#ffc880','4,8,26'],t_m1:['#8068c0','#ff9050','28,8,22'],t_m2:['#2848a0','#60c090','2,8,24'],
 t_m3:['#302848','#ff8830','8,2,6'],t_m4:['#7088e0','#ffa8b8','16,12,36'],lab:['#40e8d0','#185878','0,18,24'],chaos:['#b040ff','#ff4090','20,0,34'],
 t_sr1:['#50b8ff','#204880','2,12,30'],t_sr2:['#1838a0','#80b0ff','0,2,18'],t_sr3:['#8890b0','#60d8b0','6,8,18'],t_sr4:['#8030c0','#ff3870','26,0,16']};
function layers(){var id=key+W+'x'+H;if(cache.id===id)return cache;var c=G[key],a=document.createElement('canvas'),v=document.createElement('canvas'),x,gr;
 a.width=4;a.height=64;x=a.getContext('2d');gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);x.fillStyle=gr;x.fillRect(0,0,4,64);
 v.width=160;v.height=90;x=v.getContext('2d');x.scale(1,90/160);gr=x.createRadialGradient(80,80,42,80,80,112);gr.addColorStop(0,'rgba('+c[2]+',0)');gr.addColorStop(1,'rgba('+c[2]+',.62)');x.fillStyle=gr;x.fillRect(0,0,160,160);
 return cache={id:id,a:a,v:v}}
var dot=document.createElement('canvas');dot.width=dot.height=64;(function(){var x=dot.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,236,180,1)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(0,0,64,64)})();
function halo(g,x,y,r,a){g.globalAlpha=a;g.drawImage(dot,x-r,y-r,r*2,r*2)}
var b=U.begin;U.begin=function(r,p,w,h){var v=b.apply(this,arguments);W=w;H=h;key=r?r.biome:'snow';if(!G[key])key=((window.L15&&L15.BIOMES&&L15.BIOMES[key])||{}).base||'snow';if(!G[key])key='snow';return v};
var tr=U.terrain;U.terrain=function(g,r){var v=tr.apply(this,arguments);if(!U.on||!r||(window.GFX&&GFX.fx.light===false))return v;var t=performance.now()/1000;g.save();g.globalCompositeOperation='lighter';
 (r.gems||[]).forEach(function(d,i){if(d.gone)return;var x=d.x+(d.w||0)/2,y=d.y+(d.h||0)/2;halo(g,x,y,30+4*Math.sin(t*3+i),.34);for(var k=0;k<3;k++){var a=t*1.6+i+k*2.09,s=1.5+Math.sin(t*5+k)*.8;g.globalAlpha=.85;g.fillStyle='#fff3c4';g.fillRect(x+Math.cos(a)*16-s/2,y+Math.sin(a)*9-s/2,s,s)}});
 var e=r.exit;if(e&&!e.locked){var ex=e.x+(e.w||32)/2,ey=e.y+(e.h||32);halo(g,ex,ey-24,70,.28+.07*Math.sin(t*2));for(var k=0;k<10;k++){var u=(t*.45+k*.1)%1;g.globalAlpha=(1-u)*.8;g.fillStyle='#ffe9a8';g.fillRect(ex+Math.sin(k*2.4+t)*18,ey-u*76,2,6)}}
 g.restore();return v};
var fr=U.front;U.front=function(g){var v=fr.apply(this,arguments);if(!U.on||!W||(window.GFX&&GFX.fx.atmo===false))return v;var L=layers();g.save();
 g.globalCompositeOperation='soft-light';g.globalAlpha=key==='redforest'&&/一棵树/.test(((window.L15&&L15.curLv)||{}).intro||'')?.15:.5;g.drawImage(L.a,0,0,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=.8;g.drawImage(L.v,0,0,W,H);g.restore();return v};
})();
