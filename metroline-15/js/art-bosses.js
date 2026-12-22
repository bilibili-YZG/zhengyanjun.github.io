/* 主线 Boss 重绘：冰、树根、孢子、熔岩。按 b.state / b.atk 给出出招姿态 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function poly(g,c,p){g.beginPath();for(var i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=c;g.fill();shade(g,p)}
function shade(g,p){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,i;for(i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}lit(g,x0,y0,x1,y1)}
/* 左上受光、右下背光；Boss 水平翻转时跟着翻回来 */
function lit(g,x0,y0,x1,y1){var flip=g.getTransform().a<0,r=g.createLinearGradient(flip?x1:x0,y0,flip?x0:x1,y1);r.addColorStop(0,'rgba(255,255,255,.3)');r.addColorStop(.5,'rgba(255,255,255,0)');r.addColorStop(1,'rgba(8,6,30,.38)');g.fillStyle=r;g.fill()}
function oval(g,c,x,y,a,b,line){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill();if(line)lit(g,x-a,y-b,x+a,y+b)}
function eyes(g,x,y,d,r,c){for(var i=-1;i<2;i+=2){GFX.glow(g,x+i*d,y,r*4,c,.5);poly(g,c,[x+i*(d-r),y+r*.4,x+i*(d+r*1.3),y-r,x+i*(d+r*.6),y+r*.8])}}
function mouth(g,x,y,w,open){var i,p=[x-w,y];for(i=1;i<8;i++)p.push(x-w+i*w/4,y+(i%2?open:open*.3));p.push(x+w,y);poly(g,'#1a0f1e',p)}
var D={
ice:function(g,w,H,t,a){var i;for(i=-2;i<3;i++)poly(g,'#bfeaff',[i*w*.2-9,-H*.72,i*w*.27,-H*(1.14-Math.abs(i)*.1),i*w*.2+9,-H*.72]);
 poly(g,'#5f9fd4',[-w*.5,0,-w*.48,-H*.58,-w*.24,-H*.84,w*.24,-H*.84,w*.48,-H*.58,w*.5,0]);poly(g,'#8cc8ee',[-w*.34,-H*.1,-w*.3,-H*.56,0,-H*.76,w*.3,-H*.56,w*.34,-H*.1]);
 for(i=-1;i<2;i+=2)poly(g,'#3f79b4',[i*w*.42,-H*.5,i*w*(a?.78:.62),-H*(a?.66:.24),i*w*.45,-H*.14]);eyes(g,0,-H*.55,w*.15,6,'#e8fbff');mouth(g,0,-H*.34,w*.2,a?H*.17:H*.07)},
root:function(g,w,H,t,a){var i;g.lineCap='round';for(i=-3;i<4;i++){if(!i)continue;g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=11;g.beginPath();g.moveTo(i*w*.08,-H*.4);var ex=i*w*.2+Math.sin(t*(a?9:2)+i)*7,ey=a?-H*(.2+Math.abs(i)*.25):0;g.quadraticCurveTo(i*w*.22,-H*.35,ex,ey);g.stroke();g.strokeStyle='#6a4a32';g.lineWidth=7;g.stroke()}
 poly(g,'#7a5638',[-w*.32,-H*.08,-w*.38,-H*.72,-w*.16,-H*.64,-w*.1,-H*.98,w*.06,-H*.74,w*.28,-H*.92,w*.36,-H*.6,w*.3,-H*.08]);
 for(i=0;i<6;i++)oval(g,i%2?'#4f9a48':'#6dbb55',Math.sin(i*2.1)*w*.3,-H*(.86+(i%3)*.07),w*.11,H*.07,1);eyes(g,0,-H*.52,w*.13,6,'#c8ff6a');mouth(g,0,-H*.32,w*.17,a?H*.16:H*.06)},
spore:function(g,w,H,t,a){var i,p=a?1.08:1+Math.sin(t*3)*.03;g.scale(p,p);poly(g,'#d8c8e8',[-w*.22,0,-w*.18,-H*.55,w*.18,-H*.55,w*.22,0]);
 g.beginPath();g.moveTo(-w*.52,-H*.5);g.bezierCurveTo(-w*.55,-H*1.2,w*.55,-H*1.2,w*.52,-H*.5);g.quadraticCurveTo(0,-H*.34,-w*.52,-H*.5);g.fillStyle='#9a4fb4';g.fill();g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2.5;g.stroke();
 for(i=0;i<6;i++)oval(g,'#f2b8ff',Math.sin(i*2.4)*w*.32,-H*(.66+(i%3)*.09),w*.06,H*.04);eyes(g,0,-H*.3,w*.09,5,'#ff7ae0');mouth(g,0,-H*.17,w*.11,a?H*.12:H*.05);
 for(i=0;i<8;i++){var q=(t*.4+i/8)%1;oval(g,'rgba(240,170,255,'+(1-q)*.7+')',Math.sin(i*4+t)*w*.6,-H*(.6+q*.7),3,3)}},
lava:function(g,w,H,t,a){var i,h=.6+.4*Math.sin(t*(a?14:4));
 poly(g,'#3c2430',[-w*.5,0,-w*.52,-H*.45,-w*.34,-H*.82,-w*.1,-H*.72,w*.08,-H*.94,w*.36,-H*.78,w*.52,-H*.44,w*.5,0]);
 GFX.glow(g,0,-H*.4,w*.75,'#ff7a20',.3+h*.3);g.strokeStyle='#ff9a30';g.lineWidth=2+h*2;g.beginPath();[[-.4,-.15,-.2,-.38,-.34,-.62],[.42,-.18,.2,-.3,.3,-.64],[-.1,0,.02,-.16,-.06,-.28]].forEach(function(c){g.moveTo(c[0]*w,c[1]*H);g.lineTo(c[2]*w,c[3]*H);g.lineTo(c[4]*w,c[5]*H)});g.stroke();
 for(i=-1;i<2;i+=2)poly(g,'#56303a',[i*w*.44,-H*.52,i*w*(a?.74:.64),-H*(a?.78:.2),i*w*(a?.56:.5),-H*.08,i*w*.38,-H*.3]);eyes(g,0,-H*.54,w*.15,7,'#ffd23f');mouth(g,0,-H*.36,w*.22,a?H*.2:H*.09)}};
var boss=GFX.boss;GFX.boss=function(g,b,t){var f=D[b.type];if(!f)return boss.apply(GFX,arguments);var a=b.state==='atk'||b.state==='wind';
 g.save();g.translate(b.x+b.w/2,b.y+b.h);g.scale(b.face||1,1);f(g,b.w,b.h,t,a);if(b.flash>0){g.globalCompositeOperation='lighter';oval(g,'rgba(255,255,255,.45)',0,-b.h*.5,b.w*.45,b.h*.45)}g.restore()};
})();
