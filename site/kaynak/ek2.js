// 21 Ara eklemeleri: alt cubuk, terapi sayfalari, ihtiyac etiketleri, ilk seans, turist, hediye karti
// Hizmet kartlarinin sirasiyla terapi sayfalari (terapiler/<ad>.html); bos = sayfa yok
const TSLUG=["bukkal-masaj","head-spa","derin-doku-masaji","klasik-vucut-terapisi","klasik-cilt-bakimi","casmara-luks-lifting-masaji","sirt-ve-boyun-cilt-bakimi","bacak-ve-ayak-bakim-terapisi","mld-ameliyat-sonrasi",""];
const EK2={
tr:{hzD:"Detaylı bilgi →",ihL:"Neye ihtiyacınız var?",navHd:"Hediye Kartı",
 ih:[["Çene gerginliği, diş sıkma",0],["Stres, baş gerginliği",1],["Sırt, boyun, omuz",2],["Ödem, ağırlık hissi",3],["Aydınlık bir cilt",4],["Sıkılaşma, özel gün",5],["Ameliyat sonrası",8],["Arkadaşlarla bir akşam",9]],
 ilE:"İlk kez mi geliyorsunuz?",ilB:"İlk seansınız adım adım",ilA:"İlk seans öncesi 7 öneri →",
 il:[["Randevu","Online takvimden saat seçin ya da WhatsApp'tan yazın. O saat yalnızca size ayrılır."],["Tanışma","Seanstan önce kısa bir sohbetle ihtiyacınızı, hassasiyetlerinizi ve varsa yakın zamandaki işlemlerinizi (botoks, dolgu, ameliyat) konuşuruz."],["Seans","Süre baştan bellidir, acele yoktur. Dokunuşlar sizin sınırlarınıza göre ayarlanır; istediğiniz an söyleyebilirsiniz."],["Sonrası","Biraz dinlenip kendinize gelirsiniz. Size uygun seans planını birlikte konuşuruz."]],
 tuE:"",tuB:"",tuP:"",tu:[],tuA:"",tuW:"",tuM:"",tuH:"",
 hdE:"Hediye Kartı",hdB:"Sevdiğinize bir ritüel hediye edin",hdP:"Seray Şahin Holistic Hediye Kartı ile sevdiğinize 70–90 dakikalık, yalnızca ona ait bir bakım zamanı hediye edin. Bukkal Masaj, Face Lifting, Head Spa ya da profesyonel cilt bakımı arasından en uygun ritüeli birlikte seçelim.",hdA:"Hediye kartı için yazın",hdM:"Merhaba, hediye kartı hakkında bilgi almak istiyorum."},
en:{hzD:"Details (in Turkish) →",ihL:"What do you need?",navHd:"Gift Card",
 ih:[["Jaw tension, teeth clenching",0],["Stress, head tension",1],["Back, neck, shoulders",2],["Puffiness, heavy legs",3],["Radiant skin",4],["Firming, a special day",5],["After surgery",8],["An evening with friends",9]],
 ilE:"Coming for the first time?",ilB:"Your first session, step by step",ilA:"7 tips before your first session (Turkish) →",
 il:[["Booking","Pick a time in the online calendar or write to us on WhatsApp. That time is reserved just for you."],["Getting to know you","Before the session we talk briefly about your needs, sensitivities and any recent procedures (Botox, fillers, surgery)."],["Session","The length is clear from the start and there is no rush. Pressure is adjusted to your limits; you can tell us anytime."],["Afterwards","Take a moment to rest. We talk together about the session plan that suits you."]],
 tuE:"Visiting Antalya?",tuB:"On holiday in Konyaaltı",tuP:"Give yourself a calm hour away from the beach and the crowds, in a women-only atelier in Konyaaltı.",
 tu:["Women only: a private, quiet space","Book online in a minute, or simply message us on WhatsApp","After surgery? Manual lymph drainage (MLD) at your hotel in Konyaaltı","Buccal massage, Head Spa, facials and body therapies"],
 tuA:"Book online",tuW:"WhatsApp",tuM:"Hello, I am visiting Antalya and would like information about your treatments.",tuH:"Open in Maps",
 hdE:"Gift Card",hdB:"Gift someone a ritual",hdP:"With a Seray Şahin Holistic Gift Card, give someone you love 70–90 minutes of care that is entirely theirs. Together we choose the right ritual: Buccal Massage, Face Lifting, Head Spa or a professional facial.",hdA:"Ask about a gift card",hdM:"Hello, I would like information about the gift card."},
ru:{hzD:"Подробнее (на турецком) →",ihL:"Что вам нужно?",navHd:"Подарочная карта",
 ih:[["Напряжение челюсти, бруксизм",0],["Стресс, напряжение головы",1],["Спина, шея, плечи",2],["Отёки, тяжесть",3],["Сияющая кожа",4],["Лифтинг, особый день",5],["После операции",8],["Вечер с подругами",9]],
 ilE:"Впервые у нас?",ilB:"Ваш первый сеанс шаг за шагом",ilA:"7 советов перед первым сеансом (на турецком) →",
 il:[["Запись","Выберите время в онлайн-календаре или напишите нам в WhatsApp. Это время будет только вашим."],["Знакомство","Перед сеансом мы коротко обсуждаем ваши пожелания, чувствительность и недавние процедуры (ботокс, филлеры, операции)."],["Сеанс","Длительность известна заранее, без спешки. Давление подбирается под вас; вы можете сказать об этом в любой момент."],["После","Немного отдохните. Вместе обсудим подходящий вам план сеансов."]],
 tuE:"Отдыхаете в Анталье?",tuB:"На отдыхе в Коньяалты",tuP:"Подарите себе спокойный час вдали от пляжа и суеты — в ателье только для женщин в Коньяалты.",
 tu:["Только для женщин: тихое, уединённое пространство","Онлайн-запись за минуту или просто напишите нам в WhatsApp","После операции? Лимфодренаж (MLD) в вашем отеле в Коньяалты","Буккальный массаж, Head Spa, уход за лицом и телом"],
 tuA:"Записаться онлайн",tuW:"WhatsApp",tuM:"Здравствуйте, я отдыхаю в Анталье и хотела бы узнать о ваших процедурах.",tuH:"Открыть карту",
 hdE:"Подарочная карта",hdB:"Подарите ритуал",hdP:"С подарочной картой Seray Şahin Holistic подарите близкому человеку 70–90 минут ухода только для неё. Вместе выберем подходящий ритуал: буккальный массаж, Face Lifting, Head Spa или профессиональный уход за лицом.",hdA:"Узнать о подарочной карте",hdM:"Здравствуйте, я хотела бы узнать о подарочной карте."}
};
