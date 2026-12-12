var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};

var PAGE=6,shown=PAGE,fTag='All',fMonth='All',ALL=[];
var ORDER=['Releases','Awards','Updates','Hardware','Quick hits'],COL={Releases:'var(--g)',Awards:'var(--a)',Updates:'var(--b)',Hardware:'var(--b)','Quick hits':'var(--ink)'};
function todayStr(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function fmt(d){return new Date(d+'T00:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}
function monthOf(d){return new Date(d+'T00:00:00').toLocaleDateString('en-US',{year:'numeric',month:'long'})}
function mins(a){return Math.max(1,Math.round(a.paragraphs.join(' ').split(/\s+/).length/200))}
function cardHtml(a){
 var src=(a.sources||[]).map(function(s){return '<a href="'+esc(s[1])+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join(' · ');
 return '<article class="art" id="'+esc(a.id)+'" data-tag="'+esc(a.tag)+'" style="--ac:'+(COL[a.tag]||'var(--ink)')+'">'+
 '<div class="am"><span class="tg">'+esc(a.tag)+'</span><time datetime="'+a.date+'">'+fmt(a.date)+'</time><span>'+mins(a)+' min read</span></div>'+
 '<h2><a href="#'+esc(a.id)+'">'+esc(a.title)+'</a></h2>'+a.paragraphs.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+
 (a.take?'<p class="take"><b>Muxbite take:</b> '+esc(a.take)+'</p>':'')+
 (src?'<p class="src">Sources: '+src+'</p>':'')+
 '<button class="ib share" data-id="'+esc(a.id)+'" aria-label="Copy link to this article">Copy link</button></article>'}
function visible(){return ALL.filter(function(a){return (fTag==='All'||a.tag===fTag)&&(fMonth==='All'||monthOf(a.date)===fMonth)})}
function render(){
 var v=visible(),box=$('alist');
 box.innerHTML=v.slice(0,shown).map(cardHtml).join('');
 $('empty').hidden=v.length>0;$('more').hidden=v.length<=shown;
 if(v.length>shown)$('more').textContent='Load more ('+(v.length-shown)+')';
 box.querySelectorAll('.share').forEach(function(b){b.onclick=function(){
  var u=location.origin+location.pathname+'#'+b.dataset.id;
  if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){})}
  else{try{navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){toast(u)})}catch(e){toast(u)}}}})}
function buildFilters(){
 var tags=['All'].concat(ORDER.filter(function(t){return ALL.some(function(a){return a.tag===t})}));
 var c=$('achips');c.innerHTML='';
 tags.forEach(function(t,i){var n=t==='All'?ALL.length:ALL.filter(function(a){return a.tag===t}).length,b=document.createElement('button');
  b.className='ft'+(t===fTag?' on':'');b.dataset.t=t;b.innerHTML=esc(t)+'<span class="n">'+n+'</span>';
  b.onclick=function(){fTag=t;shown=PAGE;c.querySelectorAll('.ft').forEach(function(x){x.classList.toggle('on',x===b)});render()};c.appendChild(b)});
 var months=[];ALL.forEach(function(a){var m=monthOf(a.date);if(months.indexOf(m)<0)months.push(m)});
 if(months.length>1){var s=$('amonth');s.innerHTML='<option>All</option>'+months.map(function(m){return '<option>'+esc(m)+'</option>'}).join('');
  s.options[0].textContent='All dates';s.options[0].value='All';if(months.indexOf(fMonth)<0)fMonth='All';s.value=fMonth;s.onchange=function(){fMonth=s.value;shown=PAGE;render()};$('mf').hidden=false}}
function addSchema(){
 var ld={'@context':'https://schema.org','@type':'Blog',name:'Muxbite Articles',url:'https://muxbite.com/articles.html',publisher:{'@type':'Person',name:'Muxbite'},
  blogPost:ALL.map(function(a){return {'@type':'BlogPosting',headline:a.title,datePublished:a.date,author:{'@type':'Person',name:'Muxbite'},url:'https://muxbite.com/articles.html#'+a.id}})};
 var s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(ld);document.head.appendChild(s)}
var SIG='';
function loadArticles(first){
 fetch('data/articles.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(list){
  var t=todayStr(),next=list.map(function(a,i){a._i=i;return a}).filter(function(a){return a.date<=t}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:a._i-b._i}),
   sig=next.map(function(a){return a.id+a.date+a.title}).join('|');
  if(!first&&sig===SIG)return;
  SIG=sig;ALL=next;
  if(fTag!=='All'&&!ALL.some(function(a){return a.tag===fTag}))fTag='All';
  var id=decodeURIComponent((location.hash||'').slice(1));if(first&&id&&ALL.some(function(a){return a.id===id}))shown=ALL.length;
  buildFilters();render();
  if(first){addSchema();if(id){var el=document.getElementById(id);if(el)setTimeout(function(){el.scrollIntoView()},50)}}
 }).catch(function(){if(first)$('alist').innerHTML='<p class="empty">Couldn’t load the articles. Please refresh.</p>'})}
$('more').onclick=function(){shown+=PAGE;render()};
loadArticles(true);
// always fresh: check again when the tab is shown again and every 10 minutes
document.addEventListener('visibilitychange',function(){if(!document.hidden)loadArticles(false)});
window.addEventListener('pageshow',function(e){if(e.persisted)loadArticles(false)});
setInterval(function(){if(!document.hidden)loadArticles(false)},600000);

// trending headlines (filled by the daily job; section stays hidden until there are some)
function ago(iso){var m=Math.round((Date.now()-new Date(iso))/60000);if(isNaN(m))return '';if(m<60)return Math.max(1,m)+' min ago';var h=Math.round(m/60);if(h<24)return h+' h ago';var d=Math.round(h/24);return d+(d===1?' day ago':' days ago')}
fetch('data/headlines.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(d){
 var items=(d&&d.items||[]).slice(0,10);if(!items.length)return;
 $('hl').innerHTML=items.map(function(i){return '<li><a href="'+esc(i.link)+'" target="_blank" rel="noopener nofollow"><span class="t">'+esc(i.title)+'</span><span class="m">'+esc(i.source)+' · '+ago(i.date)+'</span></a></li>'}).join('');
 $('hlnote').textContent='Headlines from gaming sites, refreshed every morning. Each link goes to the original publisher.';
 $('hlsec').hidden=false}).catch(function(){});
