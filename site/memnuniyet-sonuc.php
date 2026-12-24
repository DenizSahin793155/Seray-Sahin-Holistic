<?php
// Memnuniyet anketi sonuçları (şifreli). Şifrenin özeti ../memnuniyet/parola.txt içinde durur, depoda yoktur.
$SORULAR = ['Randevu almak kolaydı', 'Sıcak ve güler yüzlü karşılandım', 'Mekân temiz ve hijyenikti', 'Seray ihtiyacımı dikkatle dinledi', 'Kendimi güvende hissettim', 'Dokunuşların baskısı uygundu', 'Seans söylenen süre kadar sürdü', 'Kendimi daha iyi hissettim', 'Ödediğim ücrete değdi', 'Yakınlarıma tavsiye ederim'];
$dir = dirname(__DIR__) . '/memnuniyet';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
session_name('memnuniyet');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();

$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
$sayi = fn(float $x) => number_format($x, 1, ',', '');
$ort = fn(array $a) => $a ? array_sum($a) / count($a) : 0.0;

$ozet = trim((string)@file_get_contents("$dir/parola.txt"));
$hata = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['parola'])) {
    // 15 dakikada en çok 10 yanlış deneme
    $f = fopen("$dir/deneme.json", 'c+');
    if ($f) flock($f, LOCK_EX);
    $dn = $f ? json_decode(stream_get_contents($f), true) : null;
    if (!is_array($dn) || $dn['bas'] < time() - 900) $dn = ['bas' => time(), 'n' => 0];
    if (!$f || $dn['n'] >= 10) {
        $hata = 'Çok fazla yanlış deneme oldu. 15 dakika sonra yeniden deneyin.';
    } elseif ($ozet !== '' && is_string($_POST['parola']) && password_verify(trim($_POST['parola']), $ozet)) {
        session_regenerate_id(true);
        $_SESSION['giris'] = true;
        header('Location: memnuniyet-sonuc.php');
        exit;
    } else {
        $dn['n']++;
        rewind($f);
        ftruncate($f, 0);
        fwrite($f, json_encode($dn));
        $hata = 'Şifre yanlış.';
    }
}
if (isset($_GET['cikis'])) {
    $_SESSION = [];
    session_destroy();
    header('Location: memnuniyet-sonuc.php');
    exit;
}
$giris = !empty($_SESSION['giris']);

$K = [];
if ($giris) foreach (@file("$dir/cevaplar.jsonl", FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $s) {
    $r = json_decode($s, true);
    if (is_array($r) && count($r['p'] ?? []) === 10) $K[] = $r;
}

if ($giris && isset($_GET['csv'])) {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="memnuniyet-anketi.csv"');
    $o = fopen('php://output', 'w');
    fwrite($o, "\xEF\xBB\xBF");
    $yaz = fn(array $a) => fputcsv($o, array_map(fn($v) => preg_match('/^[=+\-@\t]/', (string)$v) ? "'" . $v : $v, $a), ';', '"', '');
    $yaz(array_merge(['Tarih'], $SORULAR, ['Ortalama', 'Yorum', 'Paylaşım izni', 'Dil']));
    foreach ($K as $r) $yaz(array_merge([$r['tarih']], $r['p'], [$sayi($ort($r['p'])), $r['yorum'], $r['izin'] ? 'Evet' : 'Hayır', $r['dil']]));
    exit;
}
?><!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Anket Sonuçları | Seray Şahin Holistic</title>
<link rel="icon" href="img/favicon.png" type="image/png">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css?v=20261221">
<style>
.son{max-width:820px;margin:0 auto;padding:36px 16px 72px}
.son h1{font-size:clamp(36px,6vw,50px);color:var(--zeytin)}
.son h2{font-size:30px;margin:40px 0 14px}
.ozet{display:flex;flex-wrap:wrap;gap:8px 36px;margin:18px 0 0}
.ozet b{display:block;font:500 46px/1.1 "Cormorant Garamond",serif;color:var(--zeytin)}
.ozet span{color:var(--soft);font-size:15px}
.sr{display:grid;grid-template-columns:minmax(0,1fr) 42px;gap:4px 12px;padding:12px 0;border-bottom:1px solid rgba(138,113,70,.22)}
.sr b{font-weight:500;text-align:right;color:var(--zeytin)}
.cb{grid-column:1/-1;height:8px;border-radius:8px;background:rgba(63,70,54,.12);overflow:hidden}
.cb i{display:block;height:100%;background:var(--zeytin)}
.sr small{grid-column:1/-1;color:var(--soft);font-size:13.5px}
.yr{background:#fff;border:1px solid rgba(138,113,70,.22);border-radius:16px;padding:18px 20px;margin-bottom:12px}
.yr p{margin:0 0 8px;white-space:pre-line;overflow-wrap:anywhere}
.yr small{color:var(--soft);font-size:14px}
</style>
</head>
<body>
<header><div class="w">
  <a href="index.html" aria-label="Seray Şahin"><img src="img/logo.png" alt="Seray Şahin" width="77" height="60"></a>
  <?php if ($giris): ?><nav><a class="btn ac" href="?cikis=1">Çıkış</a></nav><?php endif ?>
</div></header>
<main class="son">
<h1>Anket sonuçları</h1>
<?php if (!$giris): ?>
<form method="post" style="margin-top:24px;gap:16px">
  <div><label for="parola">Şifre</label><input type="password" id="parola" name="parola" required autocomplete="current-password" style="width:100%;font:300 16px Jost,sans-serif;padding:12px 14px;border:1px solid rgba(63,70,54,.28);border-radius:12px;background:var(--krem);margin-top:10px"></div>
  <?php if ($hata): ?><div class="hata" role="alert"><?= $e($hata) ?></div><?php endif ?>
  <button class="btn" type="submit">Sonuçları gör</button>
</form>
<?php elseif (!$K): ?>
<p>Henüz cevap yok. Anketin linkini danışanlarınıza gönderdiğinizde sonuçlar burada görünür: seraysahin.com/memnuniyet.html</p>
<?php else: ?>
<div class="ozet">
  <div><b><?= $sayi($ort(array_merge(...array_column($K, 'p')))) ?> / 5</b><span>Genel ortalama</span></div>
  <div><b><?= count($K) ?></b><span>Cevap sayısı</span></div>
</div>
<h2>Cümlelere göre ortalama</h2>
<?php foreach ($SORULAR as $i => $s): $a = array_map(fn($r) => $r['p'][$i], $K); $c = array_count_values($a); ?>
<div class="sr"><span><?= $e($s) ?></span><b><?= $sayi($ort($a)) ?></b><div class="cb"><i style="width:<?= round($ort($a) * 20, 1) ?>%"></i></div>
<small><?= implode(' · ', array_map(fn($n) => "$n puan: " . ($c[$n] ?? 0), [5, 4, 3, 2, 1])) ?></small></div>
<?php endforeach ?>
<h2>Yorumlar</h2>
<?php $var = false; foreach (array_reverse($K) as $r): if ($r['yorum'] === '') continue; $var = true; ?>
<div class="yr"><p><?= $e($r['yorum']) ?></p><small><?= $e(date('d.m.Y H:i', strtotime($r['tarih']))) ?> · Ortalama <?= $sayi($ort($r['p'])) ?> · <?= $r['izin'] ? 'İsimsiz paylaşılabilir' : 'Paylaşım izni yok' ?></small></div>
<?php endforeach; if (!$var): ?><p>Henüz yorum yazan olmadı.</p><?php endif ?>
<p style="margin-top:28px"><a class="btn ac" href="?csv=1">Excel için indir</a></p>
<?php endif ?>
</main>
</body>
</html>
