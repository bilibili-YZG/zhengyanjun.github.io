/* v1.2.24 机关道具重绘：无描边，左上受光；状态字段与原画一致。DLC 场景沿用各自画法 */
(function(){
var G=GFX;
function lin(g,x0,y0,x1,y1,c){var r=g.createLinearGradient(x0,y0,x1,y1);for(var i=0;i<c.length;i++)r.addColorStop(i/(c.length-1),c[i]);return r}
function box(g,c,x,y,w,h,r){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r||0);g.fill()}
function fill(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill()}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,6.283);g.fill()}
var D={
crumble:function(g,o,t,x,y,w,h){if(o.gone)return;var H=Math.min(h,19),i;g.translate(o.shake?Math.sin(t*70)*1.8:0,0);
 box(g,lin(g,0,y,0,y+H,['#c9a87a','#8a6844','#553c2a']),x,y,w,H,4);box(g,'rgba(255,240,205,.55)',x+3,y+1,w-6,2,1);
 for(i=1;i<w/32;i++){fill(g,'rgba(40,24,16,.55)',[x+i*32-7,y+2,x+i*32-3,y+H*.45,x+i*32+5,y+H-1,x+i*32-6,y+H*.55])}
 if(o.shake)for(i=0;i<4;i++)box(g,'#e8dcc0',x+((i*29+t*40)%w),y+H+((i*7+t*60)%10),3,3)},
"switch":function(g,o,t,x,y,w,h){var cx=x+w/2,k=o.on?10:-10,c=o.on?'#9dffa6':'#ffd979';
 box(g,lin(g,x,y+h-11,x+w,y+h,['#7b899c','#3a4452','#232a35']),x+4,y+h-11,w-8,11,4);
 fill(g,lin(g,cx-4,0,cx+4,0,['#f1f5fa','#8b98a8']),[cx-3,y+h-9,cx+3,y+h-9,cx+k+2,y+8,cx+k-2,y+8]);
 G.glow(g,cx+k,y+8,26,c,.55);dot(g,c,cx+k,y+8,6);dot(g,'rgba(255,255,255,.85)',cx+k-2,y+6,2)},
gate:function(g,o,t,x,y,w,h){var gh=h*(1-(o.openT||0)),gy,m=lin(g,x-4,0,x+w+4,0,['#6d86a3','#2c4258','#16283c']);box(g,m,x-4,y-6,w+8,10,3);box(g,m,x-4,y+h-4,w+8,8,3);
 if(gh>3){box(g,lin(g,x+w/2-7,0,x+w/2+7,0,['#4d7294','#244058','#12263a']),x+w/2-7,y,14,gh,3);G.glow(g,x+w/2,y+gh/2,h*.35,'#8cdcf3',.28+Math.sin(t*4)*.06);
  for(gy=y+8;gy<y+gh;gy+=16)box(g,'#9feaff',x+w/2-5,gy,10,3,1.5)}},
conveyor:function(g,o,t,x,y,w,h,b){var H=Math.min(h,19),d=o.p&&o.p.dir<0?-1:1,run=o.run!==false,i,a;
 box(g,lin(g,0,y,0,y+H,['#8494a6','#46505c','#242b34']),x,y,w,H,6);box(g,run?'#2f3a47':'#3b434e',x+4,y+3,w-8,7,3);
 g.save();g.beginPath();g.rect(x+5,y+3,w-10,7);g.clip();for(i=-1;i<w/16+1;i++){a=x+((i*16+(run?t*d*50:0))%(w+16)+w+16)%(w+16)-8;fill(g,run?b.accent:'#8a96a2',d>0?[a,y+3,a+8,y+6.5,a,y+10]:[a+8,y+3,a,y+6.5,a+8,y+10])}g.restore();
 for(a=x+8;a<x+w-4;a+=20){dot(g,'#aab8c8',a,y+H-4,2.4);dot(g,'#353d48',a+.5,y+H-3.5,1)}},
dashgem:function(g,o,t,x,y,w,h){if(o.gone)g.globalAlpha=.16;g.translate(x+w/2,y+h/2+Math.sin(t*3+x)*3);g.rotate(Math.sin(t*2)*.2);if(!o.gone)G.glow(g,0,0,34,'#7dffe8',.6);
 fill(g,'#2fcfc0',[0,-13,10,0,0,13,-10,0]);fill(g,'#7dffe8',[0,-13,0,13,-10,0]);fill(g,'#e4fffb',[0,-13,0,0,-10,0]);fill(g,'#159c98',[10,0,0,13,0,0]);dot(g,'#fff',-3,-5,1.6)},
vine:function(g,o,t,x,y,w,h){var cx=x+w/2,sw=Math.sin(t*1.8+x*.05)*8,i,n=h/22;g.lineCap='round';
 [['#2f6b3c',7,0],['#57a75b',4,-1],['#a6ecaa',1.4,-2]].forEach(function(s){g.strokeStyle=s[0];g.lineWidth=s[1];g.beginPath();g.moveTo(cx+s[2],y);g.bezierCurveTo(cx+sw+s[2],y+h*.3,cx-sw+s[2],y+h*.65,cx+sw*.5+s[2],y+h);g.stroke()});
 for(i=1;i<n;i++){var d=i%2?1:-1;g.save();g.translate(cx+Math.sin(t*1.8+x*.05+i*.4)*6*(i/n),y+i*22);g.rotate(d*.6);g.fillStyle=lin(g,0,-4,0,4,['#b4f0a0','#4f9a52']);g.beginPath();g.ellipse(d*8,0,8,3.6,0,0,6.283);g.fill();g.restore()}},
saw:function(g,o,t,x,y,w,h){var R=Math.min(w,h)/2,i,a,r;g.translate(x+w/2,y+h/2);G.glow(g,0,0,R*1.7,'#ff6b6b',.3);
 g.save();g.rotate(t*9);g.beginPath();for(i=0;i<20;i++){a=i/20*6.283;r=i%2?R*.76:R;g.lineTo(Math.cos(a+(i%2?.12:0))*r,Math.sin(a+(i%2?.12:0))*r)}g.closePath();g.fillStyle='#aeb9c4';g.fill();g.restore();
 /* 固定不转的金属高光 */
 var q=g.createRadialGradient(-R*.35,-R*.4,0,0,0,R);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.55,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(20,24,40,.3)');dot(g,q,0,0,R*.76);dot(g,'#c8323f',0,0,R*.34);dot(g,'#4a5260',0,0,R*.18);
 g.rotate(t*9);for(i=0;i<3;i++){g.rotate(2.094);dot(g,'#4a5260',R*.54,0,R*.07)}},
wind:function(g,o,t,x,y,w,h){var d=o.p&&o.p.dir<0?-1:1,i;g.globalAlpha=.08;box(g,'#dff5ff',x,y,w,h);g.globalAlpha=1;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 for(i=0;i<10;i++){var wy=y+((i*53+13)%Math.max(8,h-4))+2,l=30+(i%3)*18,a=x+((t*170*d+i*71)%(w+l)+w+l)%(w+l)-l;box(g,lin(g,d>0?a:a+l,0,d>0?a+l:a,0,['rgba(234,250,255,0)','rgba(234,250,255,.8)']),a,wy,l,2.2,1)}
 g.globalAlpha=.55;g.strokeStyle='#fff';g.lineWidth=3;g.lineCap='round';g.lineJoin='round';for(i=0;i<w/96;i++){var cx=x+48+i*96,cy=y+h/2;g.beginPath();g.moveTo(cx-5*d,cy-8);g.lineTo(cx+5*d,cy);g.lineTo(cx-5*d,cy+8);g.stroke()}g.restore()},
laser:function(g,o,t,x,y,w,h){var cx=x+w/2;
 if(o.active){var f=.75+Math.sin(t*60)*.25;G.glow(g,cx,y+h/2,h*.45,'#ff4a6a',.6);g.globalAlpha=f;box(g,'#ff3a5e',cx-4,y+8,8,h-16,4);box(g,'#fff',cx-1.5,y+8,3,h-16,1.5);g.globalAlpha=1}
 else{g.globalAlpha=o.warn?.4+Math.sin(t*40)*.4:.2;box(g,'#ff8aa0',cx-1,y+8,2,h-16);g.globalAlpha=1}
 [y,y+h-10].forEach(function(v){box(g,lin(g,cx-9,v,cx+9,v+10,['#8b94a8','#3a3f50','#20242f']),cx-9,v,18,10,3)});var c=o.active?'#ff4a6a':'#7a3a4a';dot(g,c,cx,y+7,3);dot(g,c,cx,y+h-7,3)},
rubble:function(g,o,t,x,y,w,h){fill(g,lin(g,x,y,x+w,y+h,['#b5aaa0','#726a64','#3f3935']),[x,y+h,x+3,y+h*.4,x+w*.3,y+2,x+w*.58,y+h*.25,x+w*.85,y+6,x+w,y+h]);
 fill(g,'rgba(255,245,230,.35)',[x+3,y+h*.4,x+w*.3,y+2,x+w*.42,y+h*.45]);fill(g,'rgba(20,14,12,.35)',[x+w*.58,y+h*.25,x+w*.85,y+6,x+w,y+h,x+w*.55,y+h]);
 if(o.hp<(o.max||2))fill(g,'#2a201c',[x+w*.5,y+h*.2,x+w*.56,y+h*.55,x+w*.44,y+h*.7,x+w*.52,y+h*.95,x+w*.5,y+h*.68,x+w*.62,y+h*.52])},
lava:function(g,o,t,x,y,w,h,b,lvlH){var bot=Math.max(lvlH||0,y+h),i,xx;g.beginPath();g.moveTo(x,bot);for(xx=x;xx<x+w;xx+=8)g.lineTo(xx,y+Math.sin(t*3+xx*.06)*3+3);g.lineTo(x+w,y+Math.sin(t*3+(x+w)*.06)*3+3);g.lineTo(x+w,bot);g.closePath();
 g.fillStyle=lin(g,0,y,0,bot,['#ffd060','#ff6a2a','#c0301e','#4a101a']);g.fill();g.globalAlpha=.75;for(i=0;i<w/40;i++)box(g,'#fff0b8',x+((i*37+t*14)%w),y+5+Math.sin(t*4+i)*2,10,2,1);
 for(i=0;i<w/64;i++){var k=(t*.7+i*.37)%1;g.globalAlpha=1-k;dot(g,'#ffc860',x+((i*71+23)%w),y+4-k*14,3*(1-k)+1)}g.globalAlpha=1;G.glow(g,x+w/2,y,w*.6,'#ff8a4a',.35)},
exit:function(g,o,t,x,y,w,h,b){var lk=o.locked,c=lk?'#ff6d62':b.accent,cx=x+w/2;G.glow(g,cx,y+h/2,Math.max(w,h)*.9,c,.35+Math.sin(t*4)*.08);
 box(g,lin(g,x,y,x+w,y+h,['#dfe8f4','#7d8ba3','#3d475c']),x-2,y-3,w+4,h+3,[10,10,2,2]);box(g,'#0b1524',x+3,y+3,w-6,h-3,[7,7,0,0]);
 g.save();g.globalAlpha=.75;box(g,lin(g,0,y,0,y+h,['rgba(0,0,0,0)',c]),x+3,y+3,w-6,h-3,[7,7,0,0]);g.restore();
 g.fillStyle='#fff';g.font='bold 12px sans-serif';g.textAlign='center';g.fillText(lk?'未解锁':EXIT,cx,y-8)}};
var EXIT='出口 →',thing=G.thing;G.thing=function(g,o,t,biome,lvlH){var f=D[o.kind];if(!f||/^t_(ny|sr)/.test(String(biome)))return thing.apply(G,arguments);g.save();f(g,o,t,o.x,o.y,o.w,o.h,G.B(biome),lvlH);g.restore()};
})();
