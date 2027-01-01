<?php
// Private list of the people who asked for the guide. Same secret link as stats.php. Table, Excel file, and removing a person on request.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
$dir = dirname(__DIR__) . '/stats';
$secret = trim((string)@file_get_contents($dir . '/link.txt'));
$given = $_POST['k'] ?? $_GET['k'] ?? '';
if (strlen($secret) < 20 || !is_string($given) || !hash_equals($secret, $given)) { http_response_code(404); echo 'הדף לא נמצא'; exit; }
function h($t) { return htmlspecialchars((string)$t, ENT_QUOTES, 'UTF-8'); }
$path = $dir . '/guide-leads.json';
$read = function ($raw) { $d = $raw ? json_decode($raw, true) : []; return is_array($d) ? $d : []; };
$del = $_POST['del'] ?? '';
if (is_string($del) && preg_match('~^05\d{8}$~D', $del) && ($f = @fopen($path, 'r+')) && flock($f, LOCK_EX)) {
  $d = $read(stream_get_contents($f));
  if (isset($d['leads'][$del])) { unset($d['leads'][$del]); rewind($f); ftruncate($f, 0); fwrite($f, json_encode($d, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)); fflush($f); }
  flock($f, LOCK_UN); fclose($f); header('Location: guide-list.php?k=' . $secret, true, 303); exit;
}
$L = $read(@file_get_contents($path))['leads'] ?? [];
uasort($L, function ($a, $b) { return strcmp($b['last'], $a['last']); });
$tel = function ($p) { return substr($p, 0, 3) . '-' . substr($p, 3); };
if (isset($_GET['csv'])) {
  header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="updos-guide-list.csv"');
  echo "\xEF\xBB\xBF"; $o = fopen('php://output', 'w');
  $safe = function ($v) { return preg_match('~^[=+\-@\t\r]~', $v) ? "'" . $v : $v; }; // Excel must never run a name as a formula
  fputcsv($o, ['שם', 'טלפון', 'מייל', 'נרשם', 'אישר דיוור'], ',', '"', '');
  foreach ($L as $p => $r) fputcsv($o, array_map($safe, [$r['name'], $tel((string)$p), $r['email'], $r['first'], substr($r['consent'], 3)]), ',', '"', '');
  exit;
}
?><!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>נרשמו למדריך</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#06070d">
<style>
@font-face{font-family:Heebo;src:url(assets/fonts/heebo-hebrew.woff2) format('woff2');font-weight:100 900;unicode-range:U+0590-05FF,U+2010,U+20AA}@font-face{font-family:Heebo;src:url(assets/fonts/heebo-latin.woff2) format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+2013-2026}
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#06070d;color:#f6eee1;font:400 18px/1.55 Heebo,Arial,sans-serif}main{max-width:980px;margin:auto;padding:28px 14px 60px}
h1{font-size:34px;font-weight:500;text-align:center;margin:0;color:#f3d9a4}.n{text-align:center;color:#c4b8a4;margin:6px 0 22px}.a{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:26px}
.a a{display:grid;place-items:center;min-height:48px;padding:0 24px;border-radius:24px;color:#f6eee1;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(238,200,136,.4)}.a a.g{background:#e7b968;color:#1c1204;font-weight:600}
ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}li{display:grid;grid-template-columns:1.1fr 1fr 1.5fr .9fr auto;gap:6px 16px;align-items:center;background:#0c0e18;border-radius:18px;padding:14px 20px;box-shadow:inset 0 0 0 1px rgba(238,200,136,.18)}
li b{font-weight:600}li a{color:#f3d08f;text-decoration:none;direction:ltr;text-align:right;overflow-wrap:anywhere}li small{color:#c4b8a4}details{position:relative}summary{cursor:pointer;color:#c4b8a4;font-size:15px;list-style:none;padding:8px}button{min-height:44px;border:0;border-radius:22px;padding:0 18px;background:#a3162a;color:#fff;font:600 16px Heebo,Arial,sans-serif;cursor:pointer}
@media(max-width:760px){li{grid-template-columns:1fr auto}li a,li small{grid-column:1/-1}li b{order:-2}li details{order:-1}}
</style></head><body><main><h1>נרשמו למדריך</h1><p class="n"><?= count($L) === 1 ? 'אדם אחד ברשימה' : count($L) . ' אנשים ברשימה' ?></p>
<div class="a"><?php if ($L): ?><a class="g" href="?k=<?= h($secret) ?>&amp;csv=1">הורדה לאקסל</a><?php endif ?><a href="stats.php?k=<?= h($secret) ?>">נתוני האתרים</a></div><ul>
<?php foreach ($L as $p => $r): ?><li><b><?= h($r['name']) ?></b><a href="https://wa.me/972<?= h(substr((string)$p, 1)) ?>"><?= h($tel((string)$p)) ?></a><a href="mailto:<?= h($r['email']) ?>"><?= h($r['email']) ?></a><small><?= h(date('d.m.Y H:i', strtotime($r['first']))) ?></small>
<details><summary>הסרה</summary><form method="post" action="guide-list.php"><input type="hidden" name="k" value="<?= h($secret) ?>"><input type="hidden" name="del" value="<?= h($p) ?>"><button>למחוק לגמרי</button></form></details></li>
<?php endforeach ?></ul><?php if (!$L): ?><p class="n">עוד אין נרשמים</p><?php endif ?><p class="n" style="margin-top:26px">כולם סימנו שהם מאשרים לקבל טריקים ומבצעים. מי שמבקש "הסר", מוחקים אותו כאן.</p></main></body></html>
