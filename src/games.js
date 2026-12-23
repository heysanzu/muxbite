var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
function vib(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n)}
function css(n){return getComputedStyle(root).getPropertyValue(n).trim()||'#888'}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
/* shared canvas overlay message */
function cmsg(cx,W,H,a,b){var bg=css('--bg'),ink=css('--ink'),mut=css('--mut');cx.globalAlpha=.88;cx.fillStyle=bg;cx.fillRect(0,0,W,H);cx.globalAlpha=1;cx.textAlign='center';
 cx.fillStyle=ink;cx.font="400 30px Magneto,'Racing Sans One',Impact,sans-serif";cx.fillText(a,W/2,H/2-8);
 cx.fillStyle=mut;cx.font="500 14px 'Product Sans','Google Sans',Roboto,sans-serif";cx.fillText(b,W/2,H/2+20)}

/* =============== Aim Trainer =============== */
var field=$('field'),amsg=$('aimmsg'),aimOn=false,hits=0,shots=0,tl=30,tmr=null,aimBest=+ls('mb-aim')||0;
if(aimBest)$('a-best').textContent=aimBest;
function aimUI(){$('a-score').textContent=hits;$('a-time').textContent=tl+'s';$('a-acc').textContent=shots?Math.round(hits/shots*100)+'%':'—';$('bar').firstChild.style.transform='scaleX('+(tl/30)+')'}
function spawn(){var o=field.querySelector('.tgt');if(o)o.remove();
 var s=Math.max(30,70-hits*1.4),w=field.clientWidth,h=field.clientHeight,t=document.createElement('div');
 t.className='tgt';t.style.cssText='width:'+s+'px;height:'+s+'px;left:'+Math.random()*(w-s)+'px;top:'+Math.random()*(h-s)+'px';
 t.onpointerdown=function(e){e.stopPropagation();if(!aimOn)return;hits++;shots++;vib(6);field.classList.add('hit');setTimeout(function(){field.classList.remove('hit')},90);aimUI();spawn()};
 field.appendChild(t)}
function stopAim(){aimOn=false;clearInterval(tmr);var o=field.querySelector('.tgt');if(o)o.remove();hits=0;shots=0;tl=30;aimUI();amsg.style.display='flex';amsg.innerHTML='<b>Aim Trainer</b><span>Hit as many targets as you can in 30 seconds. They get smaller as you score.</span><em>Tap to start</em>'}
function endAim(){aimOn=false;clearInterval(tmr);var o=field.querySelector('.tgt');if(o)o.remove();
 var acc=shots?Math.round(hits/shots*100):0,nb=hits>aimBest;
 amsg.style.display='flex';amsg.innerHTML='<b>Score '+hits+'</b><span>'+acc+'% accuracy'+(nb?' · New best!':'')+'</span><em>Play again</em>';
 if(nb){aimBest=hits;ls('mb-aim',hits);$('a-best').textContent=hits;toast('New best: '+hits)}}
function startAim(){hits=0;shots=0;tl=30;aimOn=true;amsg.style.display='none';aimUI();spawn();tmr=setInterval(function(){tl--;aimUI();if(tl<=0)endAim()},1000)}
field.onpointerdown=function(){if(!aimOn){startAim();return}shots++;aimUI()};

/* =============== Car Race =============== */
var cv=$('race'),cx=cv.getContext('2d'),W=300,H=400,LW=100,rOn=false,lane=1,px=150,cars=[],dist=0,spd=4,off=0,spawnT=0,last=0,raf=0,rBest=+ls('mb-race')||0;
if(rBest)$('r-best').textContent=rBest+' m';
function car(x,y,c,bg){cx.fillStyle=c;cx.fillRect(x-14,y-24,28,48);cx.fillRect(x-18,y-18,4,12);cx.fillRect(x+14,y-18,4,12);cx.fillRect(x-18,y+8,4,12);cx.fillRect(x+14,y+8,4,12);cx.fillStyle=bg;cx.fillRect(x-10,y-12,20,10);cx.fillRect(x-10,y+8,20,6)}
function rdraw(){var bg=css('--bg'),ink=css('--ink'),mut=css('--mut');cx.fillStyle=bg;cx.fillRect(0,0,W,H);cx.fillStyle=mut;
 for(var i=1;i<3;i++)for(var y=-40+off%40;y<H;y+=40)cx.fillRect(i*LW-2,y,4,20);
 cars.forEach(function(c){car(c.x,c.y,mut,bg)});car(px,H-60,ink,bg)}
function rui(){$('r-score').textContent=Math.floor(dist)+' m';$('r-spd').textContent=(spd/4).toFixed(1)+'x'}
function stopRace(){rOn=false;cancelAnimationFrame(raf);cars=[];dist=0;spd=4;lane=1;px=150;rdraw();rui();cmsg(cx,W,H,'Car Race','Dodge traffic · tap to start')}
function rEnd(){rOn=false;cancelAnimationFrame(raf);rdraw();var d=Math.floor(dist),nb=d>rBest;vib(40);cmsg(cx,W,H,'Crashed!',d+' m · tap to race again');
 if(nb){rBest=d;ls('mb-race',d);$('r-best').textContent=d+' m';toast('New best: '+d+' m')}rui()}
function rloop(t){if(!rOn)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;var k=dt*60;
 px+=((lane+.5)*LW-px)*Math.min(1,.3*k);spd=Math.min(14,4+dist/500);off+=spd*k;dist+=spd/8*k;
 spawnT-=spd*k;if(spawnT<=0){cars.push({x:(rnd(3)+.5)*LW,y:-40});spawnT=Math.max(150,320-dist/6)*(.7+Math.random()*.6)}
 for(var i=cars.length-1;i>=0;i--){var c=cars[i];c.y+=spd*k;if(c.y>H+50){cars.splice(i,1);continue}
  if(Math.abs(c.x-px)<30&&Math.abs(c.y-(H-60))<46){rEnd();return}}
 rdraw();rui();raf=requestAnimationFrame(rloop)}
function startRace(){cars=[];dist=0;spd=4;off=0;spawnT=200;lane=1;px=150;rOn=true;last=0;rui();raf=requestAnimationFrame(rloop)}
cv.onpointerdown=function(e){if(!rOn){startRace();return}var r=cv.getBoundingClientRect();lane=e.clientX-r.left<r.width/2?Math.max(0,lane-1):Math.min(2,lane+1);vib(5)};

/* =============== Snake =============== */
var sc=$('snake'),sx=sc.getContext('2d'),SG=15,SC=20,sb=[],sdir=[1,0],snext=[1,0],sfood=[0,0],sOn=false,sScore=0,sLast=0,sRaf=0,sBest=+ls('mb-snake')||0;
if(sBest)$('s-best').textContent=sBest;
function sFood(){do{sfood=[rnd(SG),rnd(SG)]}while(sb.some(function(b){return b[0]===sfood[0]&&b[1]===sfood[1]}))}
function sDraw(){var bg=css('--bg'),ink=css('--ink'),g=css('--g'),ln=css('--line');sx.fillStyle=bg;sx.fillRect(0,0,300,300);
 sx.fillStyle=ln;for(var i=0;i<SG;i++)for(var j=0;j<SG;j++)sx.fillRect(i*SC+9,j*SC+9,2,2);
 sx.fillStyle=g;sx.beginPath();sx.arc(sfood[0]*SC+10,sfood[1]*SC+10,7,0,7);sx.fill();
 sb.forEach(function(b,i){sx.fillStyle=ink;var p=i?2:1;sx.beginPath();sx.roundRect?sx.roundRect(b[0]*SC+p,b[1]*SC+p,SC-2*p,SC-2*p,5):sx.rect(b[0]*SC+p,b[1]*SC+p,SC-2*p,SC-2*p);sx.fill()})}
function sUI(){$('s-score').textContent=sScore}
function stopSnake(){sOn=false;cancelAnimationFrame(sRaf);sb=[[7,7],[6,7],[5,7]];sdir=[1,0];snext=[1,0];sScore=0;sFood();sUI();sDraw();cmsg(sx,300,300,'Snake','Swipe or use arrows · tap to start')}
function sEnd(){sOn=false;cancelAnimationFrame(sRaf);sDraw();var nb=sScore>sBest;vib(40);cmsg(sx,300,300,'Game over','Score '+sScore+' · tap to play again');
 if(nb){sBest=sScore;ls('mb-snake',sScore);$('s-best').textContent=sScore;toast('New best: '+sScore)}}
function sStep(){var h=[sb[0][0]+snext[0],sb[0][1]+snext[1]];sdir=snext;
 if(h[0]<0||h[1]<0||h[0]>=SG||h[1]>=SG||sb.some(function(b){return b[0]===h[0]&&b[1]===h[1]})){sEnd();return false}
 sb.unshift(h);if(h[0]===sfood[0]&&h[1]===sfood[1]){sScore++;vib(8);sUI();sFood()}else sb.pop();return true}
function sLoop(t){if(!sOn)return;if(t-sLast>=Math.max(70,150-sScore*4)){sLast=t;if(!sStep())return}sDraw();sRaf=requestAnimationFrame(sLoop)}
function sStart(){stopSnake();sOn=true;sLast=0;sRaf=requestAnimationFrame(sLoop)}
function sTurn(dx,dy){if(dx===-sdir[0]&&dy===-sdir[1])return;snext=[dx,dy]}
var sx0=0,sy0=0;
sc.onpointerdown=function(e){if(!sOn){sStart();return}sx0=e.clientX;sy0=e.clientY};
sc.onpointerup=function(e){if(!sOn)return;var dx=e.clientX-sx0,dy=e.clientY-sy0;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;Math.abs(dx)>Math.abs(dy)?sTurn(dx>0?1:-1,0):sTurn(0,dy>0?1:-1)};
document.querySelectorAll('#dpad button').forEach(function(b){b.onpointerdown=function(e){e.preventDefault();var d=b.dataset.d;if(!sOn){sStart()}sTurn(d==='l'?-1:d==='r'?1:0,d==='u'?-1:d==='d'?1:0)}});

/* =============== Flappy M =============== */
var fc=$('flappy'),fx=fc.getContext('2d'),fy=200,fvy=0,pipes=[],fOn=false,fScore=0,fLast=0,fRaf=0,fSpawn=0,fBest=+ls('mb-flappy')||0;
if(fBest)$('f-best').textContent=fBest;
function fDraw(){var bg=css('--bg'),ink=css('--ink'),g=css('--g');fx.fillStyle=bg;fx.fillRect(0,0,300,400);fx.fillStyle=g;
 pipes.forEach(function(p){fx.fillRect(p.x,0,50,p.gy-60);fx.fillRect(p.x,p.gy+60,50,400-p.gy-60)});
 fx.fillStyle=ink;fx.beginPath();fx.arc(90,fy,14,0,7);fx.fill();fx.fillStyle=bg;fx.textAlign='center';fx.font="400 15px Magneto,'Racing Sans One',Impact,sans-serif";fx.fillText('M',90,fy+5);
 fx.fillStyle=ink;fx.font="500 26px 'Product Sans',Roboto,sans-serif";fx.fillText(fScore,150,44)}
function stopFlappy(){fOn=false;cancelAnimationFrame(fRaf);fy=200;fvy=0;pipes=[];fScore=0;$('f-score').textContent=0;fDraw();cmsg(fx,300,400,'Flappy M','Tap or Space to flap')}
function fEnd(){fOn=false;cancelAnimationFrame(fRaf);fDraw();var nb=fScore>fBest;vib(40);cmsg(fx,300,400,'Game over','Score '+fScore+' · tap to retry');
 if(nb){fBest=fScore;ls('mb-flappy',fScore);$('f-best').textContent=fScore;toast('New best: '+fScore)}}
function fLoop(t){if(!fOn)return;var dt=Math.min(.05,(t-fLast)/1000||.016);fLast=t;var k=dt*60;
 fvy+=.38*k;fy+=fvy*k;fSpawn-=2.6*k;
 if(fSpawn<=0){pipes.push({x:300,gy:110+rnd(180),s:false});fSpawn=150}
 for(var i=pipes.length-1;i>=0;i--){var p=pipes[i];p.x-=2.6*k;if(p.x<-60){pipes.splice(i,1);continue}
  if(!p.s&&p.x+50<90){p.s=true;fScore++;vib(6);$('f-score').textContent=fScore}
  if(90+13>p.x&&90-13<p.x+50&&(fy-13<p.gy-60||fy+13>p.gy+60)){fEnd();return}}
 if(fy>400-13||fy<13){fEnd();return}
 fDraw();fRaf=requestAnimationFrame(fLoop)}
function fFlap(){if(!fOn){stopFlappy();fOn=true;fLast=0;fSpawn=60;fvy=-6.2;fRaf=requestAnimationFrame(fLoop);return}fvy=-6.2;vib(4)}
fc.onpointerdown=function(e){e.preventDefault();fFlap()};

/* =============== Memory Match =============== */
var FACES=['<circle cx="12" cy="12" r="7" fill="currentColor"/>','<rect x="5" y="5" width="14" height="14" rx="3" fill="currentColor"/>','<path d="M12 4l9 16H3z" fill="currentColor"/>','<path d="M12 3l8 9-8 9-8-9z" fill="currentColor"/>','<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="3.5"/>','<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" fill="currentColor"/>','<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>','<path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>'],
 FCOL=['var(--g)','var(--b)','var(--a)','var(--ink)','var(--b)','var(--g)','var(--ink)','var(--a)'],
 mOpen=[],mMoves=0,mMatched=0,mT0=0,mTick=null,mLock=false,mBest=+ls('mb-memory')||0;
if(mBest)$('m-best').textContent=mBest+' moves';
function mTime(){return mT0?Math.round((Date.now()-mT0)/1000):0}
function stopMemory(){clearInterval(mTick);mOpen=[];mMoves=0;mMatched=0;mT0=0;mLock=false;$('m-moves').textContent=0;$('m-time').textContent='0s';
 var deck=[];FACES.forEach(function(f,i){deck.push(i,i)});for(var i=deck.length-1;i>0;i--){var j=rnd(i+1),t=deck[i];deck[i]=deck[j];deck[j]=t}
 $('mgrid').innerHTML=deck.map(function(f,n){return '<button class="mc" data-f="'+f+'" aria-label="Card '+(n+1)+'"><span class="in"><span class="fr"></span><span class="bk"><svg viewBox="0 0 24 24" style="color:'+FCOL[f]+'">'+FACES[f]+'</svg></span></span></button>'}).join('');
 document.querySelectorAll('.mc').forEach(function(c){c.onclick=function(){mFlip(c)}})}
function mFlip(c){if(mLock||c.classList.contains('open')||c.classList.contains('done'))return;
 if(!mT0){mT0=Date.now();mTick=setInterval(function(){$('m-time').textContent=mTime()+'s'},500)}
 c.classList.add('open');mOpen.push(c);vib(4);
 if(mOpen.length===2){mMoves++;$('m-moves').textContent=mMoves;var a=mOpen[0],b=mOpen[1];
  if(a.dataset.f===b.dataset.f){a.classList.replace('open','done');b.classList.replace('open','done');mOpen=[];mMatched++;vib(10);
   if(mMatched===FACES.length){clearInterval(mTick);$('m-time').textContent=mTime()+'s';var nb=!mBest||mMoves<mBest;toast(nb?'New best: '+mMoves+' moves':'Cleared in '+mMoves+' moves');
    if(nb){mBest=mMoves;ls('mb-memory',mMoves);$('m-best').textContent=mMoves+' moves'}}}
  else{mLock=true;setTimeout(function(){a.classList.remove('open');b.classList.remove('open');mOpen=[];mLock=false},750)}}}
$('m-new').onclick=stopMemory;

/* =============== Code Typer =============== */
var SNIPS=['const score = hits * 10;','for (let i = 0; i < 5; i++) { play(); }','def clutch(player): return player.aim > 90','git commit -m "rep what you build"','console.log("Create without limits");','if (health < 20) { heal(); }','let squad = ["x", "y", "z"];','function rush(a, b) { return a + b; }'],
 tsn=$('tsn'),tin=$('tin'),tSnip='',tT0=0,tTick=null,tDone=false,tBest=+ls('mb-typer')||0,tLast=-1;
if(tBest)$('t-best').textContent=tBest+' wpm';
function tRender(){var v=tin.value,h='';for(var i=0;i<tSnip.length;i++){var c=tSnip[i].replace(/&/g,'&amp;').replace(/</g,'&lt;');
  if(i<v.length)h+='<span class="'+(v[i]===tSnip[i]?'ok':'no')+'">'+c+'</span>';else if(i===v.length)h+='<span class="td cur">'+c+'</span>';else h+='<span class="td">'+c+'</span>'}tsn.innerHTML=h}
function tStats(){var v=tin.value,ok=0;for(var i=0;i<v.length;i++)if(v[i]===tSnip[i])ok++;var s=Math.max(1,(Date.now()-tT0)/1000);
 $('t-wpm').textContent=Math.round(ok/5/(s/60))+' wpm';$('t-acc').textContent=v.length?Math.round(ok/v.length*100)+'%':'—';$('t-time').textContent=Math.round(s)+'s';return Math.round(ok/5/(s/60))}
function stopTyper(){clearInterval(tTick);tT0=0;tDone=false;var n;do{n=rnd(SNIPS.length)}while(n===tLast&&SNIPS.length>1);tLast=n;tSnip=SNIPS[n];tin.value='';tin.disabled=false;
 $('t-wpm').textContent='0 wpm';$('t-acc').textContent='—';$('t-time').textContent='0s';tRender()}
tin.oninput=function(){if(tDone)return;if(!tT0){tT0=Date.now();tTick=setInterval(tStats,300)}
 if(tin.value.length>tSnip.length)tin.value=tin.value.slice(0,tSnip.length);tRender();var w=tStats();
 if(tin.value.length===tSnip.length){tDone=true;clearInterval(tTick);tin.disabled=true;vib(20);var nb=w>tBest;toast(nb?'New best: '+w+' wpm':'Finished: '+w+' wpm');if(nb){tBest=w;ls('mb-typer',w);$('t-best').textContent=w+' wpm'}}};
tin.onpaste=function(e){e.preventDefault()};
$('t-new').onclick=function(){stopTyper();tin.focus()};

/* =============== Library (app-store style cards) =============== */
var ICONS={target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',car:'<rect x="6" y="3" width="12" height="18" rx="4"/><path d="M6 9h12M6 15h12"/>',snake:'<path d="M5 19h8a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h9"/><circle cx="18" cy="3.5" r=".6" fill="currentColor"/>',bird:'<path d="M3 13c3-6 9-8 13-5l5 1-4 2c-1 4-5 7-10 6z"/><circle cx="15" cy="9.5" r=".8" fill="currentColor"/>',cards:'<rect x="3" y="4" width="8" height="10" rx="2"/><rect x="13" y="10" width="8" height="10" rx="2"/>',code:'<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'};
var REG=[
 {id:'aim',name:'Aim Trainer',cat:'Reflex',icon:'target',c:'var(--g)',input:'Mouse · Touch',desc:'Hit as many targets as you can in 30 seconds. They shrink as you score.',best:function(){return aimBest?'Best '+aimBest:''},stop:stopAim},
 {id:'race',name:'Car Race',cat:'Arcade',icon:'car',c:'var(--b)',input:'Keys · Touch',desc:'Dodge the traffic across three lanes while the speed keeps rising.',best:function(){return rBest?'Best '+rBest+' m':''},stop:stopRace},
 {id:'snake',name:'Snake',cat:'Arcade',icon:'snake',c:'var(--a)',input:'Keys · Swipe',desc:'The classic. Eat, grow and don’t hit the walls or your own tail.',best:function(){return sBest?'Best '+sBest:''},stop:stopSnake},
 {id:'flappy',name:'Flappy M',cat:'Arcade',icon:'bird',c:'var(--ink)',input:'Tap · Space',desc:'Tap to flap and fly through the gaps. Simple to learn, hard to master.',best:function(){return fBest?'Best '+fBest:''},stop:stopFlappy},
 {id:'memory',name:'Memory Match',cat:'Puzzle',icon:'cards',c:'var(--g)',input:'Tap · Click',desc:'Flip the cards and match all the pairs in as few moves as you can.',best:function(){return mBest?'Best '+mBest+' moves':''},stop:stopMemory},
 {id:'type',name:'Code Typer',cat:'Dev',icon:'code',c:'var(--b)',input:'Keyboard',desc:'Type real code snippets as fast and cleanly as you can. See your speed.',best:function(){return tBest?'Best '+tBest+' wpm':''},stop:stopTyper}
];
var CATS=['All','Reflex','Arcade','Puzzle','Dev'],cat='All',CUR=null;
function drawLib(){var box=$('gcards');box.innerHTML='';
 REG.filter(function(g){return cat==='All'||g.cat===cat}).forEach(function(g,i){var b=g.best(),d=document.createElement('article');d.className='gcard';d.style.cssText='--c:'+g.c+';--i:'+i;
  d.innerHTML='<div class="gtop"><div class="gicon"><svg viewBox="0 0 24 24">'+ICONS[g.icon]+'</svg></div><div><div class="gname">'+g.name+'</div><div class="gcat">'+g.cat+'</div></div></div><p class="gdesc">'+g.desc+'</p><div class="gmeta"><span>Free</span><span>'+g.input+'</span>'+(b?'<span class="bs">'+b+'</span>':'')+'</div><button class="btn g gplay" data-id="'+g.id+'">Play</button>';
  box.appendChild(d)});
 box.querySelectorAll('.gplay').forEach(function(b){b.onclick=function(){openGame(b.dataset.id)}})}
CATS.forEach(function(c,i){var b=document.createElement('button');b.className='ft'+(i?'':' on');b.textContent=c;b.onclick=function(){cat=c;document.querySelectorAll('#cats .ft').forEach(function(x){x.classList.toggle('on',x===b)});drawLib()};$('cats').appendChild(b)});
function openGame(id){var g=REG.filter(function(x){return x.id===id})[0];if(!g)return;if(CUR)CUR.stop();CUR=g;
 $('lib').hidden=true;$('player').hidden=false;$('ptitle').textContent=g.name;
 REG.forEach(function(x){$('g-'+x.id).hidden=x.id!==id});g.stop();history.replaceState(null,'','#'+id);scrollTo(0,0)}
function closeGame(){if(CUR){CUR.stop();CUR=null}$('player').hidden=true;$('lib').hidden=false;history.replaceState(null,'',location.pathname);drawLib()}
$('back').onclick=closeGame;
/* keyboard for whichever game is open */
addEventListener('keydown',function(e){if(!CUR)return;var k=e.key,id=CUR.id;
 if(id==='race'){if(!rOn){if(k===' '||k==='Enter'){e.preventDefault();startRace()}return}
  if(k==='ArrowLeft'||k==='a'||k==='A'){lane=Math.max(0,lane-1);e.preventDefault()}else if(k==='ArrowRight'||k==='d'||k==='D'){lane=Math.min(2,lane+1);e.preventDefault()}else if(k.indexOf('Arrow')===0||k===' ')e.preventDefault()}
 else if(id==='snake'){var m={ArrowLeft:[-1,0],a:[-1,0],A:[-1,0],ArrowRight:[1,0],d:[1,0],D:[1,0],ArrowUp:[0,-1],w:[0,-1],W:[0,-1],ArrowDown:[0,1],s:[0,1],S:[0,1]}[k];
  if(m){e.preventDefault();if(!sOn)sStart();sTurn(m[0],m[1])}else if(!sOn&&(k===' '||k==='Enter')){e.preventDefault();sStart()}}
 else if(id==='flappy'&&(k===' '||k==='ArrowUp'||k==='w'||k==='W')){e.preventDefault();fFlap()}});
document.addEventListener('visibilitychange',function(){if(document.hidden&&CUR&&(rOn||sOn||fOn))CUR.stop()});
drawLib();
var hid=(location.hash||'').slice(1);if(hid)openGame(hid);
addEventListener('hashchange',function(){var h=(location.hash||'').slice(1);if(h)openGame(h);else if(CUR)closeGame()});
