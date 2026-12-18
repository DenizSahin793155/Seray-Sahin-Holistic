// Yeni bolumlerin metinleri (TR / EN / RU). Tek sayfadaki T sozlugune eklenir.
const EK={
tr:{ipK:"Kaydırarak tüm terapileri görün →",ipB:"Kaydırarak tüm yazıları görün →",navRl:"Reels",navY:"Güzel Sözleriniz",navB:"Blog",navS:"SSS",
 hkE:"Seray Şahin",hkB:"Ellerin dinlediği bir ritüel",
 hkP1:"Seray Şahin Holistic, Konyaaltı'nda yalnızca kadınlara hizmet veren butik bir yüz ve beden atölyesi. Her seansta tüm uygulamaları Seray Şahin kendisi yapar.",
 hkP2:"Bukkal masajdan Head Spa'ya, derin doku masajından Casmara bakımına kadar her uygulama o günkü ihtiyacınıza göre şekillenir. Acele yok; seansın süresi baştan bellidir ve o zaman tamamen size aittir.",
 hk1:"Yalnızca kadınlara özel",hk2:"Tüm uygulamalar Seray'ın elinden",hk3:"İki ayrı seans odası",
 rlE:"Instagram'dan",rlB:"Reels",rlP:"Seanslardan gerçek kesitler. Sağa sola kaydırın, izlemek istediğinize dokunun.",rlIg:"Tümü Instagram'da",
 ysE:"Danışanlarımızdan",ysB:"Güzel Sözleriniz",ysP:"Instagram'da bize yazılan gerçek mesajlar ve Seray'ın cevapları. Kişisel verilere saygı için isimler paylaşılmaz.",ysCev:"Seray'ın cevabı",ysNot:"",
 blE:"Blog",blB:"Kısa okumalar",blP:"Uygulamalarımızı ve en çok merak edilenleri sade bir dille anlattık.",blOku:"Devamını oku",
 ssE:"Sıkça sorulan sorular",ssB:"En çok sorduklarınız",ssP:"Bu sorular, Instagram'da ve mesajlarda bize gerçekten sorulanlardan derlendi.",
 haritaB:"Konum",
 ss:[
  ["Fiyat bilgisini nasıl alabilirim?","Her uygulamayı ve seans planını kişiye göre hazırlıyoruz. Sayfadaki 1 dakikalık anketi doldurun ya da WhatsApp'tan yazın; ihtiyacınızı dinledikten sonra size en uygun paketi ve fiyatını iletelim."],
  ["Seanslar ne kadar sürüyor?","Bukkal Masaj 70–80 dk, Derin Doku Masajı 70–80 dk, Klasik Vücut Terapisi 70 dk, Klasik Cilt Bakımı 70–90 dk, Casmara Lüks Lifting Masajı 70 dk, Head Spa Ritüeli 60 dk, Sırt ve Boyun Cilt Bakımı 60 dk, Bacak ve Ayak Bakım Terapisi 70–80 dk. Süreler net uygulama süresidir."],
  ["Kaç seans gerekir?","Kişiye ve ihtiyaca göre değişir. Bukkal masajda genellikle 4 seanslık bir planla başlıyoruz. İlk seansta ihtiyacınızı birlikte değerlendirir, size uygun planı öneririz."],
  ["Diş sıkma ve çene gerginliğine iyi gelir mi?","Bukkal masaj, çene ve yüz kaslarındaki gerginlik hissini yumuşatmaya odaklanır. Diş sıkma şikâyetiyle gelen pek çok danışanımız seans sonrası rahatladığını paylaşıyor. Tıbbi bir tedavi değildir; ciddi şikâyetlerde diş hekiminize de danışmanızı öneririz."],
  ["Ağız içi uygulamada eldiven kullanılıyor mu?","Evet. Ağız içinden yapılan tüm uygulamalarda her danışan için yeni, tek kullanımlık eldiven kullanılır."],
  ["Yüz masajı sarkma yapar mı?","Doğru teknik ve uygun basınçla yapılan yüz masajı cildi germez ya da sarkıtmaz. Amaç kasları rahatlatmak, dolaşımı desteklemek ve yüzün daha dinlenmiş görünmesine katkı sağlamaktır."],
  ["Botoks ya da dolgum var, masaj olabilir miyim?","Botoks ya da dolgu olması dokularınızın rahatlamasına engel değildir. Yeni yapılan işlemlerden sonra doktorunuzun önerdiği süre kadar beklemenizi öneriyoruz. Seanstan önce mutlaka bize belirtin; uygulamayı buna göre planlarız."],
  ["Mimik çizgileri için uygun mu, yaş sınırı var mı?","Yaş sınırı yok; her yaşta uygulanabilir. Yüz masajları ve lifting bakımları ince çizgilerin görünümünü yumuşatmaya ve cildin daha canlı görünmesine destek olur. Kesin sonuç vaadi vermeyiz; her cilt farklıdır."],
  ["Neredesiniz? Başka şubeniz var mı?","Tek adresimiz Antalya Konyaaltı'nda: Kuşkavağı Mah. 556. Sk. Başka şehirde şubemiz yok. Ameliyat sonrası MLD için kadın danışanlarımıza kaldıkları yerde de hizmet veriyoruz."],
  ["Erkeklere hizmet veriyor musunuz?","Hayır. Seray Şahin Holistic yalnızca kadınlara hizmet verir."],
  ["Randevu nasıl alırım?","Ritüel masajlar için online takvimden boş saati seçip hemen randevu alabilirsiniz. Klasik vücut terapileri için WhatsApp'tan gün ve saat iletin, uygunluğa göre onaylıyoruz."],
  ["Seans ağrılı mı?","Bukkal masaj ve yüz uygulamaları nazik ilerler. Derin doku masajı daha güçlü dokunuşlar içerir ama her zaman sizin sınırlarınıza göre ayarlanır; seans boyunca rahatça söyleyebilirsiniz."]
 ]},
en:{ipK:"Swipe to see all therapies →",ipB:"Swipe to see all articles →",navRl:"Reels",navY:"Kind Words",navB:"Blog",navS:"FAQ",
 hkE:"Seray Şahin",hkB:"A ritual guided by listening hands",
 hkP1:"Seray Şahin Holistic is a boutique face and body atelier in Konyaaltı, serving women only. Every treatment is performed by Seray Şahin herself.",
 hkP2:"From buccal massage to Head Spa, from deep tissue massage to Casmara care, each session is shaped around how you feel that day. No rush: the length of your session is clear from the start, and the time is entirely yours.",
 hk1:"Women only",hk2:"Every treatment by Seray",hk3:"Two separate treatment rooms",
 rlE:"From Instagram",rlB:"Reels",rlP:"Real moments from our sessions. Swipe left and right, tap the one you want to watch.",rlIg:"See all on Instagram",
 ysE:"From our guests",ysB:"Kind Words",ysP:"Real messages sent to us on Instagram, with Seray's replies. Names are not shared, out of respect for privacy.",ysCev:"Seray's reply",ysNot:"Messages are shown in their original Turkish.",
 blE:"Blog",blB:"Short reads",blP:"Our treatments and the questions we hear most, in plain words.",blOku:"Read more (Turkish)",
 ssE:"Frequently asked questions",ssB:"What you ask us most",ssP:"Collected from the questions people really send us on Instagram and in messages.",
 haritaB:"Location",
 ss:[
  ["How can I find out the price?","Every treatment and session plan is tailored to you. Fill in the 1-minute survey on this page or message us on WhatsApp; once we understand your needs, we will send you the best package and its price."],
  ["How long are the sessions?","Buccal Massage 70–80 min, Deep Tissue Massage 70–80 min, Classic Body Therapy 70 min, Classic Facial 70–90 min, Casmara Luxury Lifting Massage 70 min, Head Spa Ritual 60 min, Back and Neck Skin Care 60 min, Leg and Foot Care Therapy 70–80 min. These are actual treatment times."],
  ["How many sessions do I need?","It depends on you and your needs. For buccal massage we usually start with a 4-session plan. In the first session we assess your needs together and suggest the right plan."],
  ["Does it help with teeth clenching and jaw tension?","Buccal massage focuses on softening the feeling of tension in the jaw and facial muscles. Many guests who come with teeth clenching tell us they feel relaxed afterwards. It is not a medical treatment; for serious complaints please also consult your dentist."],
  ["Do you use gloves for the intraoral work?","Yes. A new, single-use pair of gloves is used for every guest in all treatments done inside the mouth."],
  ["Can face massage cause sagging?","Face massage done with the right technique and pressure does not stretch or sag the skin. The aim is to relax the muscles, support circulation and help the face look more rested."],
  ["I have Botox or fillers. Can I have a massage?","Botox or fillers do not prevent your tissues from relaxing. After a recent procedure, please wait as long as your doctor recommends. Always tell us before the session so we can plan the treatment accordingly."],
  ["Is it suitable for expression lines? Is there an age limit?","There is no age limit. Face massages and lifting treatments help soften the look of fine lines and make the skin look more vibrant. We never promise exact results; every skin is different."],
  ["Where are you? Do you have other branches?","We have one address, in Konyaaltı, Antalya: Kuşkavağı Mah. 556. Sk. We have no branches in other cities. For post-surgery MLD we also visit women where they are staying."],
  ["Do you serve men?","No. Seray Şahin Holistic serves women only."],
  ["How do I book?","For ritual massages, pick a free time in the online calendar and book instantly. For classic body therapies, send us your preferred day and time on WhatsApp and we confirm based on availability."],
  ["Is the session painful?","Buccal massage and facial treatments are gentle. Deep tissue massage uses stronger pressure but is always adjusted to your limits; you can tell us anytime during the session."]
 ]},
ru:{ipK:"Листайте, чтобы увидеть все процедуры →",ipB:"Листайте, чтобы увидеть все статьи →",navRl:"Reels",navY:"Отзывы",navB:"Блог",navS:"Вопросы",
 hkE:"Seray Şahin",hkB:"Ритуал, в котором руки слушают",
 hkP1:"Seray Şahin Holistic — бутик-ателье ухода за лицом и телом в Коньяалты, только для женщин. Все процедуры выполняет сама Seray Şahin.",
 hkP2:"От буккального массажа до Head Spa, от глубокого массажа тканей до ухода Casmara — каждый сеанс строится вокруг вашего самочувствия в этот день. Без спешки: длительность сеанса известна заранее, и это время принадлежит только вам.",
 hk1:"Только для женщин",hk2:"Все процедуры выполняет Seray",hk3:"Два отдельных кабинета",
 rlE:"Из Instagram",rlB:"Reels",rlP:"Настоящие моменты наших сеансов. Листайте влево и вправо, нажмите на видео, чтобы посмотреть.",rlIg:"Все видео в Instagram",
 ysE:"От наших гостей",ysB:"Тёплые слова",ysP:"Настоящие сообщения, которые нам написали в Instagram, и ответы Seray. Имена не публикуются из уважения к личным данным.",ysCev:"Ответ Seray",ysNot:"Сообщения показаны на языке оригинала (турецкий).",
 blE:"Блог",blB:"Короткие статьи",blP:"Простыми словами о наших процедурах и самых частых вопросах.",blOku:"Читать (на турецком)",
 ssE:"Частые вопросы",ssB:"Что вы спрашиваете чаще всего",ssP:"Собрано из вопросов, которые нам действительно задают в Instagram и в сообщениях.",
 haritaB:"Как нас найти",
 ss:[
  ["Как узнать цену?","Каждую процедуру и план сеансов мы подбираем индивидуально. Заполните опрос на 1 минуту на этой странице или напишите нам в WhatsApp; узнав ваши потребности, мы пришлём подходящий пакет и его стоимость."],
  ["Сколько длятся сеансы?","Буккальный массаж 70–80 мин, глубокий массаж тканей 70–80 мин, классическая терапия тела 70 мин, классический уход за лицом 70–90 мин, лифтинг-массаж Casmara 70 мин, ритуал Head Spa 60 мин, уход за кожей спины и шеи 60 мин, уход за ногами и стопами 70–80 мин. Указано чистое время процедуры."],
  ["Сколько сеансов нужно?","Зависит от вас и ваших задач. Буккальный массаж мы обычно начинаем с плана из 4 сеансов. На первом сеансе мы вместе оцениваем ваши потребности и предлагаем подходящий план."],
  ["Помогает ли при сжатии зубов и напряжении челюсти?","Буккальный массаж направлен на смягчение ощущения напряжения в мышцах челюсти и лица. Многие гостьи, пришедшие с привычкой сжимать зубы, рассказывают, что после сеанса чувствуют расслабление. Это не медицинское лечение; при серьёзных жалобах обратитесь также к стоматологу."],
  ["Используете ли вы перчатки при работе во рту?","Да. Для каждой гостьи используются новые одноразовые перчатки во всех процедурах, выполняемых внутри полости рта."],
  ["Может ли массаж лица вызвать обвисание?","Массаж лица с правильной техникой и давлением не растягивает и не обвисает кожу. Цель — расслабить мышцы, поддержать кровообращение и помочь лицу выглядеть отдохнувшим."],
  ["У меня ботокс или филлеры. Можно ли делать массаж?","Ботокс или филлеры не мешают тканям расслабиться. После недавней процедуры подождите столько, сколько рекомендует ваш врач. Обязательно сообщите нам об этом до сеанса, и мы спланируем процедуру соответственно."],
  ["Подходит ли при мимических морщинах? Есть ли возрастные ограничения?","Возрастных ограничений нет. Массажи лица и лифтинг-уход помогают смягчить вид мелких морщин и придать коже более свежий вид. Мы не обещаем точных результатов: каждая кожа индивидуальна."],
  ["Где вы находитесь? Есть ли другие филиалы?","У нас один адрес — в Коньяалты, Анталия: Kuşkavağı Mah. 556. Sk. Филиалов в других городах нет. Для послеоперационного MLD мы также приезжаем к женщинам туда, где они остановились."],
  ["Вы принимаете мужчин?","Нет. Seray Şahin Holistic принимает только женщин."],
  ["Как записаться?","На ритуальные массажи выберите свободное время в онлайн-календаре и запишитесь сразу. На классические терапии тела напишите нам в WhatsApp желаемый день и время, и мы подтвердим запись по наличию мест."],
  ["Больно ли во время сеанса?","Буккальный массаж и уход за лицом проходят мягко. Глубокий массаж тканей включает более сильное давление, но всегда подстраивается под ваши ощущения; вы можете сказать об этом в любой момент."]
 ]}
};
const EKHZ={
tr:[["Sırt ve Boyun Cilt Bakımı","60 dk","Sırt ve boyun cildini arındıran; temizlik, peeling ve maskeyle ilerleyen özel bakım.",["Daha pürüzsüz bir sırt cildi","Gözenek temizliği"]],["Bacak ve Ayak Bakım Terapisi","70–80 dk","Gün boyu yükü taşıyan bacak ve ayaklara ritmik, rahatlatıcı dokunuşlar.",["Ağırlık ve yorgunluk hissi","Hafiflik ve ferahlık"]]],
en:[["Back and Neck Skin Care","60 min","A purifying treatment for the skin of the back and neck, with cleansing, exfoliation and a mask.",["Smoother back skin","Clearer pores"]],["Leg and Foot Care Therapy","70–80 min","Rhythmic, soothing strokes for the legs and feet that carry you all day.",["Heaviness and tiredness","Lightness and freshness"]]],
ru:[["Уход за кожей спины и шеи","60 мин","Очищающий уход за кожей спины и шеи: очищение, пилинг и маска.",["Более гладкая кожа спины","Очищение пор"]],["Терапия для ног и стоп","70–80 мин","Ритмичные расслабляющие движения для ног и стоп, которые весь день несут нагрузку.",["Тяжесть и усталость","Лёгкость и свежесть"]]]
};
// Hizmet kartlarinin gorselleri (sirayla)
const HZIMG=["bukkal","headspa","vucut","vucut","cilt","casmara","sirt","bacak"];
// Gercek mesajlar (isimler paylasilmaz). [metin, kaynak, Seray'in cevabi]
const YS=[
 ["Az önce Seray Hanım ile seanstan çıktım. Bu ikinci seansımızdı ve diş sıkma problemi ile uzun yıllardır mücadele eden biri olarak kendimi çok rahatlamış ve sakinleşmiş hissediyorum. Bu işi severek yaptığı her halinden belli oluyor. Yeni seansı sabırsızlıkla bekliyorum. 🌺","Instagram yorumu · Temmuz 2026","Çok teşekkür ederiz güzel düşünceleriniz için 🌿 Yolculuğunuza eşlik etmek ve kendinizi daha iyi hissetmenize katkı sağlayabilmek bizim için en büyük mutluluk."],
 ["Gerçek şifacılar şifalandırma yolunda yorulmazlar, çünkü yaşam amaçları budur ve o amacı gerçekleştirdiklerinde en mutlu insanlar onlardır. Bu sende o kadar bariz görünüyor ki, maşallah 🧿","Instagram mesajı · Temmuz 2026","Kıymetli mesajın için teşekkür ederim ❤️ Tabii ki memnuniyetle beklerim."],
 ["Ellerinin enerjisi zaten insanı kendinden geçirtiyor, bayıldım 🧿 Boynumun ağrısı geçti.","Instagram yorumu · Haziran 2026",""],
 ["Muhteşem bir ruhunuz var. Gözler ve gülüşten belli, maşallah. Şifa sanatları konusunda daha fazla eğitim almalı ve insanlara dokunmalısınız.","Instagram mesajı · Ekim 2026","Bu mesajınız beni çok mutlu etti, bunu görebildiğiniz için gurur duydum 💗 Ellerim hep şifa verebilir, Rabbime çok dua ediyorum."],
 ["Güzel ruh… Kolektife şifa ile hizmet kanalında, bunun farkında olarak yaşam amacını sevgi ile gerçekleştiriyorsun. Ne mutlu sana. İlerlemelerin kolaylıkla olsun ❤️","Instagram mesajı · Kasım 2026","Her an şükür ediyorum, beni tanıştırdığı bu aşk için. Zevkle ve şükranla yürüdüğüm bu yolda kocaman sarılıyorum, kıymetli mesajın için minnettarım."],
 ["Merhaba, tüm vücut masajı yapıyor musunuz? Enerjiniz harika.","Instagram mesajı","Çok teşekkürler. Enerjimin böyle kalbten iyi insanlara geçmesi beni çok çok mutlu ediyor. Sevgi gönderiyorum."],
 ["Videolarınız ne kadar güzel, izlerken bile rahatladım.","Instagram mesajı · Ekim 2026","Çok teşekkürler 🙏"]
];
// Reels (dosya adi, baslik, Instagram adresi)
const RL=[
 ["r01-DfkGb-2N73I","Bukkal Masaj","https://www.instagram.com/reel/DfkGb-2N73I/"],
 ["r02-De6_JwwtLUd","Yüz Masajı","https://www.instagram.com/reel/De6_JwwtLUd/"],
 ["r03-Da77PhrtzzJ","Head Spa","https://www.instagram.com/reel/Da77PhrtzzJ/"],
 ["r04-DcWE_WfxQXj","Derin Doku · İlk Deneyim","https://www.instagram.com/reel/DcWE_WfxQXj/"],
 ["r05-Df1_8vQt2K8","Yüz Lifting Masajı","https://www.instagram.com/reel/Df1_8vQt2K8/"],
 ["r06-Daih0ZCNXog","Diş Sıkma ve Çene","https://www.instagram.com/reel/Daih0ZCNXog/"],
 ["r07-DgF_-yutvFt","Klasik Masaj Ritüeli","https://www.instagram.com/reel/DgF_-yutvFt/"],
 ["r08-Dgpn9RsIb6o","Havlu Masajı","https://www.instagram.com/reel/Dgpn9RsIb6o/"],
 ["r09-DbGJHWiTHLK","Dudak Çevresi Çizgileri","https://www.instagram.com/reel/DbGJHWiTHLK/"],
 ["r10-DfKTlmQNLRd","Bukkal Masaj Nedir?","https://www.instagram.com/reel/DfKTlmQNLRd/"],
 ["r11-Db8UlHpt0Kf","İçindeki Çocuk","https://www.instagram.com/reel/Db8UlHpt0Kf/"],
 ["r12-DdrEo1xtlXP","İçeriden Rahatlama","https://www.instagram.com/reel/DdrEo1xtlXP/"]
];
// Blog yazilari (TR): [dosya, baslik, ozet, gorsel]
const BL=[
 ["bukkal-masaj-nedir","Bukkal masaj nedir, kimler için uygundur?","Ağız içinden ve dışından uygulanan bu özel yüz masajını, seansta neler olduğunu ve kimlere iyi geldiğini anlattık.","bukkal"],
 ["dis-sikma-ve-cene-gerginligi","Diş sıkma ve çene gerginliği: yüzünüz ne anlatıyor?","Gece diş sıkma, sabah çene ağrısı, yüzde gerginlik… Bu döngüyü fark etmek ve yüz kaslarına nazik bir mola vermek.","atmosfer"],
 ["head-spa-nedir","Head Spa nedir? Saç derisinden zihne bir ritüel","Head Spa'nın adımlarını, neden bu kadar rahatlattığını ve seans sonrasında neler hissedebileceğinizi okuyun.","headspa"],
 ["botoks-dolgu-ve-yuz-masaji","Botoks ya da dolgu varken yüz masajı olur mu?","En çok sorulan sorulardan biri. Nelere dikkat etmeli, ne kadar beklemeli, seanstan önce neyi bilmeliyiz?","casmara"],
 ["ameliyat-sonrasi-mld","Ameliyat sonrası lenf drenajı (MLD) neden önemli?","Estetik ameliyatlardan sonra ödem ve şişlik sürecinde hafif, ritmik dokunuşların yeri ve doktor önerisinin önemi.","vucut"],
 ["ilk-seans-oncesi","İlk seansınızdan önce: 7 küçük öneri","Ne giymeli, ne yemeli, neyi söylemeli? İlk seansınızı daha keyifli kılacak küçük hatırlatmalar.","mumlar"]
];
