/* 寒风、灯火摇曳、零点钟魔新外观 */
(function(){
var TAU=Math.PI*2,now=function(){return performance.now()/1000};
function h(n){var s=Math.sin(n*91.7)*43758.5453;return s-Math.floor(s)}
function gust(t){return Math.pow(Math.max(0,Math.sin(t*.7)+.25*Math.sin(t*2.3)),3)/1.95}
function cold(k){return k==='snow'||String(k).indexOf('t_ny')===0}
/* 寒风：三层雪、风线、贴地吹雪、边缘结霜 */
function wind(g,W,H){var t=now(),a=gust(t),i,l,x,y;g.save();g.lineCap='round';
 var drift=t+.6*(t-Math.cos(t*.7)/.7);
 for(l=1;l<=3;l++){g.strokeStyle='rgba(232,244,255,'+(.08+l*.08)+')';g.lineWidth=l*.9;g.beginPath();
  for(i=0;i<16;i++){var n=i+l*101;x=W+40-((h(n)*(W+80)+drift*l*95)%(W+80));y=(h(n+7)*H+t*l*30+Math.sin(t*2+n)*9)%H;
   g.moveTo(x,y);g.lineTo(x+1+a*l*9,y-a*l*1.6)}g.stroke()}
 if(a>.05){g.lineWidth=1.4;for(i=0;i<9;i++){x=W+200-((h(i)*W*2+drift*520)%(W+400));y=h(i+3)*H;
  var gr=g.createLinearGradient(x,0,x+170,0);gr.addColorStop(0,'rgba(220,240,255,'+a*.35+')');gr.addColorStop(1,'rgba(220,240,255,0)');
  g.strokeStyle=gr;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+80,y-14,x+170,y+3);g.stroke()}}
 var f=g.createLinearGradient(0,H*.78,0,H);f.addColorStop(0,'rgba(200,225,255,0)');f.addColorStop(1,'rgba(200,225,255,'+(.08+a*.16)+')');g.fillStyle=f;g.fillRect(0,H*.78,W,H*.22);
 var v=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.45,W/2,H/2,Math.max(W,H)*.72);v.addColorStop(0,'rgba(180,220,255,0)');v.addColorStop(1,'rgba(195,230,255,'+(.22+a*.2)+')');g.fillStyle=v;g.fillRect(0,0,W,H);
 g.restore()}
var grade=FXScene.grade;FXScene.grade=function(g,key,W,H){grade(g,key,W,H);if(cold(key)&&GFX.fx.weather!==false&&GFX.fx.wind!==false)wind(g,W,H)};
/* 灯火随风摇曳 */
var glow=GFX.glow;GFX.glow=function(g,x,y,r,c,a){var t=now(),f=1+.07*Math.sin(t*9+x)+.05*Math.sin(t*23+y)-gust(t)*.12;return glow.call(GFX,g,x,y,r*f,c,a*f)};
/* 零点钟魔 */
function disc(g,r,c){g.fillStyle=c;g.beginPath();g.arc(0,0,r,0,TAU);g.fill()}
function hand(g,ang,len,w,c){g.save();g.rotate(ang);g.fillStyle=c;g.beginPath();g.moveTo(-w,len*.18);g.lineTo(0,-len);g.lineTo(w,len*.18);g.closePath();g.fill();g.restore()}
function gear(g,x,y,r,rot){g.save();g.translate(x,y);g.rotate(rot);g.fillStyle='#8a6a2c';for(var i=0;i<10;i++){g.rotate(TAU/10);g.fillRect(-r*.13,-r*1.22,r*.26,r*.35)}disc(g,r,'#b58b39');disc(g,r*.42,'#241c2e');g.restore()}
function clock(g,b,t){ var rage=b.phase>0||b.stage===2,wd=b.state==='wind',atk=wd||b.state==='atk'||b.state==='trans'||!!b.mouth,R=Math.min(b.w,b.h)*.48,i;
 g.save();g.translate(b.x+b.w/2,b.y+b.h/2+Math.sin(t*2)*3);
 glow.call(GFX,g,0,0,R*2.3,rage?'#ff5a4a':'#ffd23f',atk?.5:.28);
 g.save();g.rotate(Math.sin(t*3)*.35);g.strokeStyle='#8a6a2c';g.lineWidth=4;g.beginPath();g.moveTo(0,R*.7);g.lineTo(0,R*1.45);g.stroke();g.translate(0,R*1.45);disc(g,R*.2,'#e8bd55');g.restore();
 gear(g,-R*.95,-R*.35,R*.32,t*1.4);gear(g,R*.95,R*.3,R*.26,-t*1.9);
 for(i=-1;i<2;i+=2){g.save();g.translate(i*R*.68,-R*.85);g.rotate(i*(.6+(atk?Math.sin(t*40)*.18:0)));g.fillStyle='#d9a93f';g.beginPath();g.arc(0,0,R*.3,Math.PI,TAU);g.fill();g.restore()}
 disc(g,R*1.04,'#a87c2c');disc(g,R,'#c9973a');disc(g,R*.9,'#6f4f1e');
 var face=g.createRadialGradient(-R*.3,-R*.35,R*.1,0,0,R);face.addColorStop(0,'#fffaf0');face.addColorStop(1,rage?'#e0a596':'#b9c6dc');disc(g,R*.82,face);
 g.fillStyle='#2b2238';for(i=0;i<12;i++){g.save();g.rotate(i*TAU/12);g.fillRect(-1.5,-R*.77,3,i%3?R*.08:R*.17);g.restore()}
 g.fillStyle=rage?'#e3263c':'#2b2238';for(i=-1;i<2;i+=2){g.save();g.translate(i*R*.3,-R*.14);g.rotate(-i*.35);g.beginPath();g.ellipse(0,0,R*.15,atk?R*.05:R*.09,0,0,TAU);g.fill();g.restore()}
 g.beginPath();for(i=0;i<=8;i++)g.lineTo(-R*.36+i*R*.09,R*.34+(i%2?R*(atk?.2:.07):0));g.lineTo(-R*.36,R*.34);g.fill();
 var sp=wd?14:rage?4:1;hand(g,t*sp,R*.7,R*.05,'#2b2238');hand(g,t*sp/12-1,R*.46,R*.075,'#2b2238');disc(g,R*.08,'#e8bd55');
 if(rage){g.strokeStyle='#4a2030';g.lineWidth=2;g.beginPath();g.moveTo(R*.1,-R*.82);g.lineTo(R*.3,-R*.45);g.lineTo(R*.12,-R*.25);g.lineTo(R*.5,R*.05);g.lineTo(R*.8,R*.02);g.stroke()}
 if(b.flash>0){g.globalAlpha=.65;disc(g,R*1.08,'#fff')}
 /* 出招前摇：收缩的钟声光环 + 十二点闪光 */
 if(wd||b.state==='trans'){var k=(t*1.8)%1;g.strokeStyle=rage?'#ff6a5a':'#ffe27a';g.lineWidth=2+k*4;g.globalAlpha=k;g.beginPath();g.arc(0,0,R*(2.2-k),0,TAU);g.stroke();
  g.globalAlpha=1;g.fillStyle='#fff';var q=R*(.1+.06*Math.sin(t*30));g.translate(0,-R*1.3);g.beginPath();g.moveTo(0,-q*2);g.lineTo(q*.5,0);g.lineTo(0,q*2);g.lineTo(-q*.5,0);g.fill();g.beginPath();g.moveTo(-q*2,0);g.lineTo(0,q*.5);g.lineTo(q*2,0);g.lineTo(0,-q*.5);g.fill()}
 g.restore()}
var boss=GFX.boss;GFX.boss=function(g,b,t){if(b.type==='midnight')clock(g,b,t);else boss.apply(GFX,arguments)};
})();
