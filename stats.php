<?php
// Private numbers page for the owner. Opens only with the secret link; the secret is created on the server, in ../stats/link.txt
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'");
$dir = dirname(__DIR__) . '/stats';
$file = $dir . '/link.txt';
if (!is_file($file)) { if (!is_dir($dir)) @mkdir($dir, 0700, true); @file_put_contents($file, bin2hex(random_bytes(16)), LOCK_EX); @chmod($file, 0600); }
$secret = trim((string)@file_get_contents($file));
$given = $_GET['k'] ?? '';
if (strlen($secret) < 20 || !is_string($given) || !hash_equals($secret, $given)) { http_response_code(404); echo 'הדף לא נמצא'; exit; }

$days = in_array($_GET['d'] ?? '', ['7', '30', '90'], true) ? (int)$_GET['d'] : 7;
$tz = new DateTimeZone('Asia/Jerusalem');
$today = new DateTimeImmutable('today', $tz);
$sites = [
  ['KLIP AI', 'https://klip.updos.co.il/', dirname(__DIR__, 2) . '/klip.updos.co.il/stats/clicks.json'],
  ['אתר אפדוס', 'https://updos.co.il/', $dir . '/clicks.json'],
];
$from = ['ads' => 'מודעות בגוגל', 'google' => 'חיפוש רגיל בגוגל', 'search' => 'מנועי חיפוש אחרים', 'social' => 'רשתות חברתיות', 'ai' => 'ChatGPT וכלי AI', 'updos' => 'בין האתרים שלך', 'other' => 'אתרים אחרים', 'direct' => 'כניסה ישירה'];
$pages = ['home' => 'עמוד הבית', 'info' => 'נגישות ופרטיות', 'privacy' => 'פרטיות', 'accessibility' => 'נגישות', 'team' => 'הצוות שלנו'];
function h($t) { return htmlspecialchars((string)$t, ENT_QUOTES, 'UTF-8'); }
function pageName($p, $root, $pages) {
  if (isset($pages[$p])) return $pages[$p];
  $f = $root . '/' . $p . '.html';
  if (is_file($f) && preg_match('~<h1[^>]*>(.*?)</h1>~s', (string)file_get_contents($f), $m)) return trim(preg_replace('~\s+~u', ' ', html_entity_decode(strip_tags(str_replace('<', ' <', $m[1])), ENT_QUOTES, 'UTF-8')));
  return $p;
}
function total($data, $start, $end) {
  $r = ['kind' => ['visit' => 0, 'whatsapp' => 0, 'phone' => 0, 'map' => 0], 'from' => [], 'page' => [], 'day' => []];
  foreach ($data as $day => $rows) {
    if ($day < $start || $day > $end || !is_array($rows)) continue;
    foreach ($rows as $key => $n) {
      $a = explode('|', $key); if (count($a) !== 3 || !isset($r['kind'][$a[0]])) continue;
      $n = (int)$n; $r['kind'][$a[0]] += $n;
      $c = $a[0] === 'visit' ? 'v' : ($a[0] === 'map' ? 'm' : 'c');
      foreach ([['from', $a[2]], ['page', $a[1]], ['day', $day]] as $g) $r[$g[0]][$g[1]][$c] = ($r[$g[0]][$g[1]][$c] ?? 0) + $n;
    }
  }
  return $r;
}
function rowsHtml($rows, $names) {
  uasort($rows, function ($a, $b) { return [$b['c'] ?? 0, $b['v'] ?? 0] <=> [$a['c'] ?? 0, $a['v'] ?? 0]; });
  $o = ''; foreach (array_slice($rows, 0, 12, true) as $k => $r) $o .= '<tr><td>' . h($names($k)) . '</td><td>' . ($r['v'] ?? 0) . '</td><td>' . ($r['c'] ?? 0) . '</td></tr>';
  return $o;
}
?><!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>הנתונים של האתרים</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#06070d">
<style>
@font-face{font-family:Heebo;src:url(assets/fonts/heebo-hebrew.woff2) format('woff2');font-weight:100 900;unicode-range:U+0590-05FF,U+2010,U+20AA}@font-face{font-family:Heebo;src:url(assets/fonts/heebo-latin.woff2) format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+2013-2026}
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#06070d;color:#f6eee1;font:400 18px/1.55 Heebo,Arial,sans-serif}
main{max-width:1180px;margin:auto;padding:28px 18px 60px}h1{font-size:34px;font-weight:500;text-align:center;margin:0 0 18px;color:#f3d9a4}h2{font-size:28px;font-weight:500;margin:0 0 16px;text-align:center}h2 a{color:#fff;text-decoration:none}h3{font-size:18px;font-weight:600;color:#f3d08f;margin:26px 0 8px}
nav{display:flex;justify-content:center;gap:10px;margin-bottom:26px}nav a{display:grid;place-items:center;min-height:46px;padding:0 20px;border-radius:23px;color:#f6eee1;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(238,200,136,.4)}nav a[aria-current]{background:#e7b968;color:#1c1204;font-weight:600}
.s{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}section{background:#0c0e18;border-radius:24px;padding:26px 24px;box-shadow:inset 0 0 0 1px rgba(238,200,136,.22)}
.k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.k div{display:grid;align-content:center;min-height:104px;background:#141726;border-radius:18px;padding:14px;text-align:center}.k b{display:block;font-size:38px;font-weight:500;line-height:1.15}.k small{display:block;color:#c4b8a4;font-size:15px}
.b{display:flex;align-items:flex-end;gap:3px;height:90px;direction:rtl}.b i{flex:1;min-width:0;background:#59502f;border-radius:4px 4px 0 0;position:relative;min-height:2px}.b i u{position:absolute;inset:auto 0 0;background:#e7b968;border-radius:4px 4px 0 0}.lg{font-size:15px;color:#c4b8a4;margin:6px 0 0}
table{width:100%;border-collapse:collapse}td,th{padding:9px 4px;border-top:1px solid rgba(238,200,136,.15);text-align:center}td:first-child,th:first-child{text-align:right;overflow-wrap:anywhere}th{font-weight:500;color:#c4b8a4;border:0;font-size:15px}
.n{margin-top:24px;text-align:center;color:#c4b8a4;font-size:16px}.n a{color:#f3d08f;display:inline-block;padding:8px}.e{text-align:center;color:#c4b8a4;padding:10px 0}
@media(max-width:820px){.s{grid-template-columns:minmax(0,1fr)}main{padding-inline:12px}section{padding:22px 16px}}
</style></head><body><main><h1>הנתונים של האתרים</h1>
<nav aria-label="תקופה"><?php foreach ([7 => '7 ימים', 30 => '30 יום', 90 => '90 יום'] as $d => $t) echo '<a href="?k=' . h($secret) . '&amp;d=' . $d . '"' . ($d === $days ? ' aria-current="page"' : '') . '>' . $t . '</a>'; ?></nav><p class="n" style="margin:-10px 0 22px"><a href="hub.php?k=<?= h($secret) ?>">מרכז השיווק</a><a href="guide-list.php?k=<?= h($secret) ?>">נרשמו למדריך</a></p><div class="s">
<?php foreach ($sites as [$name, $url, $path]) {
  $raw = @file_get_contents($path); $data = $raw ? json_decode($raw, true) : []; if (!is_array($data)) $data = [];
  $start = $today->modify('-' . ($days - 1) . ' days'); $s = $start->format('Y-m-d');
  $r = total($data, $s, $today->format('Y-m-d'));
  $old = total($data, $start->modify("-$days days")->format('Y-m-d'), $start->modify('-1 day')->format('Y-m-d'));
  $k = $r['kind']; $contact = $k['whatsapp'] + $k['phone']; $o = $old['kind']['whatsapp'] + $old['kind']['phone'];
  $cmp = function ($n, $p) { return $p ? "בתקופה הקודמת $p" : ''; };
  echo '<section><h2><a href="' . $url . '">' . h($name) . '</a></h2><div class="k">';
  foreach ([['ביקורים', $k['visit'], $cmp(0, $old['kind']['visit'])], ['לחיצות וואטסאפ', $k['whatsapp'], $cmp(0, $old['kind']['whatsapp'])], ['לחיצות חיוג', $k['phone'], $cmp(0, $old['kind']['phone'])],
    $name === 'KLIP AI' ? ['לחצו מתוך 100 ביקורים', $k['visit'] ? round(100 * $contact / $k['visit'], 1) : 0, ''] : ['לחיצות ניווט', $k['map'], $cmp(0, $old['kind']['map'])]] as $c)
    echo '<div><small>' . $c[0] . '</small><b>' . $c[1] . '</b>' . ($c[2] === '' ? '' : '<small>' . $c[2] . '</small>') . '</div>';
  echo '</div>';
  if (!$k['visit'] && !$contact) { echo '<p class="e">עוד אין נתונים בתקופה הזאת</p></section>'; continue; }
  $max = 1; foreach ($r['day'] as $x) $max = max($max, $x['v'] ?? 0, $x['c'] ?? 0);
  echo '<h3>לפי ימים</h3><div class="b" aria-hidden="true">';
  for ($i = 0; $i < $days; $i++) { $x = $r['day'][$start->modify("+$i days")->format('Y-m-d')] ?? []; $v = max($x['v'] ?? 0, $x['c'] ?? 0); $c = $x['c'] ?? 0; echo '<i style="height:' . round(100 * $v / $max) . '%"><u style="height:' . ($v ? round(100 * $c / $v) : 0) . '%"></u></i>'; }
  echo '</div><p class="lg">מימין הימים הישנים, משמאל היום. הזהב הבהיר: לחיצות וואטסאפ וחיוג</p>';
  $root = $name === 'KLIP AI' ? dirname(__DIR__, 2) . '/klip.updos.co.il/public_html' : __DIR__;
  echo '<h3>מאיפה הגיעו</h3><table><tr><th>מקור</th><th>ביקורים</th><th>לחיצות</th></tr>' . rowsHtml($r['from'], function ($x) use ($from) { return $from[$x] ?? $x; }) . '</table>';
  echo '<h3>באיזה עמוד</h3><table><tr><th>עמוד</th><th>כניסות</th><th>לחיצות</th></tr>' . rowsHtml($r['page'], function ($x) use ($root, $pages) { return pageName($x, $root, $pages); }) . '</table></section>';
} ?></div>
<p class="n">לחיצה על וואטסאפ היא לא תמיד הודעה שנשלחה. חוסמי פרסומות עלולים להסתיר חלק מהביקורים<br>כדי שהביקורים שלך לא ייספרו, פתח פעם אחת בכל מכשיר: <a href="https://klip.updos.co.il/?me=1">KLIP</a> <a href="https://updos.co.il/?me=1">אפדוס</a></p></main></body></html>
