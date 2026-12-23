/* 音频：优先播放 assets/audio/<名字>.mp3（文件名里的数字=BPM）；缺失时用同 BPM 的程序合成曲目兜底。音效以真实录音采样为主（CC0，见 assets/sfx/CREDITS.txt），采样加载失败时程序合成兜底。
   连贯规则：音乐以「文件名」为身份。同一首曲子无论经过多少关卡、剧情、标题页都不会重新开始；
   切到别的曲子（如 Boss 战）时旧曲淡出并记住进度，回来时接着放，而不是从头重播。 */
window.AudioFX=(function(){
var ctx=null,master,musicBus,sfxBus,verbSend,noiseBuf,vol={music:.55,sfx:.85},muted=false;
var timer=null,tr=null,stepN=0,nextT=0,pool={},curEl=null,curId='',wantKey='',pending=null,duckOn=false,reqN=0;
function init(){
 if(!ctx){var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  try{ctx=new AC()}catch(e){return null}
  master=ctx.createGain();master.gain.value=muted?0:.8;var comp=ctx.createDynamicsCompressor();
  musicBus=ctx.createGain();sfxBus=ctx.createGain();musicBus.gain.value=vol.music;sfxBus.gain.value=vol.sfx;
  musicBus.connect(master);sfxBus.connect(master);master.connect(comp);comp.connect(ctx.destination);
  /* 空间混响：生成的指数衰减脉冲响应，给钟声/碎片/吼声一点真实空间尾巴 */
  try{var conv=ctx.createConvolver(),ir=ctx.createBuffer(2,ctx.sampleRate*1.8,ctx.sampleRate);
   for(var ch=0;ch<2;ch++){var dd=ir.getChannelData(ch);for(var i2=0;i2<dd.length;i2++)dd[i2]=(Math.random()*2-1)*Math.pow(1-i2/dd.length,2.6)}
   conv.buffer=ir;verbSend=ctx.createGain();verbSend.gain.value=.5;verbSend.connect(conv);conv.connect(sfxBus)}catch(e){verbSend=null}
  noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);var d=noiseBuf.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(ctx.state==='suspended')ctx.resume();
 if(pending){var pf=pending;if(curEl===pf){var pr=pf.play();if(pr&&pr.then)pr.then(function(){if(pending===pf)pending=null;fadeEl(pf,vt(),700)},function(){/* 仍被浏览器拦截：保留 pending，等下一次真正的点击/按键再试 */})}else pending=null}
 return ctx}
function osc(type,f0,f1,t,dur,g,dest,att){var o=ctx.createOscillator(),a=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);
 if(f1&&f1!==f0)o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);
 att=att||.008;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(Math.max(.0002,g),t+att);a.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(a);a.connect(dest||sfxBus);o.start(t);o.stop(t+dur+.05)}
function noise(t,dur,g,ftype,f0,f1,q,dest){var s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),a=ctx.createGain();s.buffer=noiseBuf;f.type=ftype||'lowpass';f.Q.value=q||1;
 f.frequency.setValueAtTime(f0,t);if(f1)f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
 a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(a);a.connect(dest||sfxBus);s.start(t);s.stop(t+dur+.05)}

/* ===== 真实录音采样音效（v1.2.33）=====
   素材：Kenney CC0 音效包 + Freesound CC0 现场录音，裁剪/分层/响度统一后放 assets/sfx/；
   线上从 pvp.slpd.club/metroline-sfx/ 加载（GitHub 连接器推不了二进制），本地包用相对路径。 */
var SFX_BASE=(location.protocol==='file:')?'assets/sfx/':'https://pvp.slpd.club/metroline-sfx/';
var sfxBuf={},sfxLoading={},last={},comboN=0,comboT=0;
var VERB={shard:.12,check:.12,bell:.55,roar:.4,boom:.3,heal:.35,win:.15,kill:.2,parry:.25,horn:.3,djump:.08};
var SFX_LP={talk:3400,shard:6500,djump:6000}; /* 尖锐高频多的采样过低通削刺耳感 */
var SFX_VOL={talk:.3,select:.42,step:.5,beep:.45,shard:.55,check:.55,win:.9,jump:.85,djump:.8,shoot:.7,laser:.75,land:.9,horn:1,roar:1,boom:1};
function loadSfx(name){
 if(sfxBuf[name]||sfxLoading[name]||!ctx)return;sfxLoading[name]=1;
 fetch(SFX_BASE+name+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
  .then(function(ab){return ctx.decodeAudioData(ab)})
  .then(function(buf){sfxBuf[name]=buf})
  .catch(function(){sfxBuf[name]=null;if(SFX_BASE.indexOf('http')===0){/* 外链挂了试本地包路径 */
    fetch('assets/sfx/'+name+'.mp3').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()})
     .then(function(ab){return ctx.decodeAudioData(ab)}).then(function(buf){sfxBuf[name]=buf}).catch(function(){})}});
}
var PRELOAD=['jump','djump','land','dash','slash','hit','hit2','hurt','kill','shard','heal','switch','plate','door','bounce','check','shoot','laser','boom','roar','win','talk','select','horn','hornS','beep','bell','parry','paper','glide','seize','ok','bad','rumble','land_snow','land_grass','land_wood','land_metal'];
var preloaded=false;function preloadSfx(){if(preloaded)return;preloaded=true;PRELOAD.forEach(loadSfx)}
function matOf(){var b=String((window.L15&&L15.curBiome)||'snow');
 if(b==='snow'||b==='icecave'||b.indexOf('t_ny')===0)return'snow';
 if(b==='forest'||b==='redforest'||b==='dawn')return'grass';
 if(b==='station'||b==='metro'||b==='lab'||b.indexOf('t_m')===0||b.indexOf('t_sr')===0)return'metal';
 if(b==='night')return'concrete';return'concrete'}
function playSample(name,rate,volMul,pan,verb,lp){
 var buf=sfxBuf[name];if(!buf){loadSfx(name);return false}
 var src=ctx.createBufferSource();src.buffer=buf;src.playbackRate.value=rate||1;
 var g=ctx.createGain();g.gain.value=(volMul==null?1:volMul);
 var out=g;
 if(pan&&ctx.createStereoPanner){var p=ctx.createStereoPanner();p.pan.value=Math.max(-.8,Math.min(.8,pan));g.connect(p);out=p}
 if(lp){var lf=ctx.createBiquadFilter();lf.type='lowpass';lf.frequency.value=lp;lf.Q.value=.5;src.connect(lf);lf.connect(g)}else src.connect(g);
 out.connect(sfxBus);
 if(verb&&verbSend){var vg=ctx.createGain();vg.gain.value=verb;out.connect(vg);vg.connect(verbSend)}
 src.start();return true}
function sfx(n,arg,opt){
 if(muted||!init())return;var t=ctx.currentTime;
 if(last[n]&&t-last[n]<((n==='talk'||n==='eggtalk')?.09:.035))return;last[n]=t;preloadSfx();
 if(window.Assets&&Assets.sfx(n)&&Assets.playSfx(n,vol.sfx*.9))return;
 opt=opt||{};var rate=opt.rate||(1+(Math.random()-.5)*.07),name=n;
 if(n==='hit'&&Math.random()<.5)name='hit2';
 if(n==='land'){var m=matOf();name=m==='concrete'?'land':'land_'+m}
 if(n==='shard'){if(t-comboT>1.2)comboN=0;comboT=t;rate=1.26+Math.min(comboN++,10)*.03}
 if(n==='talk')rate=Math.max(.68,Math.min(1.25,Math.sqrt((arg||300)/300)*.92));
 if(n==='check')rate=.94;
 var v=(SFX_VOL[n]==null?.92:SFX_VOL[n])*(opt.vol==null?1:opt.vol);
 if(playSample(name,rate,v,opt.pan||0,VERB[n]||0,SFX_LP[n]||0))return;
 synthSfx(n,arg,t) /* 采样还没下好/加载失败：合成兜底，不哑火 */
}
/* 脚步：随地面材质换采样，音量克制 */
var stepIdx=0;
function step(){if(muted||!init())return;var m=matOf();if(m==='metal')m='concrete';
 playSample('step_'+m+(1+(stepIdx++%3)),.94+Math.random()*.12,.34,(Math.random()-.5)*.15,0)}
/* 环境氛围层：每种场景一段真实录音循环，克制音量不盖 BGM，随场景交叉淡入淡出 */
var AMB={snow:['amb_snow',.5],icecave:['amb_cave',.42],forest:['amb_forest',.4],redforest:['amb_forest',.34],
 underground:['amb_cave',.5],lava:['amb_lava',.5],chaos:['amb_cave',.36],station:['amb_metro',.4],
 metro:['amb_metro',.55],night:['amb_night',.42],dawn:['amb_forest',.38],lab:['amb_lab',.4]};
var ambEl=null,ambKey='',ambGain=.45;
function ambFor(key){if(!key)return null;if(AMB[key])return AMB[key];
 if(key.indexOf('t_sr')===0)return['amb_space',.5];
 if(key.indexOf('t_m')===0)return['amb_metro',.55];
 if(key.indexOf('t_ny')===0)return['amb_snow',.5];
 if(key.indexOf('t_')===0)return['amb_cave',.4];return null}
function setAmb(key){
 var a=ambFor(key);if(!a)return; /* boss/file: 等不换氛围 */
 if(ambKey===a[0]){ambGain=a[1];if(ambEl&&!muted)fadeEl(ambEl,ambGain*vol.sfx*.55,600);return}
 ambKey=a[0];ambGain=a[1];
 if(ambEl){var old=ambEl;fadeEl(old,0,900,function(){try{old.pause()}catch(e){}})}
 var el=new Audio(SFX_BASE+a[0]+'.mp3');el.loop=true;el.preload='auto';el.volume=0;el.muted=muted;ambEl=el;
 var p=el.play();if(p&&p.catch)p.catch(function(){});
 fadeEl(el,muted?0:ambGain*vol.sfx*.55,1200)}
/* 电瓶车电机声：骑行时循环，音高/音量随速度 */
var rideEl=null,rideOn=false;
function ride(sp){ /* sp: 0~1 速度比，-1=没骑 */
 if(sp<0||muted){if(rideEl&&rideOn){rideOn=false;var o=rideEl;fadeEl(o,0,300,function(){try{o.pause()}catch(e){}})}return}
 if(!init())return;
 if(!rideEl){rideEl=new Audio(SFX_BASE+'scooter.mp3');rideEl.loop=true;rideEl.preload='auto'}
 rideEl.muted=muted;rideEl.playbackRate=.82+sp*.45;
 if(!rideOn){rideOn=true;var p=rideEl.play();if(p&&p.catch)p.catch(function(){})}
 fadeEl(rideEl,(.1+sp*.3)*vol.sfx,180)}

function synthSfx(n,arg,t){
 switch(n){
 case'jump':osc('triangle',330,640,t,.16,.16);noise(t,.07,.05,'highpass',2500,5000);break;
 case'djump':osc('triangle',440,760,t,.16,.09);noise(t,.12,.04,'lowpass',2400,900);break;
 case'land':osc('sine',130,50,t,.14,.28);noise(t,.09,.12,'lowpass',900,200);break;
 case'dash':noise(t,.2,.22,'bandpass',500,3200,2);osc('sawtooth',180,520,t,.16,.06);break;
 case'slash':noise(t,.14,.2,'bandpass',1400,4200,1.4);osc('triangle',700,240,t,.1,.07);break;
 case'hit':osc('square',210,70,t,.13,.17);noise(t,.1,.2,'lowpass',2600,300);break;
 case'hurt':osc('sawtooth',320,70,t,.32,.2);noise(t,.18,.16,'lowpass',1500,200);break;
 case'kill':osc('triangle',500,120,t,.2,.18);noise(t,.14,.16,'bandpass',900,300);osc('sine',900,1500,t+.05,.12,.08);break;
 case'shard':[0,.07,.14].forEach(function(d,i){osc('sine',[880,1175,1760][i],0,t+d,.28,.08);osc('triangle',[1320,1760,2349][i],0,t+d,.2,.03)});break;
 case'heal':[523,659,784,1047].forEach(function(f,i){osc('sine',f,0,t+i*.06,.25,.1)});break;
 case'switch':osc('square',240,200,t,.05,.1);osc('triangle',420,840,t+.04,.16,.12);break;
 case'plate':osc('square',150,110,t,.08,.1);break;
 case'door':osc('sawtooth',90,55,t,.5,.12);noise(t,.5,.12,'lowpass',500,120);break;
 case'bounce':osc('sine',200,720,t,.22,.2);osc('triangle',400,1000,t+.02,.15,.08);break;
 case'check':[523,659,784,1047].forEach(function(f,i){osc('sine',f,0,t+i*.08,.4,.06);osc('triangle',f*2,0,t+i*.08,.3,.02)});break;
 case'shoot':osc('square',620,160,t,.16,.09);break;
 case'laser':osc('sawtooth',110,115,t,.18,.06);osc('square',880,860,t,.12,.03);break;
 case'boom':noise(t,.6,.35,'lowpass',1400,80);osc('sine',90,30,t,.5,.35);break;
 case'roar':osc('sawtooth',130,60,t,.8,.2);osc('square',65,45,t,.8,.14);noise(t,.7,.15,'lowpass',700,100);break;
 case'win':[523,659,784,1047,1319].forEach(function(f,i){osc('triangle',f,0,t+i*.12,.5,.14);osc('sine',f/2,0,t+i*.12,.5,.08)});break;
 case'talk':osc('triangle',(arg||300)*.92,(arg||300)*.97,t,.045,.025);break;
 case'eggtalk':osc('triangle',540,500,t,.035,.05);osc('square',1080,1000,t,.02,.012);break; /* 彩蛋房 Deltarune 式打字 blip：短促柔和合成，不用原作采样 */
 case'select':osc('triangle',660,990,t,.09,.1);break;
 case'horn':osc('sawtooth',311,296,t,.75,.15);osc('sawtooth',392,372,t,.75,.15);osc('square',156,148,t,.75,.06);break; /* 列车鸣笛：长笛一声（两个音叠成的汽笛和弦，尾部略降） */
 case'hornS':osc('sawtooth',311,311,t,.2,.13);osc('sawtooth',392,392,t,.2,.13);break; /* 短促的一声“嘀” */
 case'beep':osc('square',1900,1900,t,.07,.07);osc('sine',3800,3800,t,.05,.025);break; /* 地铁关门的“滴”声：警示期间每 0.16 秒一声 */
 case'bell':[1].forEach(function(){osc('sine',880,860,t,.9,.2);osc('sine',1320,1300,t,.7,.1);osc('triangle',2217,2200,t,.4,.05);noise(t,.04,.12,'highpass',3000,6000)});break;
 case'parry':noise(t,.1,.25,'highpass',3000,7000);osc('square',1500,2400,t,.09,.1);osc('sine',2400,1800,t+.05,.25,.1);break;
 case'paper':noise(t,.18,.14,'bandpass',3500,1500,.8);noise(t+.07,.12,.1,'bandpass',4500,2500,.8);break;
 case'glide':osc('sine',400,1100,t,.35,.12);noise(t,.3,.08,'highpass',2000,5000);break;
 case'seize':osc('sawtooth',500,90,t,.45,.16);noise(t,.3,.2,'lowpass',1800,150);break;
 case'ok':osc('sine',660,0,t,.18,.14);osc('sine',990,0,t+.1,.3,.14);osc('triangle',1320,0,t+.1,.2,.05);break;
 case'bad':osc('square',180,120,t,.25,.12);osc('square',150,90,t+.12,.3,.12);break;
 case'rumble':noise(t,.9,.18,'lowpass',300,60);break}
}
/* 程序合成音乐 */
var TRACKS={
 snow:{bpm:105,prog:[[50,'m'],[46,'M'],[43,'m'],[45,'M']],pad:'triangle',bass:'1.......1.....1.',arp:{p:.4,oct:2,type:'sine',len:.5},hat:'',kick:'',snare:'',scale:[0,2,3,7,9]},
 forest:{bpm:98,prog:[[48,'M'],[45,'m'],[41,'M'],[43,'M']],pad:'sine',bass:'1..1..1...1..1..',arp:{p:.55,oct:2,type:'triangle',len:.25},hat:'x.x.x.x.x.x.x.x.',kick:'',snare:'',scale:[0,2,4,7,9]},
 underground:{bpm:115,prog:[[40,'m'],[36,'M'],[38,'M'],[35,'M']],pad:'sawtooth',bass:'1.1.1.1.1.1.1.1.',arp:{p:.3,oct:2,type:'sine',len:.4},hat:'..x...x...x...x.',kick:'x.......x.......',snare:'',scale:[0,3,5,7,10]},
 lava:{bpm:152,prog:[[45,'m'],[41,'M'],[43,'M'],[40,'M']],pad:'sawtooth',bass:'1.1.1.1.1.1.1.1.',arp:{p:.5,oct:3,type:'square',len:.2},hat:'x.x.x.x.x.x.x.x.',kick:'x...x...x...x...',snare:'....x.......x...',scale:[0,3,5,7,10]},
 boss:{bpm:150,prog:[[48,'m'],[44,'M'],[46,'M'],[43,'M']],pad:'sawtooth',bass:'1.11.1.11.11.1.1',arp:{p:.6,oct:3,type:'sawtooth',len:.18},hat:'xxxxxxxxxxxxxxxx',kick:'x..x..x.x..x..x.',snare:'....x.......x..x',scale:[0,1,3,5,7,8]}
};
/* v1.2.45 按场景区分：lead 主旋律音色，mel 十六格旋律（-1 休止），fx 场景声 */
(function(){
function T(k,base,o){TRACKS[k]=Object.assign({},TRACKS[base],o)}
T('snow','snow',{fx:'bell',lead:'sine'});
T('forest','forest',{fx:'bird',lead:'triangle'});
T('underground','underground',{fx:'drip',lead:'sine',mel:[0,-1,-1,-1,2,-1,1,-1,0,-1,-1,-1,3,-1,-1,-1]});
T('lava','lava',{fx:'ember',lead:'square',mel:[0,0,-1,3,-1,2,0,-1,4,4,-1,3,2,-1,1,0]});
T('icecave','snow',{bpm:88,prog:[[52,'m'],[48,'M'],[45,'m'],[47,'m']],pad:'sine',bass:'1...............',fx:'drip',lead:'sine',mel:[4,-1,-1,3,-1,-1,2,-1,4,-1,-1,-1,1,-1,-1,-1]});
T('lab','underground',{bpm:124,prog:[[45,'m'],[45,'m'],[46,'M'],[44,'M']],pad:'triangle',bass:'1..1..1..1..1.1.',fx:'blip',lead:'square',scale:[0,1,3,6,7]});
T('station','snow',{bpm:92,pad:'sine',fx:'rail',lead:'triangle'});
T('metro','forest',{bpm:128,pad:'triangle',bass:'1.1.1.1.1.1.1.1.',kick:'x.......x.......',fx:'rail',lead:'triangle'});
T('night','snow',{bpm:80,prog:[[53,'M'],[52,'m'],[50,'m'],[48,'M']],pad:'sine',bass:'1.......1.......',lead:'sine',hat:'....x.......x...'});
T('dawn','forest',{bpm:84,prog:[[48,'M'],[43,'M'],[45,'m'],[41,'M']],hat:'',fx:'bird',lead:'sine'});
T('redforest','forest',{bpm:100,prog:[[45,'m'],[44,'M'],[41,'M'],[40,'m']],pad:'sawtooth',scale:[0,1,3,7,8],lead:'triangle'});
T('chaos','boss',{bpm:136,prog:[[42,'m'],[48,'M'],[41,'m'],[47,'M']],fx:'blip',lead:'sawtooth',scale:[0,1,4,6,7,10]});
/* DLC 专属场景 */
T('t_m1','metro',{bpm:112,prog:[[50,'M'],[47,'m'],[43,'M'],[45,'M']],kick:'',lead:'triangle'});
T('t_m2','metro',{bpm:104,prog:[[45,'m'],[41,'M'],[48,'M'],[43,'M']],pad:'sine',lead:'sine',hat:'..x...x...x...x.'});
T('t_m3','metro',{bpm:132,prog:[[40,'m'],[40,'m'],[41,'M'],[38,'m']],pad:'sawtooth',scale:[0,1,3,5,7],lead:'square'});
T('t_m4','metro',{bpm:96,prog:[[48,'M'],[43,'M'],[41,'M'],[43,'M']],kick:'',hat:'',lead:'sine',fx:'bird'});
T('t_ny1','snow',{bpm:112,prog:[[48,'M'],[41,'M'],[43,'M'],[48,'M']],hat:'x...x...x...x...',lead:'triangle',scale:[0,2,4,7,9],mel:[2,-1,2,-1,2,-1,-1,-1,2,4,0,1,2,-1,-1,-1]});
T('t_ny2','snow',{bpm:96,prog:[[45,'m'],[41,'M'],[38,'m'],[40,'M']],bass:'1...1...1...1...',hat:'x...x...x...x...',lead:'sine',mel:[4,-1,2,-1,3,-1,0,-1,0,-1,3,-1,4,-1,2,-1]});
T('t_sr1','lab',{bpm:108,scale:[0,2,4,7,9],prog:[[48,'M'],[50,'M'],[45,'m'],[43,'M']],lead:'triangle'});
T('t_sr2','lab',{bpm:100,prog:[[47,'m'],[43,'M'],[50,'M'],[45,'M']],pad:'sine',kick:'',hat:'',lead:'sine'});
T('t_sr3','lab',{bpm:84,prog:[[40,'m'],[47,'m'],[36,'M'],[38,'M']],pad:'sine',bass:'1...............',kick:'',hat:'',lead:'sine',mel:[0,-1,-1,-1,4,-1,-1,-1,3,-1,-1,-1,-1,-1,-1,-1]});
T('t_sr4','chaos',{bpm:144,bass:'1.11.1.11.1.11.1',kick:'x...x...x...x...',lead:'square'});
T('t_ruin','dawn',{bpm:76,prog:[[45,'m'],[41,'M'],[48,'M'],[40,'m']],pad:'triangle',fx:'ember',scale:[0,2,3,7,8]});
})();
/* 场景环境声：按拍子稀疏触发 */
function sceneFx(k,s,bar,t){switch(k){
 case'bell':if(s%4===2)noise(t,.09,.035,'highpass',7000,9000,1,musicBus);break;
 case'bird':if(bar%2===1&&(s===6||s===8))osc('sine',2100,2900,t,.09,.03,musicBus,.01);break;
 case'drip':if(s===(bar*5+3)%16)osc('sine',1500,620,t,.16,.06,musicBus,.003);break;
 case'ember':if(Math.random()<.18)noise(t,.03,.05,'bandpass',1800,900,3,musicBus);break;
 case'blip':if(s%8===5)osc('square',1760,0,t,.05,.018,musicBus,.002);break;
 case'rail':if(s%8===0||s%8===1)noise(t,.06,.09,'lowpass',700,200,1,musicBus);break;
}}
TRACKS.station=TRACKS.snow;TRACKS.night=TRACKS.snow;
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function rnd(seed){var s=seed*9301+49297;s=(s*233280+11)%233280;return (Math.abs(s)%1000)/1000}
var echoIn=null,echoDl=null;
/* 回声：跟随节拍的反馈延迟，给合成曲加空间感 */
function echo(spb){if(!echoIn){echoIn=ctx.createGain();echoDl=ctx.createDelay(2);var fb=ctx.createGain(),lp=ctx.createBiquadFilter(),wet=ctx.createGain();
  fb.gain.value=.34;lp.type='lowpass';lp.frequency.value=2200;wet.gain.value=.5;echoIn.connect(echoDl);echoDl.connect(lp);lp.connect(fb);fb.connect(echoDl);lp.connect(wet);wet.connect(musicBus)}
 echoDl.delayTime.value=Math.min(1.9,spb*3);return echoIn}
function sched(){
 if(!tr||!ctx)return;var spb=60/tr.bpm/4;
 while(nextT<ctx.currentTime+.25){
  var s=stepN%16,bar=Math.floor(stepN/16),ch=tr.prog[bar%4],rootM=ch[0],tri=ch[1]==='m'?[0,3,7]:[0,4,7],t=nextT;
  if(s===0){var saw=tr.pad==='sawtooth';tri.concat(bar%4===3?[14]:[]).forEach(function(iv,i){[-6,6].forEach(function(dt){
   var o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter(),end=t+spb*16;o.type=tr.pad;o.frequency.value=mtof(rootM+12+iv);o.detune.value=dt+(i-1)*2;
   f.type='lowpass';f.frequency.setValueAtTime(saw?420:900,t);f.frequency.linearRampToValueAtTime(saw?900:2000,t+spb*8);f.frequency.linearRampToValueAtTime(saw?500:1100,end);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(saw?.016:.028,t+.6);g.gain.setValueAtTime(saw?.016:.028,end-.3);g.gain.linearRampToValueAtTime(.0001,end+.5);
   o.connect(f);f.connect(g);var out=g;if(ctx.createStereoPanner){var p=ctx.createStereoPanner();p.pan.value=dt<0?-.5:.5;g.connect(p);out=p}out.connect(musicBus);if(i===2)out.connect(echo(spb));o.start(t);o.stop(end+.6)})})}
  /* 主旋律：每 8 小节的后 4 小节进入，两小节一句，句尾落回根音 */
  if(bar%8>=4&&s%2===0){var mo=(tr.mel||[0,-1,2,-1,3,2,-1,1,4,-1,3,-1,2,-1,0,-1])[(bar%2)*8+s/2];
   if(mo>=0){var note=tr.prog[0][0]+24+tr.scale[mo%tr.scale.length],fq=mtof(note);osc(tr.lead||'triangle',fq,0,t,spb*2.6,.07,musicBus,.02);osc('sine',fq*2,0,t,spb*1.5,.018,echo(spb),.01)}}
  if(bar%8===7&&s>=12&&(tr.kick||tr.snare))noise(t,.08,.04+(s-12)*.025,'bandpass',1400,700,1,musicBus);
  if(tr.fx)sceneFx(tr.fx,s,bar,t);
  if(tr.bass.charAt(s)==='1'){osc(tr.pad==='sine'?'triangle':'sawtooth',mtof(rootM-12+(s%8===6?7:0)),0,t,spb*1.7,.16,musicBus,.01)}
  if(tr.kick.charAt(s)==='x'){osc('sine',150,42,t,.2,.5,musicBus,.002)}
  if(tr.snare.charAt(s)==='x'){noise(t,.14,.22,'bandpass',1800,900,.8,musicBus)}
  if(tr.hat.charAt(s)==='x'){noise(t,.04,.07,'highpass',7000,8000,1,musicBus)}
  if(rnd(stepN%128+1)<tr.arp.p&&s%2===0){var sc=tr.scale,deg=sc[Math.floor(rnd(stepN%128+77)*sc.length)];osc(tr.arp.type,mtof(rootM+12*tr.arp.oct+deg),0,t,spb*4*tr.arp.len+.05,tr.arp.type==='sine'?.075:.04,musicBus,.004)}
  nextT+=spb;stepN++}
}
/* ---------- 曲目管理 ---------- */
function vt(){return duckOn?vol.music*.3:vol.music*.9}
function fadeEl(a,to,ms,done){if(a._ft){clearInterval(a._ft);a._ft=null}var from=a.volume,t0=Date.now();
 a._ft=setInterval(function(){var k=Math.min(1,(Date.now()-t0)/ms);try{a.volume=Math.max(0,Math.min(1,from+(to-from)*k))}catch(e){}if(k>=1){clearInterval(a._ft);a._ft=null;if(done)done()}},40)}
function getEl(name){var a=pool[name];if(a)return a;a=new Audio();a.loop=true;a.preload='auto';a._bad=false;
 a.addEventListener('error',function(){a._bad=true;if(curEl===a){curEl=null;if(a._tk)synth(a._tk)}});
 a.src=/^(assets\/|https?:\/\/)/.test(name)?encodeURI(name):encodeURI('assets/audio/'+name+'.mp3');return pool[name]=a}
function synth(t){if(!init())return;tr=t;stepN=0;nextT=ctx.currentTime+.08;if(timer)clearInterval(timer);timer=setInterval(sched,50)}
function stopCur(){if(timer){clearInterval(timer);timer=null}tr=null;
 if(curEl){var a=curEl;curEl=null;if(pending===a)pending=null;fadeEl(a,0,450,function(){try{a.pause()}catch(e){}})}}
function stopAll(){stopCur();curId='';wantKey=''}
function trackId(tk){for(var k in TRACKS)if(TRACKS[k]===tk)return k;return 'x'}
function startFile(name,tk,restart){var n=++reqN,a=getEl(name);a._tk=tk;
 if(a._bad){synth(tk);return}
 if(restart){try{a.currentTime=0}catch(e){}}
 a.muted=muted;a.volume=0;curEl=a;
 var p=a.play();
 if(p&&p.then)p.then(function(){if(n===reqN&&curEl===a)fadeEl(a,vt(),700)},function(){if(n===reqN&&curEl===a&&!a._bad)pending=a});
 else fadeEl(a,vt(),700);
 setTimeout(function(){if(n===reqN&&curEl===a&&a.readyState<2&&!pending){curEl=null;a._bad=true;synth(tk)}},30000)}
/* key：生物群系名（snow/forest/underground/lava/station/night）或 'boss'。同一首曲子重复请求 = 什么都不做。 */
function play(key){
 wantKey=key;if(key!=='boss'&&key.indexOf('file:')!==0)setAmb(key);else if(key.indexOf('file:')===0)setAmb('night');var isF=key.indexOf('file:')===0,cu=!isF&&window.Assets&&Assets.music?Assets.music(key):null,name=isF?key.slice(5):(cu||(key==='boss'?((L15.BIOMES[L15.curBiome]||{}).bossMusic||L15.BOSS_MUSIC):(L15.BIOMES[key]||{}).music)),tk=isF?(name==='OLD TITLE THEME 75'?TRACKS.snow:TRACKS.boss):(TRACKS[key]||TRACKS.snow),id=name?('f:'+name):('s:'+trackId(tk));
 if(id===curId&&(curEl||tr))return;
 stopCur();curId=id;if(muted)return;
 if(name)startFile(name,tk,key==='boss'||isF);else synth(tk)}
function setMuted(m){muted=!!m;if(ambEl){ambEl.muted=muted;if(!muted&&ambEl.paused){var p2=ambEl.play();if(p2&&p2.catch)p2.catch(function(){})}fadeEl(ambEl,muted?0:ambGain*vol.sfx*.55,400)}if(muted)ride(-1);if(master)master.gain.value=muted?0:.8;Object.keys(pool).forEach(function(k){pool[k].muted=muted});
 if(muted){stopCur()}else if(wantKey&&!curEl&&!tr){var k=wantKey;curId='';play(k)}}
function duck(on){duckOn=!!on;if(musicBus&&ctx)musicBus.gain.setTargetAtTime(on?vol.music*.35:vol.music,ctx.currentTime,.1);if(curEl)fadeEl(curEl,vt(),250)}
/* 音乐 / 音效音量分开调：kind='music'|'sfx'，v 为 0~1 */
function setVolume(kind,v){if(kind!=='music'&&kind!=='sfx')return;vol[kind]=Math.max(0,Math.min(1,v));
 if(kind==='music'){if(musicBus&&ctx)musicBus.gain.setTargetAtTime(duckOn?vol.music*.35:vol.music,ctx.currentTime,.05);if(curEl)fadeEl(curEl,vt(),120)}
 else{if(sfxBus&&ctx)sfxBus.gain.setTargetAtTime(vol.sfx,ctx.currentTime,.05);if(ambEl&&!muted)fadeEl(ambEl,ambGain*vol.sfx*.55,200)}}
function getVolume(kind){return vol[kind]}
return {setVolume:setVolume,getVolume:getVolume,init:init,sfx:sfx,step:step,ride:ride,play:play,stop:function(){stopAll()},setMuted:setMuted,isMuted:function(){return muted},duck:duck,current:function(){return curId}}
})();
