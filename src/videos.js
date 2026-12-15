var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
function ago(iso){var m=Math.round((Date.now()-new Date(iso))/60000);if(isNaN(m))return '';if(m<60)return Math.max(1,m)+' min ago';var h=Math.round(m/60);if(h<24)return h+' h ago';var d=Math.round(h/24);if(d<30)return d+(d===1?' day ago':' days ago');var mo=Math.round(d/30);return mo+(mo===1?' month ago':' months ago')}
var PAGE=12,shown=PAGE,ITEMS=[],ARR='<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',SIG='';
function load(first){
 fetch('data/videos.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
  var items=(d&&d.items)||[],sig=items.map(function(i){return i.id}).join('|');
  if(!items.length){$('fb').hidden=false;$('vg').innerHTML='';return}
  $('fb').hidden=true;$('upd').textContent=d.updated?'Updated '+ago(d.updated):'';
  if(sig===SIG)return;SIG=sig;ITEMS=items;draw()
 }).catch(function(){if(first)$('fb').hidden=false})}
function draw(){
 $('vg').innerHTML=ITEMS.slice(0,shown).map(function(v,n){return '<article class="vc" style="--i:'+(n%PAGE)+'"><a class="th" href="'+esc(v.link)+'" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="'+esc(v.thumb)+'" alt="" loading="lazy"></a><span class="t">'+esc(v.title)+'</span><div class="row2"><span class="m">'+ago(v.date)+'</span><a class="go" href="'+esc(v.link)+'" target="_blank" rel="noopener" aria-label="Watch: '+esc(v.title)+'">Watch '+ARR+'</a></div></article>'}).join('');
 var left=ITEMS.length-shown;$('more').hidden=left<=0;if(left>0)$('more').textContent='Load more ('+left+')'}
$('more').onclick=function(){shown+=PAGE;draw()};
load(true);
document.addEventListener('visibilitychange',function(){if(!document.hidden)load(false)});
window.addEventListener('pageshow',function(e){if(e.persisted)load(false)});
setInterval(function(){if(!document.hidden)load(false)},600000);
