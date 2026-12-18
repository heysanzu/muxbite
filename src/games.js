var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
function vib(n){try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}}

/* ---------- tabs ---------- */
function showGame(g){stopAim();stopRace();
 document.querySelectorAll('.gtabs .ft').forEach(function(b){var on=b.dataset.g===g;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 $('g-aim').hidden=g!=='aim';$('g-race').hidden=g!=='race';history.replaceState(null,'','#'+g)}
document.querySelectorAll('.gtabs .ft').forEach(function(b){b.onclick=function(){showGame(b.dataset.g)}});

/* ---------- Aim Trainer ---------- */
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
function startAim(){hits=0;shots=0;tl=30;aimOn=true;amsg.style.display='none';aimUI();spawn();
 tmr=setInterval(function(){tl--;aimUI();if(tl<=0)endAim()},1000)}
field.onpointerdown=function(){if(!aimOn){startAim();return}shots++;aimUI()};
aimUI();

/* ---------- Car Race ---------- */
var cv=$('race'),cx=cv.getContext('2d'),W=300,H=400,LW=100,rOn=false,lane=1,px=150,cars=[],dist=0,spd=4,off=0,spawnT=0,last=0,raf=0,rBest=+ls('mb-race')||0;
if(rBest)$('r-best').textContent=rBest+' m';
function css(n){return getComputedStyle(root).getPropertyValue(n).trim()||'#888'}
function car(x,y,c,bg){cx.fillStyle=c;cx.fillRect(x-14,y-24,28,48);cx.fillRect(x-18,y-18,4,12);cx.fillRect(x+14,y-18,4,12);cx.fillRect(x-18,y+8,4,12);cx.fillRect(x+14,y+8,4,12);cx.fillStyle=bg;cx.fillRect(x-10,y-12,20,10);cx.fillRect(x-10,y+8,20,6)}
function rdraw(){var bg=css('--bg'),ink=css('--ink'),mut=css('--mut');cx.fillStyle=bg;cx.fillRect(0,0,W,H);cx.fillStyle=mut;
 for(var i=1;i<3;i++)for(var y=-40+off%40;y<H;y+=40)cx.fillRect(i*LW-2,y,4,20);
 cars.forEach(function(c){car(c.x,c.y,mut,bg)});car(px,H-60,ink,bg)}
function rmsg(a,b){var bg=css('--bg'),ink=css('--ink'),mut=css('--mut');cx.globalAlpha=.88;cx.fillStyle=bg;cx.fillRect(0,0,W,H);cx.globalAlpha=1;cx.textAlign='center';
 cx.fillStyle=ink;cx.font="400 30px Magneto,'Racing Sans One',Impact,sans-serif";cx.fillText(a,W/2,H/2-8);
 cx.fillStyle=mut;cx.font="500 14px 'Product Sans','Google Sans',Roboto,sans-serif";cx.fillText(b,W/2,H/2+20)}
function rui(){$('r-score').textContent=Math.floor(dist)+' m';$('r-spd').textContent=(spd/4).toFixed(1)+'x'}
function stopRace(){rOn=false;cancelAnimationFrame(raf);cars=[];dist=0;spd=4;lane=1;px=150;rdraw();rui();rmsg('Car Race','Dodge traffic · tap to start')}
function rEnd(){rOn=false;cancelAnimationFrame(raf);rdraw();var d=Math.floor(dist),nb=d>rBest;vib(40);
 rmsg('Crashed!',d+' m · tap to race again');
 if(nb){rBest=d;ls('mb-race',d);$('r-best').textContent=d+' m';toast('New best: '+d+' m')}rui()}
function rloop(t){if(!rOn)return;var dt=Math.min(.05,(t-last)/1000||.016);last=t;var k=dt*60;
 px+=((lane+.5)*LW-px)*Math.min(1,.3*k);spd=Math.min(14,4+dist/500);off+=spd*k;dist+=spd/8*k;
 spawnT-=spd*k;if(spawnT<=0){cars.push({x:(Math.floor(Math.random()*3)+.5)*LW,y:-40});spawnT=Math.max(150,320-dist/6)*(.7+Math.random()*.6)}
 for(var i=cars.length-1;i>=0;i--){var c=cars[i];c.y+=spd*k;if(c.y>H+50){cars.splice(i,1);continue}
  if(Math.abs(c.x-px)<30&&Math.abs(c.y-(H-60))<46){rEnd();return}}
 rdraw();rui();raf=requestAnimationFrame(rloop)}
function startRace(){cars=[];dist=0;spd=4;off=0;spawnT=200;lane=1;px=150;rOn=true;last=0;rui();raf=requestAnimationFrame(rloop)}
cv.onpointerdown=function(e){if(!rOn){startRace();return}var r=cv.getBoundingClientRect();lane=e.clientX-r.left<r.width/2?Math.max(0,lane-1):Math.min(2,lane+1);vib(5)};
addEventListener('keydown',function(e){if($('g-race').hidden)return;var k=e.key;
 if(!rOn){if(k===' '||k==='Enter'){e.preventDefault();startRace()}return}
 if(k==='ArrowLeft'||k==='a'||k==='A'){lane=Math.max(0,lane-1);e.preventDefault()}
 else if(k==='ArrowRight'||k==='d'||k==='D'){lane=Math.min(2,lane+1);e.preventDefault()}
 else if(k==='ArrowUp'||k==='ArrowDown'||k===' ')e.preventDefault()});
document.addEventListener('visibilitychange',function(){if(document.hidden&&rOn)rEnd()});
stopRace();
if(location.hash==='#race')showGame('race');
