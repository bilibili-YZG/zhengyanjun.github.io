/* 雪镇地块、小丑 / 玩具兵 / 火箭手重绘、钟魔新招「钟声波」 */
(function(){
var TAU=Math.PI*2,INK='#141a33';
function h(n){var s=Math.sin(n*47.11)*43758.5453;return s-Math.floor(s)}
var tile=GFX.drawTile;GFX.drawTile=function(g,set,v,x,y,open){tile.apply(GFX,arguments);if(String(L15.curBiome).indexOf('t_ny')!==0||v!==1)return;
 var T=32,px=x*T,py=y*T,n=x*11+y*29,i;g.fillStyle='#2b2f52';g.fillRect(px,py,T,T);
 for(i=0;i<3;i++){var o=((y+i)%2)*8;g.fillStyle=h(n+i)>.5?'#4a4675':'#3f4a78';g.fillRect(px+1,py+i*11+1,13+o,9);g.fillRect(px+o+16,py+i*11+1,15-o,9)}
 g.fillStyle=INK;if(open.left)g.fillRect(px,py,2,T);if(open.right)g.fillRect(px+T-2,py,2,T);if(open.down)g.fillRect(px,py+T-2,T,2);
 if(open.up){g.fillStyle='#f4f9ff';g.beginPath();g.moveTo(px,py);g.lineTo(px+T,py);g.lineTo(px+T,py+8);for(i=3;i>=0;i--)g.quadraticCurveTo(px+i*8+4,py+9+h(n+i)*7,px+i*8,py+8);g.fill()}};
function box(g,c,x,y,w,H){g.fillStyle=c;g.fillRect(x,y,w,H);g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=2;g.strokeRect(x,y,w,H)}
function dot(g,c,x,y,r){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=1.5;g.stroke()}
function tri(g,c,x,y,w,H){g.fillStyle=c;g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x,y-H);g.lineTo(x+w/2,y);g.closePath();g.fill();g.stroke()}
var enemy=GFX.enemy;GFX.enemy=function(g,e,t,biome){var k=e.kind;if(String(biome).indexOf('t_ny')!==0||(k!=='clown'&&k!=='toysoldier'&&k!=='rocketeer'))return enemy.apply(GFX,arguments);
 var w=e.w,H=e.h,d=e.face||1,warn=e.cs&&e.cs!=='walk'&&e.cs!=='idle',sh=warn?Math.sin(t*45)*1.5:0,step=Math.sin(t*9+e.x*.1)*3,f=e.flash>0;
 g.save();g.translate(e.x+w/2+sh,e.y+H);
 box(g,INK,-w*.3,-H*.14+Math.min(0,step),w*.22,H*.14);box(g,INK,w*.08,-H*.14+Math.min(0,-step),w*.22,H*.14);
 var body=f?'#fff':{clown:'#8a58c8',toysoldier:'#c93848',rocketeer:'#2f8f8a'}[k];box(g,body,-w*.34,-H*.58,w*.68,H*.45);
 for(var i=0;i<3;i++)dot(g,'#ffd966',0,-H*(.5-i*.12),2);
 dot(g,f?'#fff':'#ffe0c4',0,-H*.72,w*.27);g.fillStyle=INK;g.fillRect(d*3-5,-H*.76,3,4);g.fillRect(d*3+3,-H*.76,3,4);
 g.strokeStyle='rgba(0,0,0,0)';g.lineWidth=1.5;
 if(k==='clown'){dot(g,'#ff4d5e',d*5,-H*.69,3.5);dot(g,'#ff8a3d',-w*.28,-H*.78,5);dot(g,'#ff8a3d',w*.28,-H*.78,5);tri(g,'#4fb6e8',0,-H*.84,w*.4,H*.24);dot(g,'#ffd966',0,-H*1.08,3)}
 else if(k==='toysoldier'){box(g,'#222a52',-w*.24,-H*1.08,w*.48,H*.24);box(g,'#ffd966',-w*.27,-H*.87,w*.54,4);dot(g,'#ff6a5a',0,-H*1.1,3.5);box(g,'#8a5a34',d*w*.26,-H*.62,d*w*.38,5)}
 else{box(g,'#59648c',-w*.3,-H*.94,w*.6,H*.13);g.save();g.translate(-d*w*.38,-H*.45);g.rotate(d*.3);box(g,'#e8505b',-4,-H*.28,8,H*.4);tri(g,'#ffd966',0,-H*.28,10,9);g.restore()}
 if(warn){g.fillStyle='#ffe27a';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText('!',0,-H*1.22)}
 g.restore()};
/* 钟声波：二阶段起，每 9 秒从钟魔脚下向两侧依次升起光柱，柱间留有站位 */
if(window.NYX){var C,attach=NYX.attach,step=NYX.bossStep;NYX.attach=function(c){C=c;return attach.apply(this,arguments)};
 NYX.bossStep=function(b,dt){step.apply(this,arguments);if(!C||b.stage===2||!(b.phase>0)||b.state==='dying'||b.state==='trans'){b.wave=0;return}
  b.wave=(b.wave||0)+dt;if(b.wave<9||b.state==='atk')return;b.wave=0;if(window.AudioFX)AudioFX.sfx('roar');
  var x=b.x+b.w/2,y=b.hy+b.h,i,s;for(i=1;i<=4;i++)for(s=-1;s<2;s+=2){var px=x+s*i*150;if(px<32||px>C.R.w-32)continue;var tt=.7+i*.22;C.R.warns.push({x:px-28,w:56,y:y,t:tt,max:tt,kind:'pillar'})}}}
})();
