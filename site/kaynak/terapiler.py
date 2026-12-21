#!/usr/bin/env python3
# Her terapi icin ayri sayfa uretir: site/terapiler/*.html (Turkce)
import pathlib, html, json, urllib.parse
s = pathlib.Path(__file__).parent.parent
(s / 'terapiler').mkdir(exist_ok=True)
V = '20261221'
WA = 'https://wa.me/905425406842'
TAKVIM = 'https://calendar.app.google/NFAoQeJWbPVvZkVj7'

# (dosya, ad, sure, gorsel, oda, kisa, giris, kimler, seans, ilgili blog)
# oda: "r" = Ritüel Masajlar (online takvim), "k" = Klasik Vücut Terapileri (WhatsApp ile talep, onayla kesinleşir), "" = ikisi de
Y = [
("bukkal-masaj", "Bukkal Masaj", "70–80 dk", "bukkal", "r",
 "Ağız içinden ve dışından uygulanan, çene ve yüz kaslarındaki gerginliğe odaklanan özel yüz masajı.",
 ["Bukkal masaj, yüz kaslarına hem dışarıdan hem de ağız içinden ulaşan özel bir yüz masajıdır. Yanak, çene ve dudak çevresindeki kaslar bu uygulamanın odağındadır.",
  "Nazik ve kontrollü dokunuşlar, çiğneme kaslarındaki ve yanak bölgesindeki gerginlik hissine daha derinden ulaşmayı sağlar. Ağız içinden yapılan tüm uygulamalarda her danışan için yeni, tek kullanımlık eldiven kullanılır."],
 ["Çene ve yüz kaslarında gerginlik hissedenler", "Gece ya da gün içinde diş sıkanlar", "Yüzü yorgun ve ödemli görünenler", "Yüz hatlarının daha dinlenmiş görünmesini isteyenler"],
 "Seans boyun, dekolte ve yüzün dışından yapılan hazırlık hareketleriyle başlar. Ardından ağız içi çalışmaya geçilir ve yüz yeniden dışarıdan, lifting hareketleriyle tamamlanır. Genellikle 4 seanslık bir planla başlıyoruz; ilk seansta ihtiyacınızı birlikte değerlendiriyoruz.",
 ("bukkal-masaj-nedir", "Bukkal masaj nedir, kimler için uygundur?")),
("head-spa", "Head Spa Ritüeli", "60 dk", "headspa", "r",
 "Saç derisi, boyun ve omuzlara odaklanan, zihni de dinlendiren arınma ritüeli.",
 ["Head Spa; saç derisine, enseye ve omuzlara odaklanan, suyun, dokunuşun ve sessizliğin buluştuğu bir bakım ritüelidir.",
  "Saç bakımından çok, zihnin yavaşladığı bir moladır. Danışanlarımızın çoğu seansın bir yerinde uykuya daldığını söylüyor."],
 ["Yoğun tempoda çalışanlar", "Baş, boyun ve omuz bölgesinde gerginlik hissedenler", "Uykusuz, yorgun günler geçirenler", "Kendine bir saat hediye etmek isteyen her kadın"],
 "Loş ışık ve sakin bir ortamda saç derisi ve ense ritmik dokunuşlarla rahatlatılır, ardından saç derisi ılık suyla, özel başlıkta yıkanır. Ritüel boyun ve omuz dokunuşlarıyla tamamlanır.",
 ("head-spa-nedir", "Head Spa nedir? Saç derisinden zihne bir ritüel")),
("derin-doku-masaji", "Derin Doku Masajı", "70–80 dk", "vucut", "",
 "Yoğun kas gerginliğine ve düğümlere odaklanan güçlü dokunuşlar.",
 ["Derin doku masajı, kaslardaki yoğun gerginliğe ve düğüm hissine odaklanan, daha güçlü dokunuşlarla yapılan bir masajdır.",
  "Basınç her zaman sizin sınırlarınıza göre ayarlanır; seans boyunca rahatça söyleyebilirsiniz."],
 ["Sırt, boyun ve omuzlarında yoğun gerginlik hissedenler", "Uzun saatler masa başında çalışanlar", "Spor sonrası kaslarında ağırlık hissedenler"],
 "Seans öncesinde gerginliği en çok hissettiğiniz bölgeleri konuşuruz. Masaj bu bölgelere odaklanarak ilerler ve rahatlatıcı dokunuşlarla tamamlanır.",
 None),
("klasik-vucut-terapisi", "Klasik Vücut Terapisi", "70 dk", "vucut", "k",
 "Sıcak taş destekli, lenfatik etkili, bütün bedene yayılan rahatlatıcı masaj.",
 ["Klasik Vücut Terapisi, sıcak taşlarla desteklenen ve lenfatik etkili hareketlerle bütün bedene yayılan rahatlatıcı bir masajdır.",
  "Amacı bedeni gevşetmek, ağırlık hissini hafifletmek ve size yavaş, sakin bir mola vermektir."],
 ["Ödem ve ağırlık hissi yaşayanlar", "Bedensel olarak yorgun hissedenler", "Kendine bütünsel bir rahatlama zamanı ayırmak isteyenler"],
 "Seans sıcak taşların ısısıyla başlar, ritmik ve akıcı hareketlerle tüm bedene yayılır. Klasik vücut terapileri için WhatsApp'tan gün ve saat iletmeniz yeterli; randevunuz uygunluğa göre onaylanarak kesinleşir.",
 None),
("klasik-cilt-bakimi", "Klasik Cilt Bakımı", "70–90 dk", "cilt", "r",
 "Tüm yüz, boyun ve dekolte bakımı; lifting masajıyla tamamlanır.",
 ["Klasik Cilt Bakımı yalnızca yüzü değil, boyun ve dekolteyi de kapsayan bütünlüklü bir bakımdır.",
  "Bakım, yüzün daha dinlenmiş ve canlı görünmesine destek olan bir lifting masajıyla tamamlanır."],
 ["Temiz ve aydınlık görünen bir cilt isteyenler", "Cildinde sıkılaşma hissi arayanlar", "Düzenli bakım alışkanlığı edinmek isteyenler"],
 "Cildiniz temizlenir, ihtiyacına göre bakım adımları uygulanır ve seans lifting masajıyla biter. Seans süresi cildinizin ihtiyacına göre 70–90 dakikadır.",
 None),
("casmara-luks-lifting-masaji", "Casmara Lüks Lifting Masajı", "70 dk", "casmara", "r",
 "Casmara ürünleriyle uygulanan, ürünlü masajla desteklenen lüks lifting bakımı.",
 ["Casmara Lüks Lifting Masajı, Casmara ürünleriyle uygulanan ve ürünlü bir masajla desteklenen lüks bir lifting bakımıdır.",
  "Cildin daha sıkı ve canlı görünmesine destek olur; özel günler öncesinde de sıkça tercih edilir."],
 ["Sıkılaşma ve canlılık hissi arayanlar", "Düğün, davet gibi özel günlere hazırlananlar", "Kendine lüks bir bakım hediye etmek isteyenler"],
 "Cildiniz bakıma hazırlanır, Casmara ürünleri uygulanır ve bakım lifting odaklı bir masajla tamamlanır.",
 ("botoks-dolgu-ve-yuz-masaji", "Botoks ya da dolgu varken yüz masajı olur mu?")),
("sirt-ve-boyun-cilt-bakimi", "Sırt ve Boyun Cilt Bakımı", "60 dk", "sirt", "k",
 "Sırt ve boyun cildini arındıran; temizlik, peeling ve maskeyle ilerleyen özel bakım.",
 ["Sırt ve boyun cildi çoğu zaman bakımda unutulan bölgelerdir. Bu bakım, bu bölgelere özel olarak tasarlandı.",
  "Temizlik, peeling ve maske adımlarıyla cildin arınmasına ve daha pürüzsüz görünmesine destek olur."],
 ["Sırt cildinin daha pürüzsüz görünmesini isteyenler", "Gözenek temizliği arayanlar", "Açık sırtlı bir kıyafet öncesi hazırlık yapanlar"],
 "Sırt ve boyun cildi temizlenir, peeling ile arındırılır ve bakım maskeyle tamamlanır.",
 None),
("bacak-ve-ayak-bakim-terapisi", "Bacak ve Ayak Bakım Terapisi", "70–80 dk", "bacak", "k",
 "Gün boyu yükü taşıyan bacak ve ayaklara ritmik, rahatlatıcı dokunuşlar.",
 ["Bacaklar ve ayaklar gün boyu bütün yükümüzü taşır. Bu terapi, onlara ayrılmış özel bir moladır.",
  "Ritmik ve rahatlatıcı dokunuşlarla ağırlık ve yorgunluk hissinin hafiflemesine destek olur."],
 ["Gün boyu ayakta kalanlar", "Bacaklarında ağırlık ve yorgunluk hissedenler", "Hafiflik ve ferahlık hissi arayanlar"],
 "Seans ayaklardan başlayarak bacaklara doğru ilerleyen ritmik dokunuşlarla devam eder ve rahatlatıcı hareketlerle tamamlanır.",
 None),
("mld-ameliyat-sonrasi", "MLD (Ameliyat Sonrası) · Manuel Lenf Drenajı", "70 dk", "mumlar", "k",
 "Ameliyat sonrası süreçte çok hafif ve ritmik dokunuşlarla uygulanan lenf drenajı; kaldığınız yerde de.",
 ["Manuel Lenf Drenajı (MLD), cilt yüzeyine çok hafif ve ritmik dokunuşlarla uygulanan özel bir tekniktir. Estetik ameliyatlardan sonra ödem ve şişlik döneminde doktorlar tarafından sıkça önerilir.",
  "Seans sayısı ve başlangıç zamanı mutlaka doktorunuzun tavsiyesiyle belirlenir; süre, ameliyat edilen bölgeye göre değişebilir."],
 ["Estetik ameliyat sonrası iyileşme sürecindeki kadınlar", "Doktoru tarafından lenf drenajı önerilenler", "Antalya'ya ameliyat için gelen yabancı danışanlar"],
 "MLD'de kaslara bastırılmaz; hafif, yavaş ve yönlü hareketlerle lenf akışı desteklenir. Yerli ve yabancı kadın danışanlarımıza kaldıkları yerde de hizmet veriyoruz; yabancı danışanlarımız için Konyaaltı'ndaki otel odalarında hizmetimiz açıktır. Ücretlendirme seans planına ve hizmet yerine göre kişiye özel belirlenir.",
 ("ameliyat-sonrasi-mld", "Ameliyat sonrası lenf drenajı (MLD) neden önemli?")),
]

def wa(ad):
    return WA + '?text=' + urllib.parse.quote(f'Merhaba, {ad} hakkında bilgi almak istiyorum.')

def sayfa(f, ad, sure, g, oda, kisa, giris, kimler, seans, blog, digerleri):
    e = html.escape
    if oda == 'r':
        rv = f'<a class="btn" href="{TAKVIM}" target="_blank" rel="noopener">Online randevu al</a>'
        rvnot = 'Online takvimden boş saati seçip hemen randevu alabilirsiniz.'
    elif oda == 'k':
        rv = f'<a class="btn" href="{wa(ad)}" target="_blank" rel="noopener">WhatsApp ile randevu talebi</a>'
        rvnot = "WhatsApp'tan gün ve saat iletin; randevunuz uygunluğa göre onaylanarak kesinleşir."
    else:
        rv = '<a class="btn" href="../index.html#randevu">Randevu al</a>'
        rvnot = "Online takvimden ya da WhatsApp'tan randevu alabilirsiniz."
    ld = {"@context": "https://schema.org", "@type": "Service", "name": ad, "description": kisa,
          "provider": {"@type": "DaySpa", "name": "Seray Şahin Holistic", "url": "https://seraysahin.com/",
                       "address": {"@type": "PostalAddress", "addressLocality": "Konyaaltı", "addressRegion": "Antalya", "addressCountry": "TR"}},
          "areaServed": "Antalya"}
    blog_html = f'<p class="ilgili">İlgili yazı: <a href="../blog/{blog[0]}.html">{e(blog[1])}</a></p>' if blog else ''
    diger = ''.join(f'<a href="{d[0]}.html">{e(d[1])}</a>' for d in digerleri)
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(ad)} · Konyaaltı, Antalya | Seray Şahin Holistic</title>
<meta name="description" content="{e(kisa)} Konyaaltı, Antalya. Yalnızca kadınlara özel. Seans süresi {e(sure)}.">
<meta property="og:title" content="{e(ad)} · Seray Şahin Holistic">
<meta property="og:description" content="{e(kisa)}">
<meta property="og:image" content="https://seraysahin.com/img/{g}.webp">
<link rel="canonical" href="https://seraysahin.com/terapiler/{f}.html">
<meta name="theme-color" content="#3F4636">
<link rel="icon" href="../img/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../site.css?v={V}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header><div class="w">
  <a href="../index.html" aria-label="Seray Şahin"><img src="../img/logo.png" alt="Seray Şahin" width="77" height="60"></a>
  <nav><a class="btn ac" href="../index.html#hizmetler">Tüm terapiler</a><a class="btn" href="../index.html#randevu">Randevu al</a></nav>
</div></header>
<main class="makale terapi">
  <a class="geri" href="../index.html#hizmetler">← Terapiler</a>
  <div class="etiket">Konyaaltı · Antalya · Yalnızca kadınlara özel</div>
  <h1>{e(ad)}</h1>
  <p class="ozet"><span class="sure">{e(sure)}</span> {e(kisa)}</p>
  <img class="kapak" src="../img/{g}.webp" alt="{e(ad)}">
  {''.join(f'<p>{e(p)}</p>' for p in giris)}
  <h2>Kimler için?</h2>
  <ul>{''.join(f'<li>{e(k)}</li>' for k in kimler)}</ul>
  <h2>Seansta neler olur?</h2>
  <p>{e(seans)}</p>
  <h2>Bilmeniz gerekenler</h2>
  <ul><li><b>Süre:</b> {e(sure)}. Seans süresi baştan bellidir ve o zaman tamamen size aittir.</li><li><b>Yalnızca kadınlara</b> hizmet veriyoruz.</li><li><b>Fiyat:</b> Seans planını kişiye göre hazırlıyoruz. Kısa anketi doldurun ya da WhatsApp'tan yazın; size en uygun paketi ve fiyatını iletelim.</li></ul>
  {blog_html}
  <div class="kutu"><p>{e(rvnot)}</p>{rv} <a class="btn ac" href="{wa(ad)}" target="_blank" rel="noopener">WhatsApp'tan sor</a> <a class="btn ac" href="../index.html#anket">Kısa anket</a></div>
  <h2>Diğer terapiler</h2>
  <div class="diger">{diger}</div>
  <p class="uyari">Bu sayfa genel bilgilendirme amaçlıdır; tıbbi tanı ya da tedavi yerine geçmez. Sağlık sorunlarınız için doktorunuza danışın.</p>
</main>
<footer><div class="w"><span>© 2026 Seray Şahin Holistic · Şifa · Denge · Arınma</span><span><a href="https://www.instagram.com/seraysahin.holistic/" target="_blank" rel="noopener">@seraysahin.holistic</a> · <a href="{WA}" target="_blank" rel="noopener">WhatsApp</a></span></div></footer>
<nav class="alt-cubuk" aria-label="Hızlı randevu"><a class="btn" href="../index.html#randevu">Randevu al</a><a class="btn ac" href="{wa(ad)}" target="_blank" rel="noopener">WhatsApp</a></nav>
</body>
</html>
"""

for i, (f, ad, sure, g, oda, kisa, giris, kimler, seans, blog) in enumerate(Y):
    dig = [(d[0], d[1]) for d in Y if d[0] != f]
    (s / 'terapiler' / f'{f}.html').write_text(sayfa(f, ad, sure, g, oda, kisa, giris, kimler, seans, blog, dig))
print(len(Y), 'terapi sayfasi')
