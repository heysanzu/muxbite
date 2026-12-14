var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
function ago(iso){var m=Math.round((Date.now()-new Date(iso))/60000);if(isNaN(m))return '';if(m<60)return Math.max(1,m)+' min ago';var h=Math.round(m/60);if(h<24)return h+' h ago';var d=Math.round(h/24);return d+(d===1?' day ago':' days ago')}
var ARR='<svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg>',SIG='';
function load(first){
 fetch('data/headlines.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
  var items=(d&&d.items)||[],sig=items.map(function(i){return i.link}).join('|');
  if(!items.length){$('empty').hidden=false;$('empty').textContent='Headlines are on their way. Check back soon.';return}
  $('upd').textContent=d.updated?'Updated '+ago(d.updated):'';
  if(sig===SIG)return;SIG=sig;$('empty').hidden=true;
  $('hl').innerHTML=items.map(function(i,n){return '<li style="--i:'+n+'"><div class="tx"><span class="t">'+esc(i.title)+'</span><span class="m">'+esc(i.source)+' · '+ago(i.date)+'</span></div><a class="go" href="'+esc(i.link)+'" target="_blank" rel="noopener nofollow" aria-label="Read on '+esc(i.source)+': '+esc(i.title)+'">Read '+ARR+'</a></li>'}).join('')
 }).catch(function(){if(first){$('empty').hidden=false;$('empty').textContent='Couldn’t load the headlines. Please refresh.'}})}
load(true);
// always fresh: check again when the tab is shown again and every 10 minutes
document.addEventListener('visibilitychange',function(){if(!document.hidden)load(false)});
window.addEventListener('pageshow',function(e){if(e.persisted)load(false)});
setInterval(function(){if(!document.hidden)load(false)},600000);
