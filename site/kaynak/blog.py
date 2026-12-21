#!/usr/bin/env python3
# Blog yazilarini uretir: site/blog/*.html
import pathlib, html
s = pathlib.Path(__file__).parent.parent
(s / 'blog').mkdir(exist_ok=True)

Y = [
("bukkal-masaj-nedir", "Bukkal masaj nedir, kimler için uygundur?", "bukkal",
 "Ağız içinden ve dışından uygulanan bukkal masajı, seansta neler olduğunu ve kimlere iyi geldiğini anlattık.",
 """<p>Bukkal masaj, yüz kaslarına hem dışarıdan hem de ağız içinden ulaşan özel bir yüz masajıdır. "Bukkal" kelimesi yanak anlamına gelir; yanak, çene ve dudak çevresindeki kaslar bu uygulamanın odağındadır.</p>
<h2>Neden ağız içinden?</h2>
<p>Yüzün bazı kasları dışarıdan yapılan masajla tam olarak çalışılamaz. Ağız içinden yapılan nazik ve kontrollü dokunuşlar, çiğneme kasları ve yanak bölgesindeki gerginliğe daha derinden ulaşmamızı sağlar. Tüm ağız içi uygulamalarda her danışan için yeni, tek kullanımlık eldiven kullanılır.</p>
<h2>Seansta neler oluyor?</h2>
<p>Seans önce boyun, dekolte ve yüzün dışından yapılan hazırlık hareketleriyle başlar. Ardından ağız içi çalışmaya geçilir ve yüz yeniden dışarıdan, lifting hareketleriyle tamamlanır. Bir bukkal masaj seansı 70–80 dakika sürer.</p>
<h2>Kimler için uygun?</h2>
<ul><li>Çene ve yüz kaslarında gerginlik hissedenler</li><li>Gece ya da gün içinde diş sıkanlar</li><li>Yüzü yorgun ve ödemli görünenler</li><li>Yüz hatlarının daha dinlenmiş görünmesini isteyenler</li><li>Kendine gerçekten yavaş bir bakım zamanı ayırmak isteyen her kadın</li></ul>
<h2>Kaç seans gerekir?</h2>
<p>Her yüz farklıdır. Genellikle 4 seanslık bir planla başlıyoruz; ilk seansta ihtiyacınızı birlikte değerlendiriyoruz.</p>"""),
("dis-sikma-ve-cene-gerginligi", "Diş sıkma ve çene gerginliği: yüzünüz ne anlatıyor?", "atmosfer",
 "Gece diş sıkma, sabah çene ağrısı, yüzde gerginlik… Bu döngüyü fark etmek ve yüz kaslarına nazik bir mola vermek.",
 """<p>"Sık dişini" sözünü hepimiz biliriz. Stresli günlerde farkında olmadan dişlerimizi sıkar, omuzlarımızı kaldırır, çenemizi kilitleriz. Bu alışkanlık zamanla çene ve yüz kaslarında yoğun bir gerginlik hissine dönüşebilir.</p>
<h2>Belirtileri tanıyın</h2>
<ul><li>Sabahları çenede ya da şakaklarda yorgunluk</li><li>Gün içinde dişlerin birbirine bastırıldığını fark etmek</li><li>Yüzün alt kısmında sertlik ve dolgunluk hissi</li><li>Boyun ve omuzlara yayılan gerginlik</li></ul>
<h2>Yüz kaslarına bir mola</h2>
<p>Bukkal masajda çiğneme kaslarına hem dışarıdan hem ağız içinden nazikçe ulaşılır. Diş sıkma şikâyetiyle gelen pek çok danışanımız, seans sonrasında çenesinin ve yüzünün çok daha rahatladığını paylaşıyor. Bir danışanımızın sözleriyle: "Diş sıkma problemi ile uzun yıllardır mücadele eden biri olarak kendimi çok rahatlamış ve sakinleşmiş hissediyorum."</p>
<h2>Günlük küçük hatırlatmalar</h2>
<ul><li>Gün içinde dilinizi damağınıza yaslayıp dişlerinizi aralık tutmayı deneyin.</li><li>Ekran başında omuzlarınızı arada bir indirip derin nefes alın.</li><li>Yatmadan önce birkaç dakika yüzünüzü ve boynunuzu yumuşakça ovun.</li></ul>
<p>Bukkal masaj tıbbi bir tedavi değildir. Ağrınız şiddetliyse ya da çene ekleminizde sorun olduğunu düşünüyorsanız diş hekiminize de danışmanızı öneririz.</p>"""),
("head-spa-nedir", "Head Spa nedir? Saç derisinden zihne bir ritüel", "headspa",
 "Head Spa'nın adımlarını, neden bu kadar rahatlattığını ve seans sonrasında neler hissedebileceğinizi okuyun.",
 """<p>Head Spa, saç derisine, enseye ve omuzlara odaklanan; suyun, dokunuşun ve sessizliğin buluştuğu bir bakım ritüelidir. Saç bakımından çok, zihnin yavaşladığı bir mola gibidir.</p>
<h2>Adım adım Head Spa</h2>
<ul><li><b>Karşılama:</b> Loş ışık, sakin bir müzik ve size ayrılmış bir saat.</li><li><b>Saç derisi masajı:</b> Ritmik, özenli dokunuşlarla saç derisi ve ense rahatlatılır.</li><li><b>Ilık su ritüeli:</b> Saç derisi ılık suyla, özel başlıkta yıkanır.</li><li><b>Boyun ve omuzlar:</b> Gün boyu biriken yük hafifletilir.</li><li><b>Tamamlanma:</b> Bir nefes, bir su ve acele etmeden kapanış.</li></ul>
<p>Head Spa Ritüeli 60 dakika sürer.</p>
<h2>Neden bu kadar rahatlatıyor?</h2>
<p>Baş, boyun ve omuzlar stresin en çok biriktiği bölgelerdendir. Saç derisine yapılan yavaş dokunuşlar ve suyun sesi, bedenin "dinlenme" moduna geçmesine yardımcı olur. Danışanlarımızın çoğu seansın bir yerinde uykuya daldığını söylüyor.</p>
<h2>Kimler için?</h2>
<p>Yoğun tempoda çalışanlar, baş bölgesinde gerginlik hissedenler, uykusuz günler geçirenler ve sadece kendine bir saat hediye etmek isteyen herkes için.</p>"""),
("botoks-dolgu-ve-yuz-masaji", "Botoks ya da dolgu varken yüz masajı olur mu?", "casmara",
 "En çok sorulan sorulardan biri. Nelere dikkat etmeli, ne kadar beklemeli, seanstan önce neyi bilmeliyiz?",
 """<p>Mesajlarda en sık karşılaştığımız sorulardan biri: "Botoksum var, yüz masajı yaptırabilir miyim?" Kısa cevap: Çoğu zaman evet, ama doğru zamanlama ve açık iletişimle.</p>
<h2>Botoks dokuların rahatlamasına engel değil</h2>
<p>Yüzünüzde botoks ya da dolgu olması, kaslarınızın ve dokularınızın masajla rahatlamasına engel değildir. Yüz masajı, işlemlerin yapılmadığı bölgelerde de gerginliği yumuşatmaya ve yüzün dinlenmiş görünmesine destek olabilir.</p>
<h2>Ne kadar beklemeli?</h2>
<p>Yeni yapılan bir botoks ya da dolgu işleminden sonra, doktorunuzun önerdiği süre kadar beklemenizi öneriyoruz. Bu süre işleme ve kişiye göre değişebilir; en doğru bilgiyi işlemi yapan doktorunuz verir.</p>
<h2>Seanstan önce bize mutlaka söyleyin</h2>
<ul><li>Hangi işlemi, hangi bölgeye ve ne zaman yaptırdığınızı</li><li>Varsa hassasiyetlerinizi ve kullandığınız ilaçları</li></ul>
<p>Bu bilgilerle uygulamayı size göre planlar, işlem yapılan bölgelerde basıncı ve hareketleri buna göre ayarlarız.</p>"""),
("ameliyat-sonrasi-mld", "Ameliyat sonrası lenf drenajı (MLD) neden önemli?", "vucut",
 "Estetik ameliyatlardan sonra ödem ve şişlik sürecinde hafif, ritmik dokunuşların yeri ve doktor önerisinin önemi.",
 """<p>Manuel Lenf Drenajı (MLD), cilt yüzeyine çok hafif ve ritmik dokunuşlarla uygulanan özel bir tekniktir. Estetik ameliyatlardan sonra ödem ve şişlik döneminde doktorlar tarafından sıkça önerilir.</p>
<h2>Nasıl uygulanır?</h2>
<p>MLD klasik masajdan çok farklıdır: Kaslara bastırılmaz, derin baskı uygulanmaz. Hafif, yavaş ve yönlü hareketlerle lenf akışının desteklenmesi amaçlanır. Bir seans 70 dakika sürer.</p>
<h2>Kaç seans, ne zaman?</h2>
<p>Seans sayısı ve başlangıç zamanı mutlaka doktorunuzun tavsiyesiyle belirlenir. Süre, ameliyat edilen bölgeye göre değişebilir.</p>
<h2>Kaldığınız yerde hizmet</h2>
<p>Ameliyat sonrası dönemde dışarı çıkmak zor olabilir. Bu yüzden yerli ve yabancı kadın danışanlarımıza kaldıkları yerde de hizmet veriyoruz; yabancı danışanlarımız için Konyaaltı'ndaki otel odalarında hizmetimiz açıktır.</p>
<p>Ücretlendirme seans planına ve hizmet yerine göre kişiye özel belirlenir. Bilgi almak için WhatsApp'tan yazabilirsiniz.</p>"""),
("ilk-seans-oncesi", "İlk seansınızdan önce: 7 küçük öneri", "mumlar",
 "Ne giymeli, ne yemeli, neyi söylemeli? İlk seansınızı daha keyifli kılacak küçük hatırlatmalar.",
 """<p>İlk seansa gelirken aklınızda soru işaretleri olması çok doğal. Seansınızın daha keyifli geçmesi için birkaç küçük öneri:</p>
<ul><li><b>Rahat giyinin.</b> Kolay çıkarılıp giyilebilen kıyafetler tercih edin.</li><li><b>Ağır bir öğünden kaçının.</b> Seanstan hemen önce hafif bir şeyler yemek yeterli.</li><li><b>Biraz erken gelin.</b> 5–10 dakika önce gelmek, nefeslenip ortama alışmanızı sağlar.</li><li><b>Hassasiyetlerinizi paylaşın.</b> Alerjileriniz, yakın zamanda yaptırdığınız işlemler (botoks, dolgu, ameliyat) ve sağlık durumunuz hakkında bize mutlaka bilgi verin.</li><li><b>Makyajı dert etmeyin.</b> Yüz uygulamalarında cildinizi biz temizliyoruz.</li><li><b>Seans sırasında konuşun.</b> Basınç fazla ya da az geliyorsa söylemeniz yeterli; seans sizin sınırlarınıza göre ilerler.</li><li><b>Seans sonrası kendinize alan açın.</b> Bol su için, mümkünse o gün kendinizi yormayın.</li></ul>
<p>Her seansın süresi baştan bellidir ve o zaman tamamen size aittir. Sizi ağırlamayı dört gözle bekliyoruz.</p>"""),
]

def sayfa(f, b, g, o, govde):
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(b)} | Seray Şahin Holistic</title>
<meta name="description" content="{html.escape(o)}">
<meta property="og:title" content="{html.escape(b)}">
<meta property="og:description" content="{html.escape(o)}">
<meta property="og:image" content="https://seraysahin.com/img/{g}.webp">
<link rel="icon" href="../img/favicon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../site.css?v=20261221">
</head>
<body>
<header><div class="w">
  <a href="../index.html" aria-label="Seray Şahin"><img src="../img/logo.png" alt="Seray Şahin" width="77" height="60"></a>
  <nav><a class="btn ac" href="../index.html#blog">Tüm yazılar</a><a class="btn" href="../index.html#randevu">Randevu al</a></nav>
</div></header>
<main class="makale">
  <a class="geri" href="../index.html#blog">← Blog</a>
  <h1>{html.escape(b)}</h1>
  <img class="kapak" src="../img/{g}.webp" alt="" >
  {govde}
  <div class="kutu"><p>Size en uygun uygulamayı birlikte seçelim. Kısa anketi doldurun ya da WhatsApp'tan yazın.</p><a class="btn" href="../index.html#randevu">Online randevu</a> <a class="btn ac" href="https://wa.me/905425406842" target="_blank" rel="noopener">WhatsApp</a></div>
  <p class="uyari">Bu yazı genel bilgilendirme amaçlıdır; tıbbi tanı ya da tedavi yerine geçmez. Sağlık sorunlarınız için doktorunuza danışın.</p>
</main>
<footer><div class="w"><span>© 2026 Seray Şahin Holistic · Şifa · Denge · Arınma</span><span><a href="https://www.instagram.com/seraysahin.holistic/" target="_blank" rel="noopener">@seraysahin.holistic</a></span></div></footer>
<nav class="alt-cubuk" aria-label="Hızlı randevu"><a class="btn" href="../index.html#randevu">Randevu al</a><a class="btn ac" href="https://wa.me/905425406842" target="_blank" rel="noopener">WhatsApp</a></nav>
</body>
</html>
"""

for f, b, g, o, govde in Y:
    (s / 'blog' / f'{f}.html').write_text(sayfa(f, b, g, o, govde))
print(len(Y), 'yazi')
