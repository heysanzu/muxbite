// ✏️ EDIT CONTENT HERE
var GAMES=[['Valorant','FPS'],['Call of Duty','FPS'],['Fortnite','Battle Royale'],['PUBG','Battle Royale'],['GTA V','Open world'],['Minecraft','Sandbox'],['Roblox','Sandbox'],['Racing games','Racing']];
var HANDLES=[['Facebook','facebook','https://www.facebook.com/muxbite'],['Instagram','instagram','https://www.instagram.com/muxbite'],['X (Twitter)','x','https://x.com/muxbite'],['YouTube','youtube','https://www.youtube.com/@muxbite'],['Threads','threads','https://www.threads.net/@muxbite'],['Discord','discord','#']];
// Add img:'merch/cap.jpg' to any item below to show your photo instead of the icon
var SHOP=[{id:'cap',n:'Muxbite Cap',p:499,i:'cap',img:'assets/merch/cap.png'},{id:'tee',n:'Muxbite T-Shirt',p:699,i:'tee',img:'assets/merch/tshirt.png',s:1},{id:'hood',n:'Muxbite Hoodie',p:1499,i:'hoodie',img:'assets/merch/hoodie.png',s:1},{id:'pad',n:'Mousepad XL',p:599,i:'mousepad',img:'assets/merch/mousepad.png'},{id:'mug',n:'Muxbite Mug',p:349,i:'mug',img:'assets/merch/mug.png'},{id:'stk',n:'Sticker Pack',p:149,i:'sticker',img:'assets/merch/stickers.png'},{id:'mouse',n:'Muxbite Mouse',p:1299,i:'mouse',img:'assets/merch/mouse.png'},{id:'kbd',n:'Muxbite Keyboard',p:2499,i:'keyboard',img:'assets/merch/keyboard.png'},{id:'hp',n:'Muxbite Headphone',p:1999,i:'headphone',img:'assets/merch/headphone.png'}];
// Sample reviews: replace with real ones
var REVIEWS=[
 {q:'Clutch plays every stream. The community is the best part of the channel.',n:'Viewer'},
 {q:'Explains things in Hindi and English, so everyone can follow along.',n:'Subscriber'},
 {q:'Clear communication, quick delivery and the build worked first time.',n:'Client'},
 {q:'Professional to work with on our campaign. Would collaborate again.',n:'Brand partner'},
 {q:'Best racing runs on the internet. Instant follow.',n:'Viewer'},
 {q:'Great tech tips without the fluff.',n:'Subscriber'}
];
var FAQS=[
 ['Where can I watch your gameplay?','On YouTube at @muxbite. Other official accounts are in the Watch & follow section.'],
 ['How do I collaborate or sponsor?','Email muxbite@gmail.com or message any official @muxbite handle with your brand, goals and timeline.'],
 ['Do you take dev work?','Email muxbite@gmail.com with what you want built and your deadline, and I’ll let you know.'],
 ['How do I buy merch?','Add items to the cart. Online payments aren’t live yet, so checkout copies your order to send on any official handle.'],
 ['What do you play?','Mostly FPS, battle royale and racing games, in Hindi and English.'],
 ['How do I know an account is official?','Every official account is @muxbite and listed on this page. If it isn’t listed, it isn’t me.']
];
var ROLES=['gamer','developer','clutch merchant','bug fixer'];

var $=function(i){return document.getElementById(i)},root=document.documentElement;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1800)}
var P={cap:'<path d="M3 15c0-5 4-9 9-9s9 4 9 9z"/><path d="M3 15c-1.5 0-1 3 1.5 3H15c3 0 5-1.5 5-3M12 6v3"/>',tee:'<path d="M8 3L3 7l3 4 2-1v11h8V10l2 1 3-4-5-4c-1 2-2.5 3-4 3S9 5 8 3z"/>',hoodie:'<path d="M8 3L3 8l2.5 4L8 10.5V21h8V10.5l2.5 1.5L21 8l-5-5c-.5 2-2 3.5-4 3.5S8.5 5 8 3z"/><path d="M12 7v5M10 21v-4h4v4"/>',mug:'<path d="M5 5h11v11a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 8h2a3 3 0 0 1 0 6h-2"/>',mousepad:'<rect x="2" y="6" width="20" height="12" rx="3"/><rect x="15" y="9" width="3" height="5" rx="1.5"/>',sticker:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M4 14c4 0 6 2 6 6"/>',
youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>',x:'<path d="M4 4l16 16M20 4L4 20"/>',facebook:'<path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .5-1.5 1.5-1.5H18V3h-3a4 4 0 0 0-4 4v2.5H8V13h3v8z"/>',threads:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',discord:'<path d="M7 7c3-1.5 7-1.5 10 0 2 3 3 6.5 3 10-2 1.5-3.5 2-5 2l-1-2c-1 .3-3 .3-4 0l-1 2c-1.5 0-3-.5-5-2 0-3.5 1-7 3-10z"/><circle cx="9.5" cy="12.5" r="1" fill="currentColor"/><circle cx="14.5" cy="12.5" r="1" fill="currentColor"/>',
plus:'<path d="M12 5v14M5 12h14"/>',play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',arrow:'<path d="M7 17L17 7M8 7h9v9"/>',l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',bag:'<path d="M5 8h14l1 13H4z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',half:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',home:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',pad:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5"/><circle cx="16" cy="11.5" r=".8" fill="currentColor"/><circle cx="18" cy="13.5" r=".8" fill="currentColor"/>',dots:'<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>',vol:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>',mouse:'<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 3v7M6 10h12"/>',keyboard:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',headphone:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>'};
function I(n){return '<svg class="i" viewBox="0 0 24 24">'+(P[n]||'')+'</svg>'}
$('install').innerHTML=I('dl')+' Install';$('cartbtn').innerHTML=I('bag')+' Cart (<span id="cn">0</span>)';$('theme').innerHTML=I('half')+' Theme';
$('c1').innerHTML=I('play')+' Watch gameplay';$('c2').innerHTML=I('mail')+' Work with me';$('prev').innerHTML=I('l');$('next').innerHTML=I('r');

root.dataset.theme=ls('mb-theme2')||'light';
$('theme').onclick=function(){root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';ls('mb-theme2',root.dataset.theme)};
var ri=0,ci=0,del=false;(function tick(){var w=ROLES[ri];$('role').textContent=w.slice(0,ci);if(!del&&ci===w.length){del=true;return setTimeout(tick,1300)}if(del&&ci===0){del=false;ri=(ri+1)%ROLES.length}ci+=del?-1:1;setTimeout(tick,del?40:85)})();

var n=0,AC=['var(--g)','var(--b)','var(--a)'];
function card(h,ac){var c=document.createElement('div');c.className='card rv';c.style.cssText='--ac:'+ac+';--d:'+(n++%6);c.innerHTML=h;return c}
var tk='';for(var j=0;j<2;j++)tk+='<span>&nbsp;Gaming / Code / Clutch / Build / Repeat /&nbsp;</span>';$('tk').innerHTML=tk+tk;
GAMES.forEach(function(g,i){var a=document.createElement('a');a.className='row rv';a.style.setProperty('--d',i);a.href='https://www.youtube.com/@muxbite';a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Watch '+g[0]+' on YouTube');a.innerHTML='<b>'+g[0]+'</b><span class="gn">'+g[1]+'</span><span class="w">'+I('arrow')+'</span>';$('rows').appendChild(a)});
HANDLES.forEach(function(h,i){var a=card(I(h[1])+'<span><b>'+h[0]+'</b><small>@muxbite</small></span>',AC[i%3]);var l=document.createElement('a');l.className='card hc rv';l.style.cssText='--ac:'+AC[i%3]+';--d:'+i;l.href=h[2];if(h[2]!=='#'){l.target='_blank';l.rel='noopener'}l.innerHTML=a.innerHTML;$('hgrid').appendChild(l);n--});
REVIEWS.forEach(function(r){var c=card('<span class="stars" aria-label="5 out of 5 stars">★★★★★</span><p>“'+r.q+'”</p><small>'+r.n+'</small>',AC[2]);c.classList.add('rc');$('scr').appendChild(c)});
FAQS.forEach(function(f,i){var d=document.createElement('div');d.className='fq rv';d.innerHTML='<button aria-expanded="false" aria-controls="fa'+i+'"><span>'+f[0]+'</span><span class="pl">'+I('plus')+'</span></button><div class="fa" id="fa'+i+'" role="region"><div><p>'+f[1]+'</p></div></div>';var b=d.firstChild;b.onclick=function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)};$('fqs').appendChild(d)});

// reviews: auto-scroll, pause on hover/focus/touch, drag + arrows
var sc=$('scr'),pz=false,dr=null,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
setInterval(function(){if(pz||dr||rm)return;if(sc.scrollLeft>=sc.scrollWidth-sc.clientWidth-1)sc.scrollLeft=0;else sc.scrollLeft+=1},30);
['mouseenter','focusin','touchstart'].forEach(function(e){sc.addEventListener(e,function(){pz=true})});['mouseleave','focusout','touchend'].forEach(function(e){sc.addEventListener(e,function(){pz=false})});
sc.onpointerdown=function(e){if(e.pointerType!=='mouse')return;dr={x:e.clientX,s:sc.scrollLeft};sc.setPointerCapture(e.pointerId);sc.style.cursor='grabbing'};
sc.onpointermove=function(e){if(dr)sc.scrollLeft=dr.s-(e.clientX-dr.x)};sc.onpointerup=sc.onpointercancel=function(){dr=null;sc.style.cursor=''};
$('prev').onclick=function(){sc.scrollBy({left:-352,behavior:'smooth'})};$('next').onclick=function(){sc.scrollBy({left:352,behavior:'smooth'})};

// merch mockups (drawn in code). A real photo via img:'...' overrides these.
var F='font-family="Magneto,Racing Sans One,Impact,sans-serif" text-anchor="middle"';
var MOCK={
tee:'<path d="M62 18L20 40l16 30 20-10v80h88V60l20 10 16-30-42-22c-6 12-20 18-38 18S68 30 62 18z" fill="#0b0b0b"/><text x="100" y="96" '+F+' font-size="24" fill="#fff">Muxbite</text>',
hood:'<path d="M64 16L20 42l16 34 20-10v76h88V66l20 10 16-34-44-26c-4 18-18 28-36 28S68 34 64 16z" fill="#3a3a3a"/><path d="M72 16c4 22 14 30 28 30s24-8 28-30" fill="none" stroke="#777" stroke-width="3"/><path d="M92 46v22M108 46v22" stroke="#fff" stroke-width="2"/><path d="M68 118h64l8 22H60z" fill="#2c2c2c"/><text x="100" y="100" '+F+' font-size="19" fill="#fff">Muxbite</text>',
cap:'<path d="M40 104c0-40 26-62 60-62s60 22 60 62z" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><path d="M36 104h128c14 0 28 6 28 14-26 8-74 6-112 2-28-3-44-8-44-16z" fill="#0b0b0b"/><circle cx="100" cy="43" r="4" fill="#0b0b0b"/><text x="100" y="88" '+F+' font-size="30" fill="#0b0b0b">M</text>',
mug:'<path d="M52 36h84v76a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14z" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><path d="M136 52h14a18 18 0 0 1 0 36h-14" fill="none" stroke="#0b0b0b" stroke-width="6"/><text x="94" y="88" '+F+' font-size="18" fill="#0b0b0b">Muxbite</text>',
pad:'<rect x="14" y="36" width="172" height="90" rx="12" fill="#0b0b0b"/><rect x="21" y="43" width="158" height="76" rx="8" fill="none" stroke="#777" stroke-dasharray="4 4"/><text x="100" y="92" '+F+' font-size="32" fill="#fff">Muxbite</text>',
stk:'<g transform="rotate(-8 70 80)"><rect x="28" y="38" width="84" height="84" rx="14" fill="#fff" stroke="#0b0b0b" stroke-width="4"/><text x="70" y="92" '+F+' font-size="34" fill="#0b0b0b">M</text></g><g transform="rotate(8 130 80)"><rect x="92" y="48" width="84" height="74" rx="14" fill="#0b0b0b"/><text x="134" y="94" '+F+' font-size="20" fill="#fff">Muxbite</text></g>'};
MOCK.mouse='<path d="M100 20c-26 0-40 16-40 40v40c0 24 14 40 40 40s40-16 40-40V60c0-24-14-40-40-40z" fill="#0b0b0b"/><path d="M100 20v48M60 68h80" stroke="#555" stroke-width="2" fill="none"/><rect x="95" y="34" width="10" height="20" rx="5" fill="#fff"/><text x="100" y="116" '+F+' font-size="24" fill="#fff">M</text>';
MOCK.kbd=(function(){var r='<rect x="14" y="46" width="172" height="80" rx="10" fill="#0b0b0b"/><g fill="#3a3a3a">';for(var y=0;y<4;y++)for(var x=0;x<12;x++){if(y===3&&x>1&&x<9)continue;r+='<rect x="'+(24+x*13.4)+'" y="'+(56+y*17)+'" width="11" height="13" rx="2"/>'}return r+'<rect x="'+(24+2*13.4)+'" y="'+(56+3*17)+'" width="'+(7*13.4-2.4)+'" height="13" rx="2"/></g><text x="96.5" y="116" '+F+' font-size="9" fill="#fff">Muxbite</text>'})();
MOCK.hp='<path d="M44 96V84c0-34 24-58 56-58s56 24 56 58v12" fill="none" stroke="#0b0b0b" stroke-width="10" stroke-linecap="round"/><rect x="30" y="86" width="28" height="48" rx="12" fill="#0b0b0b"/><rect x="142" y="86" width="28" height="48" rx="12" fill="#0b0b0b"/><rect x="53" y="94" width="7" height="32" rx="3.5" fill="#555"/><rect x="140" y="94" width="7" height="32" rx="3.5" fill="#555"/><text x="44" y="116" '+F+' font-size="16" fill="#fff">M</text><text x="156" y="116" '+F+' font-size="16" fill="#fff">M</text>';
function art(p){return MOCK[p.id]?'<svg class="mk" viewBox="0 0 200 160" role="img" aria-label="'+p.n+'">'+MOCK[p.id]+'</svg>':I(p.i)}
// shop
var cart=[],cur=function(v){return '₹'+v.toLocaleString('en-IN')};
function fp(id){return SHOP.filter(function(x){return x.id===id})[0]}
function oc(o){$('cart').classList.toggle('on',o);$('scrim').classList.toggle('on',o)}
function rc(){var q=0,t=0,h='';cart.forEach(function(c,i){var p=fp(c.id);q+=c.q;t+=p.p*c.q;h+='<div class="ci"><div class="m"><b>'+p.n+'</b><small>'+(c.s?'Size '+c.s+' · ':'')+cur(p.p)+'</small></div><div class="q"><button data-i="'+i+'" data-d="-1">−</button>'+c.q+'<button data-i="'+i+'" data-d="1">+</button></div></div>'});$('citems').innerHTML=h||'<p style="color:var(--mut);padding:20px 0">Your cart is empty.</p>';$('ctot').textContent=cur(t);$('cn').textContent=q}
SHOP.forEach(function(p){var s=p.s?'M':'',c=card('<div class="thm">'+'<img src="'+p.img+'" alt="'+p.n+'" loading="lazy">'+'</div><span class="bdg">Merch</span><h3>'+p.n+'</h3><div class="pr">'+cur(p.p)+'</div>'+(p.s?'<div class="sz">'+['S','M','L','XL'].map(function(x){return '<button data-s="'+x+'"'+(x==='M'?' class="on"':'')+'>'+x+'</button>'}).join('')+'</div>':'')+'<button class="btn a">Add to cart</button>',AC[2]);
 var im=c.querySelector('.thm img');im.onerror=function(){var d=document.createElement('div');d.innerHTML=art(p);im.replaceWith(d.firstChild)};
 c.onclick=function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.s){s=b.dataset.s;c.querySelectorAll('.sz button').forEach(function(x){x.classList.toggle('on',x===b)})}else{var k=cart.filter(function(z){return z.id===p.id&&z.s===s})[0];if(k)k.q++;else cart.push({id:p.id,s:s,q:1});rc();toast('Added to cart')}};$('sgrid').appendChild(c)});
$('citems').onclick=function(e){var b=e.target.closest('button');if(!b)return;var c=cart[b.dataset.i];c.q+=+b.dataset.d;if(c.q<1)cart.splice(+b.dataset.i,1);rc()};
$('cartbtn').onclick=function(){oc(true)};$('cclose').onclick=$('scrim').onclick=function(){oc(false);os(false)};addEventListener('keydown',function(e){if(e.key==='Escape')oc(false)});
$('checkout').onclick=function(){if(!cart.length){toast('Your cart is empty');return}var t=0,l=cart.map(function(c){var p=fp(c.id);t+=p.p*c.q;return c.q+' x '+p.n+(c.s?' ('+c.s+')':'')}).join(', '),x='Muxbite order: '+l+' | Total '+cur(t);try{navigator.clipboard.writeText(x).then(function(){toast('Order copied — send it to @muxbite')},function(){toast('Send your order to @muxbite')})}catch(e){toast('Send your order to @muxbite')}};rc();

// scroll reveal + progress bar
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(function(){el.classList.remove('rv','in')},1100)})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
addEventListener('scroll',function(){$('xp').style.width=(root.scrollTop/(root.scrollHeight-root.clientHeight||1)*100)+'%'},{passive:true});

// hero background video (assets/muxbiteVideo): tries to autoplay WITH sound; if the browser blocks it, plays muted and turns the sound on at the first tap, click or key press
var hv=$('hv');
function pl(){var p=hv.play();if(p&&p.catch)p.catch(function(){})}
if(rm){hv.preload='none'}else{
 hv.muted=false;hv.volume=1;
 var p0=hv.play();if(p0&&p0.catch)p0.catch(function(){hv.muted=true;pl()});
 var first=function(){['pointerdown','keydown','touchend'].forEach(function(ev){document.removeEventListener(ev,first)});if(hv.muted){hv.muted=false;hv.volume=1}pl()};
 ['pointerdown','keydown','touchend'].forEach(function(ev){document.addEventListener(ev,first)});
 new IntersectionObserver(function(es){if(es[0].isIntersecting)pl();else hv.pause()}).observe($('top'))}

// interactive XYZ logo: tap a circle to slide out its line (edit the text here)
var XYZ={z:{c:'var(--a)',n:'Muxbite Z',t:'Merch drops and gear.'},y:{c:'var(--b)',n:'Muxbite Y',t:'Tech builds and tutorials.'},x:{c:'var(--g)',n:'Muxbite X',t:'Gameplay and live runs.'},m:{c:'var(--ink)',n:'Muxbite',t:'Gamer and developer.'}},xyzp=$('xyzp'),xcur=null;
function xyzSet(k){xcur=k;var d=k&&XYZ[k];xyzp.classList.remove('on');if(d){xyzp.style.setProperty('--c',d.c);xyzp.innerHTML='<b>'+d.n+'</b><span>'+d.t+'</span>';void xyzp.offsetWidth;xyzp.classList.add('on')}
 document.querySelectorAll('.xb').forEach(function(x){var on=x.dataset.k===k;x.classList.toggle('on',on);x.setAttribute('aria-expanded',on)})}
document.querySelectorAll('.xb').forEach(function(b){b.onclick=function(e){e.stopPropagation();try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}xyzSet(xcur===b.dataset.k?null:b.dataset.k)}});
document.addEventListener('pointerdown',function(e){if(xcur&&!e.target.closest('.mk2'))xyzSet(null)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&xcur)xyzSet(null)});

// app shell: splash, bottom tab bar, more sheet, scroll-spy
function os(o){$('sheet').classList.toggle('on',o);$('scrim').classList.toggle('on',o)}
var vib=function(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};
[['top','home','Home'],['games','pad','Games'],['watch','youtube','Watch'],['shop','bag','Shop']].forEach(function(t){var a=document.createElement('a');a.href='#'+t[0];a.dataset.s=t[0];a.innerHTML=I(t[1])+'<span>'+t[2]+'</span>';a.onclick=vib;$('tab').appendChild(a)});
var mb=document.createElement('button');mb.innerHTML=I('dots')+'<span>More</span>';mb.onclick=function(){vib();os(true)};$('tab').appendChild(mb);
document.querySelectorAll('#sheet a').forEach(function(a){a.onclick=function(){os(false)}});
$('sTheme').onclick=function(){os(false);$('theme').click()};$('sInst').onclick=function(){os(false);$('install').click()};
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var id=e.target.id,k=['top','games','watch','shop'].indexOf(id)>-1?id:'more';document.querySelectorAll('#tab a').forEach(function(a){a.classList.toggle('on',a.dataset.s===k)});mb.classList.toggle('on',k==='more')})},{rootMargin:'-45% 0px -50% 0px'});
['top','games','watch','shop','reviews','faq','contact'].forEach(function(id){var el=$(id);if(el)so.observe(el)});
var sp=$('splash'),seen=0;try{seen=sessionStorage.getItem('mb-splash')}catch(e){}
if(seen||rm){sp.remove()}else{var im=document.querySelector('.mk2 img');if(im)$('spimg').src=im.src;else $('spimg').remove();
 var go=function(){setTimeout(function(){sp.classList.add('out');setTimeout(function(){sp.remove()},500);try{sessionStorage.setItem('mb-splash','1')}catch(e){}},1500)};
 if(document.readyState==='complete')go();else addEventListener('load',go)}

// install app (PWA)
var dip=null,ib=$('install'),sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if('serviceWorker' in navigator&&/^https:|localhost/.test(location.protocol+location.hostname)){addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
addEventListener('beforeinstallprompt',function(e){e.preventDefault();dip=e;if(!sa)ib.hidden=false});
addEventListener('appinstalled',function(){dip=null;ib.hidden=true;toast('Muxbite installed')});
if(!sa&&/iphone|ipad|ipod/i.test(navigator.userAgent))ib.hidden=false;
ib.onclick=function(){if(dip){dip.prompt();dip.userChoice.then(function(){dip=null;ib.hidden=true})}else toast('Tap Share, then Add to Home Screen')};

// easter egg
$('name').onclick=function(){document.body.classList.toggle('inv')};
var seq=[38,38,40,40,37,39,37,39,66,65],pos=0;addEventListener('keydown',function(e){pos=e.keyCode===seq[pos]?pos+1:0;if(pos===seq.length){pos=0;document.body.classList.toggle('inv');toast('Inverted mode')}});
