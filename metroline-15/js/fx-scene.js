/* 画面增强：天空（星星 / 月亮 / 极光）、接地阴影、地面光池、雪面闪光、整体调色。
   开关沿用设置里的画面特效：atmo（天空氛围）、glow（光影）。 */
(function(){
var T=32;
function h(n){var s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)}
function nightness(key){var b=L15.BIOMES[key];if(!b)return 0;var c=b.sky[0],l=(parseInt(c.substr(1,2),16)*.3+parseInt(c.substr(3,2),16)*.59+parseInt(c.substr(5,2),16)*.11);return l<40?1:0}
/* 屏幕坐标；画在背景之后、地图之前 */
var INDOOR={lab:1,lava:1,underground:1,icecave:1,station:1,metro:1,chaos:1};
function sky(g,key,W,H,t,camX){if(!nightness(key)||INDOOR[key]||String(key).indexOf('t_sr')===0)return;var i,x,y;g.save();
 for(i=0;i<70;i++){x=((h(i)*W*1.3-camX*.03)%W+W)%W;y=h(i+99)*H*.5;g.globalAlpha=.25+.55*Math.abs(Math.sin(t*(.6+h(i+7))+i));g.fillStyle='#eaf4ff';g.fillRect(x,y,i%9?1.5:2.5,i%9?1.5:2.5)}
 var mx=W*.8-camX*.01%40,my=H*.17,mr=Math.max(16,H*.045);g.globalCompositeOperation='lighter';
 var halo=g.createRadialGradient(mx,my,mr*.5,mx,my,mr*5);halo.addColorStop(0,'rgba(190,215,255,.35)');halo.addColorStop(1,'rgba(190,215,255,0)');g.globalAlpha=1;g.fillStyle=halo;g.fillRect(mx-mr*5,my-mr*5,mr*10,mr*10);
 g.fillStyle='rgba(245,249,255,.92)';g.beginPath();g.arc(mx,my,mr,0,6.283);g.fill();
 var cols=['90,255,190','110,170,255','200,130,255'];
 for(var k=0;k<3;k++){var base=H*(.14+k*.07),gr=g.createLinearGradient(0,base-H*.12,0,base+H*.14);gr.addColorStop(0,'rgba('+cols[k]+',0)');gr.addColorStop(.5,'rgba('+cols[k]+',.11)');gr.addColorStop(1,'rgba('+cols[k]+',0)');g.fillStyle=gr;g.beginPath();
  for(x=0;x<=W+40;x+=40){y=base-H*.08+Math.sin(x*.006+t*.22+k*2+camX*.0006)*H*.05;x?g.lineTo(x,y):g.moveTo(x,y)}
  for(x=W+40;x>=0;x-=40){y=base+H*.09+Math.sin(x*.009-t*.18+k)*H*.045;g.lineTo(x,y)}g.fill()}
 g.restore()}
function solid(R,cx,cy){var row=R.cells[cy],v=row&&row[cx];return v===1||v===2||v===4||v===5}
/* 脚下阴影：向下找最近的地面，离得越高越淡 */
function shadow(g,R,o){var x=o.x+o.w/2,feet=o.y+o.h,cx=Math.floor(x/T),cy=Math.floor((feet-1)/T),i,top=1e9;
 for(i=0;i<9;i++)if(solid(R,cx,cy+i)&&(cy+i)*T>=feet-6){top=(cy+i)*T;break}
 (R.platforms||[]).concat(R.gates||[]).forEach(function(m){if(!m.gone&&x>=m.x&&x<=m.x+m.w&&m.y>=feet-6&&m.y<top)top=m.y});
 var d=Math.max(0,top-feet);if(d>256)return;var a=.34*(1-d/300),w=o.w*.7*(1-d/420);
 g.fillStyle='rgba(6,12,30,'+a+')';g.beginPath();g.ellipse(x,top+2,w,3.5,0,0,6.283);g.fill()}
/* 世界坐标；画在地图之后、角色之前 */
function ground(g,R,P,t,vis){
 R.npcs.forEach(function(n){if(vis(n)&&!(n.p&&n.p.hidden))shadow(g,R,n)});
 R.enemies.forEach(function(e){if(!e.dead&&vis(e))shadow(g,R,e)});
 R.scooters.forEach(function(s){if(!s.used&&vis(s))shadow(g,R,s)});
 if(R.boss&&!R.boss.dead)shadow(g,R,R.boss);
 if(P&&!(P.dead>0))shadow(g,R,P)}
/* 灯光落在地面上的光池 + 雪面 / 冰面闪光 */
function pools(g,R,t,x0,x1,y0,y1,lights){if(!GFX.fx.on)return;g.save();g.globalCompositeOperation='lighter';
 R.decor.forEach(function(d){var l=lights[d.kind];if(!l)return;var x=d.x+d.w/2;if(x<x0-90||x>x1+90)return;var cx=Math.floor(x/T),cy=Math.floor((d.y+d.h-1)/T),i;
  for(i=0;i<22;i++)if(solid(R,cx,cy+i)){var top=(cy+i)*T;g.save();g.translate(x,top+3);g.scale(1,.22);var r=70,gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,l[0]);gr.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.3;g.fillStyle=gr;g.beginPath();g.arc(0,0,r,0,6.283);g.fill();g.restore();break}});
 var cx0=Math.max(0,Math.floor(x0/T)),cx1=Math.min(R.cw-1,Math.ceil(x1/T)),ry0=Math.max(1,Math.floor(y0/T)),ry1=Math.min(R.ch-1,Math.ceil(y1/T)),x,y;
 g.fillStyle='#fff';for(y=ry0;y<=ry1;y++)for(x=cx0;x<=cx1;x++){if(!solid(R,x,y)||solid(R,x,y-1))continue;var n=x*31+y*17,s=Math.sin(t*2.2+h(n)*40);if(s<.86)continue;var px=x*T+h(n+1)*T,py=y*T+2+h(n+2)*5,r=(s-.86)*22;g.globalAlpha=Math.min(1,(s-.86)*7);g.fillRect(px-r,py-.5,r*2,1);g.fillRect(px-.5,py-r,1,r*2)}
 g.restore()}
/* 整体调色：上冷下暖，让主体更突出 */
var cache=null,ck='';
function grade(g,key,W,H){var k=key+W+'x'+H;if(k!==ck){ck=k;var b=GFX.B(key);cache=g.createLinearGradient(0,0,0,H);var night=nightness(key);cache.addColorStop(0,night?'rgba(40,60,150,.20)':'rgba(60,110,190,.10)');cache.addColorStop(.6,'rgba(0,0,0,0)');cache.addColorStop(1,night?'rgba(255,160,90,.16)':'rgba(255,190,120,.10)')}
 g.save();g.globalCompositeOperation='soft-light';g.fillStyle=cache;g.fillRect(0,0,W,H);g.fillRect(0,0,W,H);g.restore()}
window.FXScene={sky:sky,ground:ground,pools:pools,grade:grade};
})();
