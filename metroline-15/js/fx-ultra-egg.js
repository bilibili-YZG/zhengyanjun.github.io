/* v1.3.11 极致画质 · 蛋房专属光影：以红树为光源。只负责画。 */
(function(){
var U=window.ULTRA;if(!U)return;
var room=null,P=null,M=null;
function egg(){var lv=(window.L15&&L15.curLv)||{};return !!room&&room.biome==='redforest'&&/一棵树/.test(lv.intro||'')}
var SP={};function spr(c){if(SP[c])return SP[c];var e=document.createElement('canvas');e.width=e.height=128;var x=e.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba('+c+',1)');g.addColorStop(.45,'rgba('+c+',.35)');g.addColorStop(1,'rgba('+c+',0)');x.fillStyle=g;x.fillRect(0,0,128,128);return SP[c]=e}
function put(g,c,x,y,rx,ry,a){g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(spr(c),x-rx,y-ry,rx*2,ry*2)}
var b=U.begin;U.begin=function(r,p){var v=b.apply(this,arguments);if(r!==room){window.EGGTREE=null}room=r;P=p;M=null;return v};
var tr=U.terrain;U.terrain=function(g){var v=tr.apply(this,arguments);if(U.on)M=g.getTransform();return v};
var fr=U.front;U.front=function(g){var v=fr.apply(this,arguments),T=window.EGGTREE;if(!U.on||!M||!T||!egg()||(window.GFX&&GFX.fx.light===false))return v;
 var t=performance.now()/1000,cx=T.x+T.w/2,cy=T.y+T.h*.3,base=T.y+T.h,w=T.w,h=T.h,i,br=1+.07*Math.sin(t*1.2);
 g.save();g.setTransform(M);g.globalCompositeOperation='lighter';
 /* 树冠柔光与地面光池 */
 put(g,'255,80,70',cx,cy,w*1.1*br,h*.45*br,.13);put(g,'255,190,120',cx-w*.18,cy-h*.1,w*.5,h*.2,.14);put(g,'255,120,80',cx,base,w*1.3*br,46,.34);
 /* 穿过树冠的斜光束 */
 for(i=0;i<5;i++){var sx=cx-w*.4+i*w*.2,sway=Math.sin(t*.45+i*1.7)*14,gr=g.createLinearGradient(0,cy,0,base);gr.addColorStop(0,'rgba(255,180,130,1)');gr.addColorStop(1,'rgba(255,120,80,0)');g.fillStyle=gr;g.globalAlpha=.12+.04*Math.sin(t*.9+i);
  g.beginPath();g.moveTo(sx-6,cy);g.lineTo(sx+10,cy);g.lineTo(sx+(i-2)*30+42+sway,base);g.lineTo(sx+(i-2)*30-6+sway,base);g.fill()}
 /* 环绕树冠的光点与缓缓落下的发光红叶 */
 for(i=0;i<[14,24,36][U.tier];i++){var a=i*2.4+t*(.12+(i%4)*.03),rr=w*(.3+(i%7)*.08);put(g,'255,200,140',cx+Math.cos(a)*rr,cy+Math.sin(a*1.3)*h*.24,5,5,.45+.4*Math.sin(t*2+i))}
 for(i=0;i<12;i++){var u=(t*.11+i*.083)%1,lx=cx+Math.sin(i*5.1)*w*.6+Math.sin(u*8+i)*24,ly=cy+u*(base-cy);put(g,'255,90,70',lx,ly,9,6,Math.sin(u*Math.PI)*.7)}
 /* 角色靠近时被树光染暖 */
 if(P){var px=P.x+P.w/2,py=P.y+P.h/2,near=1-Math.abs(px-cx)/(w*1.6);if(near>0)put(g,'255,140,100',px+(cx>px?5:-5),py,30,36,near*.32)}
 g.restore();return v};
})();
