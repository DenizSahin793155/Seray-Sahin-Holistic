{
const WA="https://wa.me/905425406842";
const T={
tr:{rvE:"İki oda · iki takvim",rvB:"Online randevu",rvP:"İki ayrı seans odamız var. Uygulamanızı seçin; aynı saatte iki odada ayrı randevu alınabilir.",rv1B:"Ritüel Masajlar",rv1P:"Bukkal Masaj, Face Lifting Masajı, Head Spa Terapisi, Cilt Bakım Terapileri ve diğer cilt terapileri. Boş saatleri görün, randevunuzu hemen alın.",rv1A:"Randevu al",rv2B:"Klasik Vücut Terapileri",rv2P:"Sırt ve Boyun Cilt Bakımı, Bacak ve Ayak Bakım Terapisi, Klasik Bütünsel Vücut Terapileri ve MLD (Ameliyat Sonrası). İstediğiniz gün ve saati WhatsApp'tan iletin. Randevunuz uygunluk kontrolünden sonra onayımızla kesinleşir.",rv2A:"Randevu talebi gönder",dlB:"Klasik Vücut Terapileri odası: doluluk",dlP:"Takvimde \"meşgul\" görünen saatler doludur, boş saatler müsaittir. Uygun bir saat seçip yukarıdaki butondan talebinizi gönderin.",rv2M:"Merhaba, Klasik Vücut Terapisi için randevu talep etmek istiyorum.\nGün: \nSaat: \nAdım: ",
 navH:"Hizmetler",navA:"Anket",navI:"İletişim",navR:"Randevu al",
 h1:"Kendinize ayırdığınız <em>en güzel</em> saat.",
 heroP:"Bukkal masajdan Head Spa ritüeline, yüzünüzü, bedeninizi ve zihninizi birlikte ele alan seanslar. Acele yok; her seansın süresi baştan belli, zaman tamamen size ait.",
 cta1:"Online randevu al",cta2:"Hizmetlerim & Sen",r1:"Yalnızca kadınlara özel",r2:"10:00–18:00 arası seanslar",r3:"İki ayrı seans odası",
 oda:"<b>İki ayrı oda, aynı saat.</b> Arkadaşınız, anneniz ya da kardeşinizle birlikte gelin: biriniz klasik vücut terapisini alırken aynı anda Derin Doku Masajı, Bukkal Masaj, Head Spa, Cilt ve Sırt Bakımları ya da Casmara Lüks Lifting Masajı uygulamalarından birini alabilirsiniz.",
 hzB:"Öne Çıkan Terapiler",hzP:"Müşterilerimizin en çok tercih ettiği uygulamalar ve kadınlara özel akşam alanımız. Süreler seans içindeki net uygulama süresidir.",
 not:"Size en uygun uygulamayı birlikte seçelim: yukarıdaki kısa anketi doldurun ya da WhatsApp'tan yazın.",
 anE:"1 dakikalık anket",anB:"En çok merak edilenler",anP:"Cevaplarınız, size en uygun seansı önermemize yardımcı olur. Sorular kısa; istediğinizi boş bırakabilirsiniz. Bitirdiğinizde cevaplarınız WhatsApp üzerinden doğrudan Seray Şahin'e iletilir.",
 soruL:"Aklınızdaki soruyu yazın",soruS:"Ne sormak isterseniz (isteğe bağlı)",soruPh:"Örneğin: Bukkal masaj kaç seansta etkisini gösterir?",adL:"Adınız",adS:"İsteğe bağlı",
 gonder:"Cevaplarımı WhatsApp ile gönder",ipucu:"WhatsApp açılır, cevaplarınız mesaj olarak hazır gelir; sadece “Gönder”e basmanız yeterli. WhatsApp: 0542 540 68 42",
 tesekkur:"Teşekkür ederiz! WhatsApp'ta mesajı göndermeyi unutmayın; size en kısa sürede dönüş yapacağız.",hata:"Lütfen en az bir soruyu cevaplayın.",
 adres:"Adres",harita:"Haritada aç",randevu:"Randevu",takvim:"Online randevu takvimi",tel:"WhatsApp ve telefon:",no:"0542 540 68 42",saatB:"Çalışma saatleri",kadin:"Yalnızca kadın danışanlara hizmet verilir.",slogan:"Şifa · Denge · Arınma",webB:"Web sitesi",webP:"Tüm hizmetler ve detaylar",
 coklu:"Birden fazla seçebilirsiniz",msgBas:"Merhaba, sayfanızdaki anketi doldurdum:",msgSoru:"Sorum:",msgAd:"Adım:",msgTel:"Telefonum:",telL:"Telefon numaranız",telS:"İsteğe bağlı, size dönüş yapabilmemiz için",
 hz:[
  ["Bukkal Masaj","70–80 dk","Ağız içinden ve dışından uygulanan, yüz kaslarını derinden çalıştıran özel masaj.",["Çene ve yüz gerginliği","Daha belirgin yüz hatları"]],
  ["Head Spa Ritual","60 dk","Saç derisi, boyun ve omuzlara odaklanan, zihni de dinlendiren arınma ritüeli.",["Stres ve baş bölgesi gerginliği","Derin rahatlama"]],
  ["Derin Doku Masajı","70–80 dk","Yoğun kas gerginliğine ve düğümlere odaklanan güçlü dokunuşlar.",["Sırt, boyun ve omuz ağrısı","Masa başı yorgunluğu"]],
  ["Klasik Vücut Terapisi","70 dk","Sıcak taş destekli, lenfatik etkili, bütün bedene yayılan rahatlatıcı masaj.",["Ödem ve ağırlık hissi","Bedensel yenilenme"]],
  ["Klasik Cilt Bakımı","70–90 dk","Tüm yüz, boyun ve dekolte bakımı; lifting masajıyla tamamlanır.",["Temiz, aydınlık bir cilt","Sıkılaşma hissi"]],
  ["Casmara Lüks Lifting Masajı","70 dk","Casmara ürünleriyle uygulanan, ürünlü masajla desteklenen lüks lifting bakımı.",["Sıkılaşma ve canlılık","Özel günler öncesi"]],
  ["MLD (Ameliyat Sonrası) · Manuel Lenf Drenajı","70 dk","Ameliyat sonrası iyileşmeyi destekleyen, çok hafif ve ritmik dokunuşlarla uygulanan lenf drenajı. Seans sayısı ve süresi doktor tavsiyesiyle belirlenir; süre, ameliyat edilen bölgeye göre değişebilir. Yerli ve yabancı kadın hastalarımıza konakladıkları yerde de özel hizmet veriyoruz; yabancı hastalarımız için Konyaaltı'ndaki otel odalarında hizmetimiz açıktır. Ücretlendirme, seans planına ve hizmet yerine göre kişiye özel belirlenir.",["Ameliyat sonrası ödem ve şişkinlik","Otelde ya da evde, yalnızca kadınlara"],"MLD (Ameliyat Sonrası) için WhatsApp'tan bilgi alın","Merhaba, MLD (Ameliyat Sonrası, manuel lenf drenajı) hakkında bilgi almak istiyorum."],
  ["Akşam Programları","3 saat · 3–4 kişi","Özel bahçeli bir ev ortamında, akşam saatlerinde yalnızca sizin kadın grubunuza ayrılan bir alan: masaj, dinlenme, film, müzik ve ikramlar. Hafta içi her akşam yalnızca bir grup ağırlanır. Süre isteğe göre belirlenir; programınızı birlikte konuşalım.",["Masaj, film, müzik ve ikramlar","Hafta içi her akşam tek grup"],"Akşam programı için WhatsApp'tan yazın","Merhaba, 3 saatlik kadınlara özel akşam programı hakkında bilgi almak istiyorum.","Unutma, sadece kadınlar için"]
 ],
 bilmiyorum:"Henüz bilmiyorum, önerin",ekstra:["Sırt ve Boyun Bakımı","Bacak ve Ayak Bakımı"],
 q:{sorun:["Sizi en çok ne rahatsız ediyor?",["Yüzde sarkma, yorgun görünüm","Çene gerginliği, diş sıkma","Sırt, boyun, omuz ağrısı","Stres, uykusuzluk","Ödem, şişkinlik","Cilt matlığı, gözenekler","Sadece kendime vakit ayırmak istiyorum"]],
  hizmet:["Hangi uygulama ilginizi çekiyor?"],
  sure:["Bir seans için ne kadar vakit ayırabilirsiniz?",["45–60 dk","70–90 dk","90 dk ve üzeri"]],
  siklik:["Ne sıklıkla bakım yaptırmak istersiniz?",["Haftada bir","İki haftada bir","Ayda bir","Özel günlerden önce"]],
  saat:["Size en uygun zaman hangisi?",["Sabah","Öğle","Akşam","Hafta sonu"]],
  merak:["Seans öncesi en çok neyi merak edersiniz?",["Ne kadar sürede sonuç alırım?","Kaç seans gerekir?","Seans ağrılı mı?","Seans sonrası ne yapmalıyım?","Hangi ürünler kullanılıyor?"]],
  yer:["Nerede yaşıyorsunuz?",["Konyaaltı","Muratpaşa","Antalya'nın başka bir yeri","Antalya'da tatildeyim"]]}
},
en:{rvE:"Two rooms · two calendars",rvB:"Online booking",rvP:"We have two separate treatment rooms. Choose your treatment; two people can book the same time in different rooms.",rv1B:"Ritual Massages",rv1P:"Buccal Massage, Face Lifting Massage, Head Spa Therapy, Skin Care Therapies and other skin therapies. See free times and book instantly.",rv1A:"Book now",rv2B:"Classic Body Therapies",rv2P:"Back and Neck Skin Care, Leg and Foot Care Therapy, Classic Holistic Body Therapies and MLD (Post-Surgery). Send us your preferred day and time on WhatsApp. Your booking is confirmed once we have checked availability.",rv2A:"Send a booking request",dlB:"Classic Body Therapy room: availability",dlP:"Times marked \"busy\" are taken; empty times are free. Pick a free time and send your request with the button above.",rv2M:"Hello, I would like to request a Classic Body Therapy appointment.\nDay: \nTime: \nName: ",
 navH:"Treatments",navA:"Survey",navI:"Contact",navR:"Book now",
 h1:"The <em>most beautiful</em> hour you give yourself.",
 heroP:"From buccal massage to the Head Spa ritual, sessions that care for your face, body and mind together. No rush: the length of every session is clear from the start, and the time is entirely yours.",
 cta1:"Book online",cta2:"My Treatments & You",r1:"Women only",r2:"Sessions 10:00–18:00",r3:"Two separate treatment rooms",
 oda:"<b>Two rooms, same time.</b> Come with a friend, your mother or your sister: while one of you enjoys a classic body therapy, Deep Tissue Massage, Buccal Massage, Head Spa, Facial and Back Treatments or Casmara Luxury Lifting Massage can be enjoyed at the same time.",
 hzB:"Signature Therapies",hzP:"Our guests' favourite treatments and our women-only evening space. Durations show the actual treatment time.",
 not:"Let's choose the right treatment for you together: fill in the short survey above or message us on WhatsApp.",
 anE:"1-minute survey",anB:"What people ask most",anP:"Your answers help us suggest the session that suits you best. The questions are short and you can skip any of them. When you finish, your answers go directly to Seray Şahin via WhatsApp.",
 soruL:"Write your question",soruS:"Anything you'd like to ask (optional)",soruPh:"For example: after how many sessions does buccal massage show results?",adL:"Your name",adS:"Optional",
 gonder:"Send my answers via WhatsApp",ipucu:"WhatsApp opens with your answers ready as a message; just tap “Send”. WhatsApp: +90 542 540 68 42",
 tesekkur:"Thank you! Don't forget to send the message in WhatsApp; we'll get back to you soon.",hata:"Please answer at least one question.",
 adres:"Address",harita:"Open in maps",randevu:"Booking",takvim:"Online booking calendar",tel:"WhatsApp and phone:",no:"+90 542 540 68 42",saatB:"Opening hours",kadin:"We serve women only.",slogan:"Healing · Balance · Purification",webB:"Website",webP:"All treatments and details",
 coklu:"You can choose more than one",msgBas:"Hello, I filled in the survey on your page:",msgSoru:"My question:",msgAd:"My name:",msgTel:"My phone:",telL:"Your phone number",telS:"Optional, so we can get back to you",
 hz:[
  ["Buccal Massage","70–80 min","A special facial massage applied from inside and outside the mouth, working the facial muscles deeply.",["Jaw and facial tension","More defined facial contours"]],
  ["Head Spa Ritual","60 min","A cleansing ritual for the scalp, neck and shoulders that also lets the mind rest.",["Stress and head tension","Deep relaxation"]],
  ["Deep Tissue Massage","70–80 min","Firm, focused work on intense muscle tension and knots.",["Back, neck and shoulder pain","Desk-work fatigue"]],
  ["Classic Body Therapy","70 min","A relaxing full-body massage with warm stones and a lymphatic effect.",["Swelling and heaviness","Physical renewal"]],
  ["Classic Facial","70–90 min","Care for the whole face, neck and décolleté, finished with a lifting massage.",["Clean, radiant skin","A firmer feel"]],
  ["Casmara Luxury Lifting Massage","70 min","A luxury lifting treatment with Casmara products, supported by a massage.",["Firmness and vitality","Before special occasions"]],
  ["MLD (Post-Surgery) · Manual Lymphatic Drainage","70 min","Lymphatic drainage with very light, rhythmic strokes that supports recovery after surgery. The number and length of sessions are set on your doctor's advice, and the duration may vary with the operated area. We also offer private care where local and international patients are staying; for international patients, we visit hotel rooms in Konyaaltı. Pricing is set individually, depending on the session plan and location.",["Post-surgery swelling and puffiness","At your hotel or home, women only"],"Ask about MLD (Post-Surgery) on WhatsApp","Hello, I'd like information about MLD (Post-Surgery, manual lymphatic drainage)."],
  ["Evening Programmes","3 hours · 3–4 women","In a home setting with a private garden, an evening space reserved only for your group of women: massage, relaxation, films, music and refreshments. Only one group is hosted each weekday evening. The length is flexible; let's plan your evening together.",["Massage, films, music and refreshments","One group per weekday evening"],"Message us on WhatsApp about the evening programme","Hello, I'd like information about the 3-hour women-only evening programme.","Remember: for women only"]
 ],
 bilmiyorum:"Not sure yet, please suggest",ekstra:["Back and Neck Care","Leg and Foot Care"],
 q:{sorun:["What bothers you most?",["Sagging, tired-looking face","Jaw tension, teeth clenching","Back, neck, shoulder pain","Stress, poor sleep","Swelling, puffiness","Dull skin, pores","I just want time for myself"]],
  hizmet:["Which treatment interests you?"],
  sure:["How much time can you set aside for a session?",["45–60 min","70–90 min","90 min or more"]],
  siklik:["How often would you like treatments?",["Once a week","Every two weeks","Once a month","Before special occasions"]],
  saat:["Which time suits you best?",["Morning","Midday","Evening","Weekend"]],
  merak:["What do you wonder about most before a session?",["How soon will I see results?","How many sessions do I need?","Is the session painful?","What should I do after the session?","Which products are used?"]],
  yer:["Where do you live?",["Konyaaltı","Muratpaşa","Elsewhere in Antalya","I'm on holiday in Antalya"]]}
},
ru:{rvE:"Две комнаты · два календаря",rvB:"Онлайн-запись",rvP:"У нас две отдельные комнаты. Выберите процедуру: в одно и то же время можно записаться в разные комнаты.",rv1B:"Ритуальные массажи",rv1P:"Буккальный массаж, массаж Face Lifting, терапия Head Spa, терапии по уходу за кожей и другие терапии для кожи. Смотрите свободное время и записывайтесь сразу.",rv1A:"Записаться",rv2B:"Классические терапии тела",rv2P:"Уход за кожей спины и шеи, терапия для ног и стоп, классические холистические терапии тела и MLD (после операции). Напишите в WhatsApp желаемый день и время. Запись подтверждается после проверки свободного времени.",rv2A:"Отправить заявку",dlB:"Комната классического массажа: занятость",dlP:"Время с отметкой «занято» уже занято, пустое время свободно. Выберите свободное время и отправьте заявку кнопкой выше.",rv2M:"Здравствуйте, хочу записаться на классическую терапию тела.\nДень: \nВремя: \nИмя: ",
 navH:"Услуги",navA:"Опрос",navI:"Контакты",navR:"Записаться",
 h1:"<em>Самый прекрасный</em> час, который вы дарите себе.",
 heroP:"От буккального массажа до ритуала Head Spa — сеансы, в которых забота о лице, теле и душе соединяется вместе. Без спешки: продолжительность каждого сеанса известна заранее, и это время принадлежит только вам.",
 cta1:"Записаться онлайн",cta2:"Мои процедуры и вы",r1:"Только для женщин",r2:"Сеансы с 10:00 до 18:00",r3:"Два отдельных кабинета",
 oda:"<b>Два кабинета, одно время.</b> Приходите вместе с подругой, мамой или сестрой: пока одна из вас проходит классическую терапию тела, в это же время можно получить глубокий массаж тканей, буккальный массаж, Head Spa, уход за лицом и спиной или роскошный лифтинг-массаж Casmara.",
 hzB:"Избранные терапии",hzP:"Самые любимые процедуры наших гостей и наше вечернее пространство только для женщин. Указано чистое время процедуры.",
 not:"Давайте вместе подберём подходящую вам процедуру: заполните короткий опрос выше или напишите нам в WhatsApp.",
 anE:"Опрос на 1 минуту",anB:"Самые частые вопросы",anP:"Ваши ответы помогут нам предложить сеанс, который подойдёт именно вам. Вопросы короткие, любой можно пропустить. После заполнения ответы отправляются Seray Şahin напрямую через WhatsApp.",
 soruL:"Напишите ваш вопрос",soruS:"Всё, что хотите спросить (необязательно)",soruPh:"Например: через сколько сеансов буккального массажа виден результат?",adL:"Ваше имя",adS:"Необязательно",
 gonder:"Отправить ответы в WhatsApp",ipucu:"Откроется WhatsApp с готовым сообщением — просто нажмите «Отправить». WhatsApp: +90 542 540 68 42",
 tesekkur:"Спасибо! Не забудьте отправить сообщение в WhatsApp — мы скоро с вами свяжемся.",hata:"Пожалуйста, ответьте хотя бы на один вопрос.",
 adres:"Адрес",harita:"Открыть на карте",randevu:"Запись",takvim:"Онлайн-запись",tel:"WhatsApp и телефон:",no:"+90 542 540 68 42",saatB:"Часы работы",kadin:"Мы принимаем только женщин.",slogan:"Исцеление · Баланс · Очищение",webB:"Сайт",webP:"Все услуги и подробности",
 coklu:"Можно выбрать несколько вариантов",msgBas:"Здравствуйте, я заполнила опрос на вашей странице:",msgSoru:"Мой вопрос:",msgAd:"Меня зовут:",msgTel:"Мой телефон:",telL:"Ваш номер телефона",telS:"Необязательно, чтобы мы могли с вами связаться",
 hz:[
  ["Буккальный массаж","70–80 мин","Особый массаж лица изнутри и снаружи полости рта, глубоко прорабатывающий мышцы лица.",["Напряжение в челюсти и лице","Более чёткий овал лица"]],
  ["Ритуал Head Spa","60 мин","Очищающий ритуал для кожи головы, шеи и плеч, который также дарит отдых разуму.",["Стресс и напряжение в голове","Глубокое расслабление"]],
  ["Глубокий массаж тканей","70–80 мин","Интенсивная проработка сильного мышечного напряжения и зажимов.",["Боль в спине, шее и плечах","Усталость от сидячей работы"]],
  ["Классическая терапия тела","70 мин","Расслабляющий массаж всего тела с горячими камнями и лимфодренажным эффектом.",["Отёки и тяжесть","Обновление тела"]],
  ["Классический уход за лицом","70–90 мин","Уход за всем лицом, шеей и зоной декольте, завершающийся лифтинг-массажем.",["Чистая, сияющая кожа","Ощущение подтянутости"]],
  ["Роскошный лифтинг-массаж Casmara","70 мин","Роскошный лифтинг-уход с продукцией Casmara и массажем.",["Упругость и сияние","Перед особыми событиями"]],
  ["MLD (после операции) · Ручной лимфодренаж","70 мин","Лимфодренаж очень лёгкими ритмичными движениями, поддерживающий восстановление после операции. Количество и продолжительность сеансов определяются по рекомендации врача; время может меняться в зависимости от прооперированной зоны. Мы также оказываем эту услугу по месту проживания местных и иностранных пациенток; для иностранных пациенток мы приезжаем в отели Коньяалты. Стоимость рассчитывается индивидуально — в зависимости от плана сеансов и места проведения.",["Отёки после операции","В отеле или дома, только для женщин"],"Узнать о MLD (после операции) в WhatsApp","Здравствуйте, хочу узнать о MLD (после операции, ручном лимфодренаже)."],
  ["Вечерние программы","3 часа · 3–4 женщины","Вечернее пространство в домашней обстановке с собственным садом — только для вашей женской компании: массаж, отдых, фильмы, музыка и угощения. В будние дни мы принимаем только одну группу за вечер. Продолжительность обсуждается индивидуально — давайте спланируем ваш вечер вместе.",["Массаж, фильмы, музыка и угощения","Одна группа в будний вечер"],"Написать в WhatsApp о вечерней программе","Здравствуйте, хочу узнать о 3-часовой вечерней программе только для женщин.","Помните: только для женщин"]
 ],
 bilmiyorum:"Пока не знаю, посоветуйте",ekstra:["Уход за спиной и шеей","Уход за ногами и стопами"],
 q:{sorun:["Что беспокоит вас больше всего?",["Обвисание кожи, усталый вид лица","Напряжение челюсти, сжатие зубов","Боль в спине, шее, плечах","Стресс, плохой сон","Отёки, припухлость","Тусклая кожа, поры","Просто хочу время для себя"]],
  hizmet:["Какая процедура вас интересует?"],
  sure:["Сколько времени вы готовы уделить сеансу?",["45–60 мин","70–90 мин","90 мин и больше"]],
  siklik:["Как часто вы хотели бы проходить процедуры?",["Раз в неделю","Раз в две недели","Раз в месяц","Перед особыми событиями"]],
  saat:["Какое время вам удобнее?",["Утро","День","Вечер","Выходные"]],
  merak:["Что вас больше всего интересует перед сеансом?",["Как скоро будет результат?","Сколько сеансов нужно?","Больно ли во время сеанса?","Что делать после сеанса?","Какие средства используются?"]],
  yer:["Где вы живёте?",["Коньяалты","Муратпаша","В другом районе Анталии","Я в отпуске в Анталии"]]}
}};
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
// 21 Ara eklemeleri: alt cubuk, terapi sayfalari, ihtiyac etiketleri, ilk seans, turist, hediye karti
// Hizmet kartlarinin sirasiyla terapi sayfalari (terapiler/<ad>.html); bos = sayfa yok
const TSLUG=["bukkal-masaj","head-spa","derin-doku-masaji","klasik-vucut-terapisi","klasik-cilt-bakimi","casmara-luks-lifting-masaji","sirt-ve-boyun-cilt-bakimi","bacak-ve-ayak-bakim-terapisi","mld-ameliyat-sonrasi",""];
const EK2={
tr:{mmP:"Bizden seans aldınız mı?",mmA:"Seansınızı değerlendirin",hzD:"Detaylı bilgi →",ihL:"Neye ihtiyacınız var?",navHd:"Hediye Kartı",
 ih:[["Çene gerginliği, diş sıkma",0],["Stres, baş gerginliği",1],["Sırt, boyun, omuz",2],["Ödem, ağırlık hissi",3],["Aydınlık bir cilt",4],["Sıkılaşma, özel gün",5],["Ameliyat sonrası",8],["Arkadaşlarla bir akşam",9]],
 ilE:"İlk kez mi geliyorsunuz?",ilB:"İlk seansınız adım adım",ilA:"İlk seans öncesi 7 öneri →",
 il:[["Randevu","Online takvimden saat seçin ya da WhatsApp'tan yazın. O saat yalnızca size ayrılır."],["Tanışma","Seanstan önce kısa bir sohbetle ihtiyacınızı, hassasiyetlerinizi ve varsa yakın zamandaki işlemlerinizi (botoks, dolgu, ameliyat) konuşuruz."],["Seans","Süre baştan bellidir, acele yoktur. Dokunuşlar sizin sınırlarınıza göre ayarlanır; istediğiniz an söyleyebilirsiniz."],["Sonrası","Biraz dinlenip kendinize gelirsiniz. Size uygun seans planını birlikte konuşuruz."]],
 tuE:"",tuB:"",tuP:"",tu:[],tuA:"",tuW:"",tuM:"",tuH:"",
 hdE:"Hediye Kartı",hdB:"Sevdiğinize bir ritüel hediye edin",hdP:"Seray Şahin Holistic Hediye Kartı ile sevdiğinize 70–90 dakikalık, yalnızca ona ait bir bakım zamanı hediye edin. Bukkal Masaj, Face Lifting, Head Spa ya da profesyonel cilt bakımı arasından en uygun ritüeli birlikte seçelim.",hdA:"Hediye kartı için yazın",hdM:"Merhaba, hediye kartı hakkında bilgi almak istiyorum."},
en:{mmP:"Have you had a session with us?",mmA:"Rate your session",hzD:"Details (in Turkish) →",ihL:"What do you need?",navHd:"Gift Card",
 ih:[["Jaw tension, teeth clenching",0],["Stress, head tension",1],["Back, neck, shoulders",2],["Puffiness, heavy legs",3],["Radiant skin",4],["Firming, a special day",5],["After surgery",8],["An evening with friends",9]],
 ilE:"Coming for the first time?",ilB:"Your first session, step by step",ilA:"7 tips before your first session (Turkish) →",
 il:[["Booking","Pick a time in the online calendar or write to us on WhatsApp. That time is reserved just for you."],["Getting to know you","Before the session we talk briefly about your needs, sensitivities and any recent procedures (Botox, fillers, surgery)."],["Session","The length is clear from the start and there is no rush. Pressure is adjusted to your limits; you can tell us anytime."],["Afterwards","Take a moment to rest. We talk together about the session plan that suits you."]],
 tuE:"Visiting Antalya?",tuB:"On holiday in Konyaaltı",tuP:"Give yourself a calm hour away from the beach and the crowds, in a women-only atelier in Konyaaltı.",
 tu:["Women only: a private, quiet space","Book online in a minute, or simply message us on WhatsApp","After surgery? Manual lymph drainage (MLD) at your hotel in Konyaaltı","Buccal massage, Head Spa, facials and body therapies"],
 tuA:"Book online",tuW:"WhatsApp",tuM:"Hello, I am visiting Antalya and would like information about your treatments.",tuH:"Open in Maps",
 hdE:"Gift Card",hdB:"Gift someone a ritual",hdP:"With a Seray Şahin Holistic Gift Card, give someone you love 70–90 minutes of care that is entirely theirs. Together we choose the right ritual: Buccal Massage, Face Lifting, Head Spa or a professional facial.",hdA:"Ask about a gift card",hdM:"Hello, I would like information about the gift card."},
ru:{mmP:"Вы уже были у нас на сеансе?",mmA:"Оценить сеанс",hzD:"Подробнее (на турецком) →",ihL:"Что вам нужно?",navHd:"Подарочная карта",
 ih:[["Напряжение челюсти, бруксизм",0],["Стресс, напряжение головы",1],["Спина, шея, плечи",2],["Отёки, тяжесть",3],["Сияющая кожа",4],["Лифтинг, особый день",5],["После операции",8],["Вечер с подругами",9]],
 ilE:"Впервые у нас?",ilB:"Ваш первый сеанс шаг за шагом",ilA:"7 советов перед первым сеансом (на турецком) →",
 il:[["Запись","Выберите время в онлайн-календаре или напишите нам в WhatsApp. Это время будет только вашим."],["Знакомство","Перед сеансом мы коротко обсуждаем ваши пожелания, чувствительность и недавние процедуры (ботокс, филлеры, операции)."],["Сеанс","Длительность известна заранее, без спешки. Давление подбирается под вас; вы можете сказать об этом в любой момент."],["После","Немного отдохните. Вместе обсудим подходящий вам план сеансов."]],
 tuE:"Отдыхаете в Анталье?",tuB:"На отдыхе в Коньяалты",tuP:"Подарите себе спокойный час вдали от пляжа и суеты — в ателье только для женщин в Коньяалты.",
 tu:["Только для женщин: тихое, уединённое пространство","Онлайн-запись за минуту или просто напишите нам в WhatsApp","После операции? Лимфодренаж (MLD) в вашем отеле в Коньяалты","Буккальный массаж, Head Spa, уход за лицом и телом"],
 tuA:"Записаться онлайн",tuW:"WhatsApp",tuM:"Здравствуйте, я отдыхаю в Анталье и хотела бы узнать о ваших процедурах.",tuH:"Открыть карту",
 hdE:"Подарочная карта",hdB:"Подарите ритуал",hdP:"С подарочной картой Seray Şahin Holistic подарите близкому человеку 70–90 минут ухода только для неё. Вместе выберем подходящий ритуал: буккальный массаж, Face Lifting, Head Spa или профессиональный уход за лицом.",hdA:"Узнать о подарочной карте",hdM:"Здравствуйте, я хотела бы узнать о подарочной карте."}
};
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
}
