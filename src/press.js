var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
document.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=function(){var v=b.dataset.copy;
 try{navigator.clipboard.writeText(v).then(function(){toast('Copied')},function(){toast(v)})}catch(e){toast(v)}}});
