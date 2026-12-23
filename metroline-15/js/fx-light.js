/* 全局光影：环境暗部 + 动态点光源 + 路灯光锥 + 泛光。跟随设置里的“光影”开关 */
(function(){
var S=null,P=null,lm,lc,bm,bc,TAU=Math.PI*2;
function mk(){var c=document.createElement('canvas');return [c,c.getContext('2d')]}
function size(c,w,h){if(c.width!==w||c.height!==h){c.width=w;c.height=h}}
var pools=FXScene.pools;FXScene.pools=function(g,R,t,x0,x1,y0,y1,lights){S={R:R,t:t,L:lights,m:g.getTransform()};pools.apply(this,arguments)};
var ground=FXScene.ground;FXScene.ground=function(g,R,p){P=p;ground.apply(this,arguments)};
function ambient(key){var c=(L15.BIOMES[key]||L15.BIOMES.snow).sky[0],n=parseInt(c.slice(1),16),l=(n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11;
 var k=Math.max(0,Math.min(1,(l-25)/110));return 'rgb('+[118+114*k,130+104*k,176+64*k].map(Math.round)+')'}
function light(W,H,dpr,wx,wy,r,col,a){var m=S.m,x=(m.a*wx+m.c*wy+m.e)/dpr,y=(m.b*wx+m.d*wy+m.f)/dpr,rr=r*m.a/dpr;
 if(x<-rr||x>W+rr||y<-rr||y>H+rr)return;lc.globalAlpha=Math.max(0,Math.min(1,a));lc.drawImage(sprite(col),x-rr,y-rr,rr*2,rr*2);lc.globalAlpha=1}
/* 每种颜色只生成一次光斑贴图，避免每帧新建渐变 */
var cache={},slow=16,prev=0;
function sprite(col){var c=cache[col];if(c)return c;var m=mk(),x=m[1];m[0].width=m[0].height=128;var gr=x.createRadialGradient(64,64,0,64,64,64);
 gr.addColorStop(0,'rgba('+col+',1)');gr.addColorStop(.45,'rgba('+col+',.5)');gr.addColorStop(1,'rgba('+col+',0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return cache[col]=m[0]}
function rgb(hex){var n=parseInt(hex.slice(1),16);return [n>>16&255,n>>8&255,n&255].join()}
function apply(g,key,W,H){if(!S)return;if(window.ULTRA&&ULTRA.gpuActive){S=null;return}if(!lm){var a=mk(),b=mk();lm=a[0];lc=a[1];bm=b[0];bc=b[1]}
 var R=S.R,t=S.t,dpr=g.getTransform().a||1,w=Math.ceil(W/2),h=Math.ceil(H/2),L=function(x,y,r,c,a){light(W,H,dpr,x,y,r,c,a)};
 size(lm,w,h);lc.setTransform(.5,0,0,.5,0,0);lc.globalCompositeOperation='source-over';lc.fillStyle=ambient(key);lc.fillRect(0,0,W,H);
 lc.globalCompositeOperation='lighter';
 R.decor.forEach(function(d){var l=S.L[d.kind];if(l)L(d.x+d.w/2,d.y+d.h*l[3],l[1]*2.4,rgb(l[0]),.85+.08*Math.sin(t*7+d.x)+.05*Math.sin(t*17+d.y))});
 if(P&&!(P.dead>0))L(P.x+P.w/2,P.y+P.h/2,150,'190,215,255',.6);
 var b=R.boss;if(b&&!b.dead)L(b.x+b.w/2,b.y+b.h/2,260,b.phase>0?'255,120,100':'255,220,140',.8);
 (R.proj||[]).forEach(function(q){L(q.x,q.y,60,'255,200,140',.6)});
 (R.fire||[]).concat(R.lavas||[]).forEach(function(f){L(f.x+f.w/2,f.y,Math.max(90,f.w),'255,130,60',.7)});
 (R.checks||[]).forEach(function(c){if(c.lit)L(c.x+c.w/2,c.y,120,'255,225,130',.8)});
 (R.shards||[]).forEach(function(o){if(!o.got)L(o.x+16,o.y+16,55,'150,220,255',.7)});
 if(R.exit)L(R.exit.x+R.exit.w/2,R.exit.y+R.exit.h/2,130,'170,255,220',.7);
 g.save();g.globalCompositeOperation='multiply';g.drawImage(lm,0,0,W,H);
 /* 路灯与彩树的体积光锥 */
 g.globalCompositeOperation='lighter';var m=S.m;R.decor.forEach(function(d){if(d.kind!=='lamppost'&&d.kind!=='lamp')return;
  var k=m.a/dpr,x=(m.a*(d.x+d.w/2)+m.e)/dpr,y=(m.d*(d.y+d.h*.14)+m.f)/dpr,len=d.h*.86*k;if(x<-80||x>W+80)return;
  var gr=g.createLinearGradient(0,y,0,y+len);gr.addColorStop(0,'rgba(255,214,140,.2)');gr.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=gr;
  g.beginPath();g.moveTo(x-4*k,y);g.lineTo(x+4*k,y);g.lineTo(x+46*k,y+len);g.lineTo(x-46*k,y+len);g.fill()});
 /* 泛光：帧率偏低时自动关闭 */
 var nw=performance.now();if(prev&&nw-prev<200)slow+=(nw-prev-slow)*.05;prev=nw;if(slow>24){g.restore();S=null;return}
 var bw=Math.ceil(W/8),bh=Math.ceil(H/8);size(bm,bw,bh);bc.globalCompositeOperation='copy';bc.drawImage(g.canvas,0,0,bw,bh);
 bc.globalCompositeOperation='multiply';bc.drawImage(bm,0,0);bc.drawImage(bm,0,0);
 g.imageSmoothingEnabled=true;g.globalAlpha=.36;g.drawImage(bm,0,0,W,H);g.restore();S=null}
var grade=FXScene.grade;FXScene.grade=function(g,key,W,H){if(GFX.fx.light!==false)apply(g,key,W,H);grade.apply(this,arguments)};
})();
