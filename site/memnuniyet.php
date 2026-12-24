<?php
// Memnuniyet anketi cevabını kaydeder. Kayıtlar web'den açılamayan ../memnuniyet klasöründe durur.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function bitir(int $kod, bool $ok): never {
    http_response_code($kod);
    echo json_encode(['ok' => $ok]);
    exit;
}
function metin($v, int $uzunluk): string {
    $s = is_string($v) ? $v : '';
    $s = preg_replace('/[\x00-\x08\x0B-\x1F\x7F]/u', '', $s) ?? '';
    return trim(mb_substr($s, 0, $uzunluk, 'UTF-8'));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') bitir(405, false);
$ham = file_get_contents('php://input', false, null, 0, 20001);
$d = strlen($ham) > 20000 ? null : json_decode($ham, true);
if (!is_array($d)) bitir(400, false);
if (!empty($d['web'])) bitir(200, true); // robot tuzağı: kaydetmeden geç

$p = $d['p'] ?? null;
if (!is_array($p) || !array_is_list($p) || count($p) !== 10) bitir(400, false);
foreach ($p as $v) if (!is_int($v) || $v < 1 || $v > 5) bitir(400, false);

$dir = dirname(__DIR__) . '/memnuniyet';
if (!is_dir($dir) && !@mkdir($dir, 0700, true)) bitir(500, false);

// Aynı bağlantıdan saatte en çok 20 cevap. IP adresi saklanmaz, yalnızca o saate özel bir özeti tutulur.
$f = fopen("$dir/sinir.json", 'c+');
if (!$f || !flock($f, LOCK_EX)) bitir(500, false);
$s = json_decode(stream_get_contents($f), true);
$saat = date('YmdH');
if (!is_array($s) || ($s['saat'] ?? '') !== $saat) $s = ['saat' => $saat, 'tuz' => bin2hex(random_bytes(16)), 'n' => []];
$k = hash('sha256', $s['tuz'] . ($_SERVER['REMOTE_ADDR'] ?? ''));
$s['n'][$k] = ($s['n'][$k] ?? 0) + 1;
rewind($f);
ftruncate($f, 0);
fwrite($f, json_encode($s));
fclose($f);
if ($s['n'][$k] > 20) bitir(429, false);

$yorum = metin($d['yorum'] ?? '', 1000);
$kayit = [
    'tarih' => (new DateTime('now', new DateTimeZone('Europe/Istanbul')))->format('Y-m-d H:i'),
    'p' => $p, 'yorum' => $yorum,
    'izin' => $yorum !== '' && ($d['izin'] ?? false) === true,
    'dil' => in_array($d['dil'] ?? '', ['tr', 'en', 'ru'], true) ? $d['dil'] : 'tr',
];
$satir = json_encode($kayit, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE) . "\n";
if (file_put_contents("$dir/cevaplar.jsonl", $satir, FILE_APPEND | LOCK_EX) !== strlen($satir)) bitir(500, false);
bitir(200, true);
