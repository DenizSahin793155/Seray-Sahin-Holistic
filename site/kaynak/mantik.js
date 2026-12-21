const QS=[["sorun",1],["hizmet",1],["sure",0],["siklik",0],["saat",1],["merak",1],["yer",0]];
for(const l of Object.keys(T)){Object.assign(T[l],EK[l]);T[l].hz.splice(6,0,...EKHZ[l]);T[l].ekstra=[];Object.assign(T[l],EK2[l]);}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const form=$('form'),btn=$('gonderBtn'),hata=$('hata');
let L='tr';
const opts=(d,id)=>id==='hizmet'?d.hz.map(h=>h[0].split(' · ')[0]).concat(d.ekstra,[d.bilmiyorum]):d.q[id][1];
function mesaj(){
  const d=T[L],satir=[d.msgBas,""];let dolu=0;
  for(const [id] of QS){const v=[...form.querySelectorAll(`input[name="${id}"]:checked`)].map(i=>i.value);if(v.length){dolu++;satir.push(`• ${d.q[id][0]} ${v.join(', ')}`);}}
  const soru=$('soru').value.trim(),ad=$('ad').value.trim(),tel=$('tel').value.trim();
  if(soru){dolu++;satir.push(`• ${d.msgSoru} ${soru}`);}
  if(ad||tel)satir.push("");
  if(ad)satir.push(`${d.msgAd} ${ad}`);
  if(tel)satir.push(`${d.msgTel} ${tel}`);
  return {dolu,metin:satir.join('\n')};
}
function guncelle(){btn.href=WA+"?text="+encodeURIComponent(mesaj().metin);}
const IGSVG='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/></svg>';
function uygula(l){
  L=T[l]?l:'tr';const d=T[L];
  document.documentElement.lang=L;
  try{localStorage.setItem('dil',L)}catch(e){}
  for(const b of document.querySelectorAll('.dil button'))b.setAttribute('aria-pressed',b.dataset.l===L);
  for(const e of document.querySelectorAll('[data-t]'))if(d[e.dataset.t]!=null)e.textContent=d[e.dataset.t];
  for(const e of document.querySelectorAll('[data-h]'))if(d[e.dataset.h]!=null)e.innerHTML=d[e.dataset.h];
  $('soru').placeholder=d.soruPh;
  $('klasikBtn').href=WA+"?text="+encodeURIComponent(d.rv2M);
  let gi=0;
  $('kartlar').innerHTML=d.hz.map((h,i)=>{const g=h[4]?'':HZIMG[gi++];return `<article class="kart${h[4]?' genis':''}">${g?`<div class="gs"><img src="img/${g}.webp" alt="${esc(h[0])}" loading="lazy"></div>`:''}<div class="ic"><div class="ust"><h3>${esc(h[0])}</h3><span class="sure">${esc(h[1])}</span></div><p>${esc(h[2])}</p>${h[6]?`<p class="damga">${esc(h[6])}</p>`:''}<ul>${h[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${h[4]?`<a class="klink" href="${WA}?text=${encodeURIComponent(h[5])}" target="_blank" rel="noopener">${esc(h[4])}</a>`:''}${TSLUG[i]?`<a class="detay" href="terapiler/${TSLUG[i]}.html">${esc(d.hzD)}</a>`:''}</div></article>`}).join('');
  $('ihListe').innerHTML=d.ih.map(([a,n])=>`<button type="button" class="ih" data-n="${n}">${esc(a)}</button>`).join('');
  $('ilListe').innerHTML=d.il.map(([b,a])=>`<li><h3>${esc(b)}</h3><p>${esc(a)}</p></li>`).join('');
  $('tuListe').innerHTML=d.tu.map(x=>`<li>${esc(x)}</li>`).join('');
  $('turist').hidden=L==='tr';
  $('tuWa').href=WA+"?text="+encodeURIComponent(d.tuM||'');
  $('hdBtn').href=WA+"?text="+encodeURIComponent(d.hdM);
  const sec=[...form.querySelectorAll('#sorular input:checked')].map(i=>i.name+'|'+i.dataset.i);
  $('sorular').innerHTML=QS.map(([id,cok])=>`<fieldset><legend>${esc(d.q[id][0])}${cok?`<small>${esc(d.coklu)}</small>`:''}</legend><div class="secenek">${opts(d,id).map((o,i)=>`<label class="ch"><input type="${cok?'checkbox':'radio'}" name="${id}" data-i="${i}" value="${esc(o)}"${sec.includes(id+'|'+i)?' checked':''}>${esc(o)}</label>`).join('')}</div></fieldset>`).join('');
  $('ssListe').innerHTML=d.ss.map(([s,c])=>`<details><summary>${esc(s)}</summary><p>${esc(c)}</p></details>`).join('');
  $('yazilar').innerHTML=BL.map(([f,b,o,g])=>`<a class="yazi" href="blog/${f}.html"><img src="img/${g}.webp" alt="" loading="lazy"><div class="ic"><h3>${esc(b)}</h3><p>${esc(o)}</p><span>${esc(d.blOku)} →</span></div></a>`).join('');
  $('ysRay').innerHTML=YS.map(([m,k,c])=>`<figure class="ys"><q>${esc(m)}</q><figcaption class="kim">${esc(k)}</figcaption>${c?`<div class="cev"><b>${esc(d.ysCev)}</b>${esc(c)}</div>`:''}</figure>`).join('');
  hata.textContent='';guncelle();
}
// Ihtiyac etiketi: ilgili karta git
$('ihListe').addEventListener('click',e=>{const b=e.target.closest('.ih');if(!b)return;const k=$('kartlar').children[+b.dataset.n];if(!k)return;
  const r=$('kartlar');if(r.scrollWidth>r.clientWidth+4){r.scrollTo({left:r.scrollLeft+k.getBoundingClientRect().left-r.getBoundingClientRect().left-(r.clientWidth-k.offsetWidth)/2,behavior:'smooth'});r.scrollIntoView({behavior:'smooth',block:'center'});}else k.scrollIntoView({behavior:'smooth',block:'center'});
  k.classList.remove('vurgu');void k.offsetWidth;k.classList.add('vurgu');});
// Reels
$('rlRay').innerHTML=RL.map(([f,b,u])=>`<div class="rl"><video src="reels/${f}.mp4" poster="reels/${f}.jpg" preload="none" playsinline loop></video><button class="oynat" type="button" aria-label="${esc(b)}"><span class="dai"><svg viewBox="0 0 24 24" width="26" height="26" fill="#3F4636" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg></span></button><div class="ad">${esc(b)}</div><a class="iglink" href="${u}" target="_blank" rel="noopener" aria-label="Instagram">${IGSVG}</a></div>`).join('');
for(const k of document.querySelectorAll('.rl')){
  const v=k.querySelector('video');
  const dur=()=>{for(const o of document.querySelectorAll('.rl.oynuyor'))if(o!==k){o.querySelector('video').pause();o.classList.remove('oynuyor');}};
  k.querySelector('.oynat').addEventListener('click',()=>{dur();v.muted=false;v.play().catch(()=>{v.muted=true;v.play();});k.classList.add('oynuyor');});
  v.addEventListener('click',()=>{v.pause();k.classList.remove('oynuyor');});
}
new IntersectionObserver(es=>{for(const e of es)if(!e.isIntersecting)for(const o of document.querySelectorAll('.rl.oynuyor')){o.querySelector('video').pause();o.classList.remove('oynuyor');}},{threshold:0}).observe($('rlRay'));
// Kaydirma: oklar ve fareyle surukleme
for(const b of document.querySelectorAll('.ok'))b.addEventListener('click',()=>{const r=$(b.dataset.k),c=r.firstElementChild;r.scrollBy({left:(+b.dataset.y)*((c?c.offsetWidth:300)+16)*2,behavior:'smooth'});});
for(const r of document.querySelectorAll('.ray')){
  let x0=0,s0=0,bas=false,oynadi=false;
  r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;bas=true;oynadi=false;x0=e.clientX;s0=r.scrollLeft;});
  r.addEventListener('pointermove',e=>{if(!bas)return;const dx=e.clientX-x0;if(Math.abs(dx)>6){oynadi=true;r.classList.add('surukle');}r.scrollLeft=s0-dx;});
  const bit=()=>{if(!bas)return;bas=false;if(oynadi){const c=r.firstElementChild,w=(c?c.offsetWidth:300)+16;r.classList.remove('surukle');r.scrollTo({left:Math.round(r.scrollLeft/w)*w,behavior:'smooth'});}};
  r.addEventListener('pointerup',bit);r.addEventListener('pointerleave',bit);
  r.addEventListener('keydown',e=>{if(e.key==='ArrowRight')r.scrollBy({left:280,behavior:'smooth'});if(e.key==='ArrowLeft')r.scrollBy({left:-280,behavior:'smooth'});});
}
// Gorununce yumusak gecis
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('acik');io.unobserve(e.target);}},{rootMargin:'0px 0px -8% 0px'});
  for(const e of document.querySelectorAll('main section:not(.hero) .baslik, .rv, .hakkinda .w > *, .kaydir-sar, .yazilar, #ssListe, form')){e.classList.add('gor');io.observe(e);}
}
for(const b of document.querySelectorAll('.dil button'))b.addEventListener('click',()=>uygula(b.dataset.l));
form.addEventListener('input',()=>{hata.textContent='';guncelle();});
form.addEventListener('submit',e=>e.preventDefault());
btn.addEventListener('click',e=>{if(!mesaj().dolu){e.preventDefault();hata.textContent=T[L].hata;return;}guncelle();$('tesekkur').classList.add('ac');});
let ilk='tr';
try{ilk=localStorage.getItem('dil')||''}catch(e){ilk=''}
if(!T[ilk]){const n=(navigator.language||'tr').slice(0,2).toLowerCase();ilk=n==='tr'?'tr':['ru','uk','be','kk'].includes(n)?'ru':'en';}
uygula(ilk);
