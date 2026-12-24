{
// Memnuniyet anketi. Soru sırası memnuniyet-sonuc.php içindeki $SORULAR ile aynı olmalı.
const M={
tr:{baslik:"Seansınız nasıl geçti?",giris:"10 kısa cümle, yaklaşık 2 dakika. İsim yazmanız gerekmez. İçtenlikle verdiğiniz her puan, bir sonraki seansınızı daha iyi yapmamıza yardımcı olur.",
 olcek:"Her cümle için 1 ile 5 arasında puan verin.",az:"1 Hiç katılmıyorum",cok:"5 Tamamen katılıyorum",
 s:["Randevu almak kolaydı.","Sıcak ve güler yüzlü karşılandım.","Mekân temiz ve hijyenikti.","Seray, ihtiyacımı ve beklentimi dikkatle dinledi.","Seans boyunca kendimi güvende hissettim.","Dokunuşların baskısı bana uygundu.","Seans, söylenen süre kadar sürdü.","Seansın sonunda kendimi daha iyi hissettim.","Aldığım hizmet, ödediğim ücrete değdi.","Seray'ı yakınlarıma tavsiye ederim."],
 istege:"İsteğe bağlı",
 yorum:"Eklemek istedikleriniz",
 izin:"Yorumum, ismim yazılmadan web sitesinde ve Instagram'da paylaşılabilir.",
 gonder:"Değerlendirmemi gönder",gonderiliyor:"Gönderiliyor…",gizlilik:"Cevaplarınızı yalnızca hizmetimizi geliştirmek için kullanıyoruz. Lütfen yorumunuza sağlık bilgisi yazmayın.",
 eksik:n=>`Puanlanmamış ${n} cümle kaldı. Sizi ilkine götürdük.`,sorun:"Gönderilemedi. İnternet bağlantınızı kontrol edip yeniden deneyin; cevaplarınız silinmedi.",
 tesB:"Teşekkür ederiz",tesP:"Değerlendirmeniz bize ulaştı. Zaman ayırdığınız için teşekkür ederiz, sizi yeniden ağırlamak dileğiyle. Sevgiler, Seray",tesA:"Web sitesine dön",baslikS:"Memnuniyet Anketi"},
en:{baslik:"How was your session?",giris:"10 short statements, about 2 minutes. You don't need to give your name. Every honest rating helps us make your next session better.",
 olcek:"Rate each statement from 1 to 5.",az:"1 Strongly disagree",cok:"5 Strongly agree",
 s:["Booking my appointment was easy.","I was welcomed warmly.","The space was clean and hygienic.","Seray listened carefully to my needs and expectations.","I felt safe throughout the session.","The pressure was right for me.","The session lasted as long as I was told.","I felt better at the end of the session.","The service was worth the price I paid.","I would recommend Seray to people close to me."],
 istege:"Optional",
 yorum:"Anything you'd like to add",
 izin:"My comment may be shared on the website and Instagram without my name.",
 gonder:"Send my feedback",gonderiliyor:"Sending…",gizlilik:"We use your answers only to improve our service. Please don't include health information in your comment.",
 eksik:n=>n===1?"1 statement is not rated yet. We've taken you to it.":`${n} statements are not rated yet. We've taken you to the first one.`,sorun:"Your feedback couldn't be sent. Check your connection and try again; your answers are still here.",
 tesB:"Thank you",tesP:"We've received your feedback. Thank you for your time, and we hope to welcome you again. With love, Seray",tesA:"Back to the website",baslikS:"Satisfaction survey"},
ru:{baslik:"Как прошёл ваш сеанс?",giris:"10 коротких утверждений, около 2 минут. Имя указывать не нужно. Каждая искренняя оценка помогает нам сделать следующий сеанс лучше.",
 olcek:"Оцените каждое утверждение от 1 до 5.",az:"1 Совсем не согласна",cok:"5 Полностью согласна",
 s:["Записаться на приём было легко.","Меня встретили тепло и приветливо.","В помещении было чисто и гигиенично.","Серай внимательно выслушала мои потребности и ожидания.","Во время сеанса я чувствовала себя в безопасности.","Сила нажатия мне подошла.","Сеанс длился столько, сколько было обещано.","После сеанса я почувствовала себя лучше.","Услуга стоила своих денег.","Я порекомендую Серай своим близким."],
 istege:"По желанию",
 yorum:"Что бы вы хотели добавить",
 izin:"Мой отзыв можно опубликовать на сайте и в Instagram без указания имени.",
 gonder:"Отправить отзыв",gonderiliyor:"Отправляем…",gizlilik:"Мы используем ваши ответы только для улучшения сервиса. Пожалуйста, не указывайте сведения о здоровье.",
 eksik:n=>`Осталось оценить: ${n}. Мы перешли к первому пропуску.`,sorun:"Не удалось отправить. Проверьте интернет и попробуйте ещё раз; ваши ответы сохранились.",
 tesB:"Спасибо",tesP:"Мы получили ваш отзыв. Спасибо за уделённое время, будем рады видеть вас снова. С любовью, Серай",tesA:"Вернуться на сайт",baslikS:"Анкета удовлетворённости"}
};
const $=i=>document.getElementById(i),N=M.tr.s.length;let L='tr';

// Alanlar bir kez kurulur, dil değişince yalnızca yazılar değişir; verilen puanlar kaybolmaz.
$('sorular').innerHTML=M.tr.s.map((_,i)=>`<fieldset id="s${i}"><legend data-s="${i}"></legend><div class="puan">${[1,2,3,4,5].map(p=>`<label><input type="radio" name="s${i}" value="${p}">${p}</label>`).join('')}</div><div class="uclar" aria-hidden="true"><span data-t="az"></span><span data-t="cok"></span></div></fieldset>`).join('');

const uygula=l=>{L=l;const d=M[l];document.documentElement.lang=l;document.title=d.baslikS+' | Seray Şahin Holistic';
  try{localStorage.setItem('dil',l)}catch(e){}
  for(const b of document.querySelectorAll('.dil button'))b.setAttribute('aria-pressed',b.dataset.l===l);
  for(const e of document.querySelectorAll('[data-t]'))e.textContent=d[e.dataset.t];
  for(const e of document.querySelectorAll('[data-s]'))e.textContent=(+e.dataset.s+1)+'. '+d.s[e.dataset.s];
  $('hata').textContent='';$('olcek').classList.remove('uyar');
};
for(const b of document.querySelectorAll('.dil button'))b.addEventListener('click',()=>uygula(b.dataset.l));
let ilk='';try{ilk=localStorage.getItem('dil')||''}catch(e){}
if(!M[ilk]){const n=(navigator.language||'tr').slice(0,2).toLowerCase();ilk=n==='tr'?'tr':['ru','uk','be','kk'].includes(n)?'ru':'en'}
uygula(ilk);

const puan=i=>{const e=document.querySelector(`input[name=s${i}]:checked`);return e?+e.value:0};
$('sorular').addEventListener('change',e=>{e.target.closest('fieldset').classList.remove('eksik');
  if(!document.querySelector('fieldset.eksik')){$('olcek').textContent=M[L].olcek;$('olcek').classList.remove('uyar')}
  $('cizgi').style.width=[...Array(N).keys()].filter(puan).length/N*100+'%'});

// Paylaşım izni yalnızca yorum yazılınca sorulur.
$('yorum').addEventListener('input',e=>{$('izinAlani').hidden=!e.target.value.trim()});

$('form').addEventListener('submit',async e=>{e.preventDefault();const d=M[L],dugme=$('gonder');
  if(dugme.disabled)return;
  const p=[...Array(N).keys()].map(puan),bos=p.flatMap((v,i)=>v?[]:[i]);
  bos.forEach(i=>$('s'+i).classList.add('eksik'));
  if(bos.length){const o=$('olcek');o.textContent=d.eksik(bos.length);o.classList.add('uyar');const f=$('s'+bos[0]);f.querySelector('input').focus({preventScroll:true});f.querySelector('legend').scrollIntoView({block:'start'});return}
  $('hata').textContent='';dugme.disabled=true;dugme.textContent=d.gonderiliyor;
  try{
    const r=await fetch('memnuniyet.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({p,yorum:$('yorum').value.trim(),izin:$('izin').checked,dil:L,web:$('web').value})});
    const c=await r.json();if(!r.ok||!c.ok)throw 0;
    $('anketAlani').hidden=true;$('bitti').hidden=false;scrollTo(0,0);$('bittiB').focus({preventScroll:true});
  }catch(x){$('hata').textContent=d.sorun;dugme.disabled=false;dugme.textContent=d.gonder}
});
}
