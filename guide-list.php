<?php
// Private list of the people who asked for the guide. Same secret link as stats.php. Table, Excel file, and removing a person on request.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'");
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
$tz = new DateTimeZone('Asia/Jerusalem'); $today = (new DateTime('now', $tz))->format('Y-m-d'); $week = (new DateTime('-6 days', $tz))->format('Y-m-d');
$since = function ($day) use ($L) { return count(array_filter($L, function ($r) use ($day) { return substr($r['first'], 0, 10) >= $day; })); };
?><!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><title>נרשמו למדריך</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#0a0a0c"><link rel="icon" href="assets/img/favicon.png">
<style>
@font-face{font-family:Secular;src:url(assets/fonts/SecularOne-Regular.woff2) format('woff2');font-display:swap}@font-face{font-family:Heebo;src:url(assets/fonts/heebo-hebrew.woff2) format('woff2');font-weight:100 900;unicode-range:U+0590-05FF,U+2010,U+20AA}@font-face{font-family:Heebo;src:url(assets/fonts/heebo-latin.woff2) format('woff2');font-weight:100 900;unicode-range:U+0000-00FF,U+2013-2026}
:root{color-scheme:dark;--gold:#f2c46b;--line:rgba(255,255,255,.1);--gl:rgba(242,196,107,.36);--mut:#b4b5be}*{box-sizing:border-box;min-width:0}body{margin:0;background:radial-gradient(900px 480px at 50% 60px,rgba(255,25,40,.17),transparent 68%) #0a0a0c;color:#f3f3f5;font:400 18px/1.5 Heebo,Arial,sans-serif}:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.nav{border-bottom:1px solid var(--line);background:rgba(10,10,12,.82)}.nav a{display:flex;justify-content:center;align-items:center;gap:13px;height:74px;color:inherit;text-decoration:none;width:max-content;margin-inline:auto}.nav img{width:54px;height:48px}.nav i{width:1px;height:42px;background:linear-gradient(transparent,#ff1f2d,transparent)}.nav span{display:grid;justify-items:center;font:400 25px/1 Secular,Heebo;gap:6px}.nav small{font:600 12.5px/1 Heebo;letter-spacing:.16em;margin-inline-end:-.16em;border-bottom:1px solid #ff1f2d;padding-bottom:5px}
main{width:min(1120px,100% - 32px);margin:auto;padding:36px 0 64px;text-align:center}.eye{color:var(--gold);font-weight:600;font-size:16px;letter-spacing:.06em;margin:0 0 6px}h1{font:400 clamp(32px,8vw,46px)/1.14 Secular,Heebo;margin:0}
.sum{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:620px;margin:26px auto 0}.sum div{background:#121217;border:1px solid var(--line);border-radius:20px;padding:16px 6px 13px;display:grid;gap:5px}.sum b{font:400 36px/1 Secular;color:var(--gold)}.sum span{color:#d5d6dc;font-size:16px}
.a{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:620px;margin:16px auto 30px}.a a{display:grid;place-items:center;min-height:56px;border-radius:99px;color:#f3f3f5;text-decoration:none;font-weight:600;border:1px solid var(--gl)}.a a.g{background:linear-gradient(135deg,#ee1727,#b8000e);border:0;color:#fff;box-shadow:0 12px 36px -12px rgba(255,30,45,.75)}.a a:only-child{grid-column:1/-1}
ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}li{display:grid;gap:12px;justify-items:center;background:linear-gradient(#17171c,#111115);border:1px solid var(--line);border-radius:22px;padding:20px 18px 12px}li>b{font-weight:700;font-size:21px;line-height:1.3;overflow-wrap:anywhere}li time{color:var(--mut);font-size:16px}li .c{display:grid;gap:10px;width:100%}
li .c a{display:grid;place-items:center;min-height:50px;padding:6px 16px;border-radius:99px;text-decoration:none;font-weight:600;direction:ltr;overflow-wrap:anywhere;line-height:1.25}.w{background:linear-gradient(135deg,#25d366,#128c4a);color:#04140a}.m{border:1px solid var(--gl);color:#ffdf9f}
details{width:100%}summary{cursor:pointer;color:var(--mut);font-size:16px;list-style:none;min-height:44px;display:grid;place-items:center}summary::-webkit-details-marker{display:none}button{width:100%;min-height:50px;border:0;border-radius:99px;padding:0 20px;background:#a3121f;color:#fff;font:600 17px Heebo,Arial,sans-serif;cursor:pointer;white-space:nowrap}.n{color:var(--mut);margin:28px auto 0;max-width:34em;text-wrap:balance}.hd{display:none}
@media(min-width:940px){.hd,li{display:grid;grid-template-columns:1fr 176px 1.7fr 166px 140px;gap:16px;align-items:center;justify-items:center;padding:13px 24px}.hd{color:var(--gold);font-weight:600;font-size:16px;padding-block:0 10px}li .c{display:contents}li .c a{width:100%;min-height:46px;font-size:17px;padding-inline:10px}li>b{font-size:19px}li time{order:1}li details{order:2}button{font-size:16px;min-height:46px;padding:0 10px}}
@media(hover:hover){.a a:hover,li .c a:hover{box-shadow:0 0 0 2px rgba(242,196,107,.55)}summary:hover{color:#fff}}
</style></head><body><header class="nav"><a href="/" aria-label="אפדוס מחשבים וסלולר, לדף הבית"><img src="assets/img/logo-mark.svg" alt="" width="54" height="48"><i></i><span aria-hidden="true">אפדוס<small>מחשבים וסלולר</small></span></a></header>
<main><p class="eye">הרשימה הפרטית שלך</p><h1>נרשמו למדריך</h1>
<div class="sum"><div><b><?= count($L) ?></b><span>סך הכול</span></div><div><b><?= $since($today) ?></b><span>היום</span></div><div><b><?= $since($week) ?></b><span>ב־7 ימים</span></div></div>
<div class="a"><?php if ($L): ?><a class="g" href="?k=<?= h($secret) ?>&amp;csv=1">הורדה לאקסל</a><?php endif ?><a href="stats.php?k=<?= h($secret) ?>">נתוני האתרים</a></div>
<?php if ($L): ?><div class="hd" aria-hidden="true"><span>שם</span><span>וואטסאפ</span><span>מייל</span><span>נרשם</span><span></span></div><?php endif ?><ul>
<?php foreach ($L as $p => $r): ?><li><b><?= h($r['name']) ?></b><div class="c"><a class="w" href="https://wa.me/972<?= h(substr((string)$p, 1)) ?>"><?= h($tel((string)$p)) ?></a><a class="m" href="mailto:<?= h($r['email']) ?>"><?= h($r['email']) ?></a></div><time><?= h(date('d.m.Y H:i', strtotime($r['first']))) ?></time>
<details><summary>הסרה</summary><form method="post" action="guide-list.php"><input type="hidden" name="k" value="<?= h($secret) ?>"><input type="hidden" name="del" value="<?= h($p) ?>"><button>למחוק לגמרי</button></form></details></li>
<?php endforeach ?></ul><?php if (!$L): ?><p class="n">עוד אין נרשמים</p><?php endif ?><p class="n">כולם סימנו שהם מאשרים לקבל טריקים ומבצעים. מי שמבקש "הסר", מוחקים אותו כאן.</p></main></body></html>
