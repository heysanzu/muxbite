var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
// filter by category
document.querySelectorAll('#achips .ft').forEach(function(b){var t=b.dataset.t,n=document.querySelectorAll(t==='All'?'.art':'.art[data-tag="'+t+'"]').length;b.insertAdjacentHTML('beforeend','<span class="n">'+n+'</span>')});
document.querySelectorAll('#achips .ft').forEach(function(b){b.onclick=function(){
 document.querySelectorAll('#achips .ft').forEach(function(x){x.classList.toggle('on',x===b)});
 var n=0;document.querySelectorAll('.art').forEach(function(a){var show=b.dataset.t==='All'||a.dataset.tag===b.dataset.t;a.classList.toggle('hide',!show);if(show)n++});
 $('empty').hidden=n>0}});
// copy link to an article
document.querySelectorAll('.share').forEach(function(b){b.onclick=function(){
 var u=location.origin+location.pathname+'#'+b.dataset.id;
 if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){})}
 else{try{navigator.clipboard.writeText(u).then(function(){toast('Link copied')},function(){toast(u)})}catch(e){toast(u)}}}});
// scroll reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.classList.remove('rv','in')},800)})},{threshold:.08});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
