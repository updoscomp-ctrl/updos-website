<?php
// Owner's private marketing desk: people, broadcasts, content plan, tasks, numbers. Opened from the secret stats link, then remembered on the device.
// Data is kept outside the public folder: ../stats/hub.json (desk) and ../stats/guide-leads.json (guide sign-ups).
// A second, separate link (?m=) is for his assistant Muse: content, tasks and totals, never people's details.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: no-referrer');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'none'; script-src 'self'; connect-src 'self'; style-src 'unsafe-inline'; font-src 'self'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
function h($t) { return htmlspecialchars((string)$t, ENT_QUOTES, 'UTF-8'); }
function gone() { http_response_code(404); echo 'הדף לא נמצא'; exit; }
function readJson($p) { $r = is_file($p) ? file_get_contents($p) : ''; if ($r === '' || $r === false) return []; $d = json_decode($r, true); if (!is_array($d)) { http_response_code(500); exit; } return $d; }
function writeJson($p, $d) {
  $j = json_encode($d, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); $t = $p . '.tmp';
  if ($j === false || file_put_contents($t, $j) !== strlen($j)) { http_response_code(500); exit; }
  chmod($t, 0600); rename($t, $p);
}
function text($v, $max) { if (!is_scalar($v)) return ''; $v = (string)$v; if (!preg_match('//u', $v)) return ''; $v = trim(preg_replace('~[^\P{C}\n\x{200D}]~u', '', $v)); return mb_substr($v, 0, $max, 'UTF-8'); }
$dir = dirname(__DIR__) . '/stats'; $file = $dir . '/hub.json'; $leadsFile = $dir . '/guide-leads.json';
$secret = trim((string)@file_get_contents($dir . '/link.txt'));
if (strlen($secret) < 20) gone();
$tz = new DateTimeZone('Asia/Jerusalem'); $now = (new DateTime('now', $tz))->format('Y-m-d H:i'); $today = substr($now, 0, 10);
$pass = hash_hmac('sha256', 'hub-cookie-1', $secret);
$museKey = function ($d) use ($secret) { return substr(hash_hmac('sha256', 'muse-' . (int)($d['museVer'] ?? 1), $secret), 0, 40); };
$opt = ['expires' => time() + 180 * 86400, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax'];

// fields that may be saved, with their longest length
$F = [
  'posts' => ['t' => 120, 'st' => 8, 'd' => 10, 'tm' => 5, 'cap' => 3000, 'kw' => 40, 'pub' => 300, 'dm' => 1500, 'link' => 400, 'file' => 300, 'views' => 12, 'com' => 12, 'fol' => 12, 'note' => 1500, 'm' => 1, 'img' => 12, 'vs' => 20, 'ctt' => 1000, 'yt' => 200],
  'know' => ['g' => 40, 't' => 120, 'x' => 4000], 'plays' => ['t' => 120, 'x' => 200, 's' => 3000],
  'tasks' => ['t' => 200, 'g' => 40, 'd' => 10, 'rep' => 6, 'done' => 10, 'note' => 1500, 'm' => 1],
  'msgs' => ['t' => 80, 'k' => 6, 'x' => 2500],
  'camps' => ['t' => 120, 'x' => 2500, 'tag' => 40],
];
$clean = function ($c, $in) use ($F) { $o = []; foreach ($F[$c] as $k => $max) if (array_key_exists($k, $in)) { $v = text($in[$k], $max);
  if (in_array($k, ['d', 'done'], true) && !preg_match('~^\d{4}-\d\d-\d\d$~D', $v)) $v = ''; if (in_array($k, ['views', 'com', 'fol'], true)) $v = preg_replace('~\D~', '', $v);
  if ($k === 'link' && $v !== '' && !preg_match('~^https?://~i', $v)) $v = ''; $o[$k] = $v; } return $o; };
$finish = function (&$t) use ($today) { // a repeating task moves to its next date, any other one is closed
  if (($t['rep'] ?? '') === 'week' || ($t['rep'] ?? '') === 'month') { $t['last'] = $today; $b = max($t['d'] ?? '', $today); $t['d'] = (new DateTime($b))->modify($t['rep'] === 'week' ? '+7 days' : '+1 month')->format('Y-m-d'); $t['done'] = ''; }
  else $t['done'] = $today; };
$lock = function () use ($dir) { $l = fopen($dir . '/hub.lock', 'c'); if (!$l || !flock($l, LOCK_EX)) { http_response_code(500); exit; } return $l; };
$load = function () use ($file, $F) { $d = readJson($file); foreach (['posts', 'tasks', 'msgs', 'camps', 'people', 'reports', 'know', 'plays'] as $k) if (!isset($d[$k]) || !is_array($d[$k])) $d[$k] = [];
  foreach ($F as $c => $f) foreach ($d[$c] as $id => $x) $d[$c][$id] = $x + array_fill_keys(array_keys($f), ''); return $d; }; // a missing field is an empty one
$save = function ($d) use ($file, $dir, $today) { if (is_file($file) && ($d['saved'] ?? '') !== $today) { copy($file, $dir . '/hub-yesterday.json'); chmod($dir . '/hub-yesterday.json', 0600); } $d['saved'] = $today; writeJson($file, $d); };

$count = function ($path, $days) use ($tz) { // totals of the last N days
  $raw = is_file($path) ? json_decode((string)file_get_contents($path), true) : []; $from = (new DateTime('-' . ($days - 1) . ' days', $tz))->format('Y-m-d');
  $r = ['visit' => 0, 'contact' => 0, 'guide' => 0, 'from' => []];
  foreach (is_array($raw) ? $raw : [] as $day => $rows) { if ($day < $from || !is_array($rows)) continue;
    foreach ($rows as $k => $n) { $a = explode('|', $k); if (count($a) !== 3) continue; $n = (int)$n;
      if ($a[0] === 'visit') { $r['visit'] += $n; $r['from'][$a[2]] = ($r['from'][$a[2]] ?? 0) + $n; if ($a[1] === 'guide') $r['guide'] += $n; } elseif ($a[0] !== 'map') $r['contact'] += $n; } }
  arsort($r['from']); return $r; };
$numbers = function () use ($count, $dir) { $u = $dir . '/clicks.json'; $k = dirname(__DIR__, 2) . '/klip.updos.co.il/stats/clicks.json';
  return ['u7' => $count($u, 7), 'u30' => $count($u, 30), 'k7' => $count($k, 7), 'k30' => $count($k, 30)]; };
$people = function ($d) use ($leadsFile) { // guide sign-ups + people he added, with his tags and notes
  $o = []; foreach (readJson($leadsFile)['leads'] ?? [] as $p => $r) $o[$p] = ['p' => (string)$p, 'name' => $r['name'], 'email' => $r['email'], 'src' => 'מדריך', 'first' => $r['first'], 'ok' => $r['last'], 'guide' => 1];
  foreach ($d['people'] as $p => $r) { $p = (string)$p; if (!isset($o[$p])) { if (empty($r['name'])) continue; $o[$p] = ['p' => $p, 'name' => $r['name'], 'email' => $r['email'] ?? '', 'src' => $r['src'] ?? '', 'first' => $r['first'] ?? '', 'ok' => $r['ok'] ?? '']; }
    $o[$p]['tags'] = $r['tags'] ?? []; $o[$p]['note'] = $r['note'] ?? ''; $off = $r['off'] ?? ''; $o[$p]['off'] = $off !== '' && $off >= ($o[$p]['ok'] ?? '') ? $off : ''; }
  usort($o, function ($a, $b) { return strcmp($b['first'], $a['first']); }); return $o; };

/* ---------- figures from the social networks: ../stats/social.json ---------- */
$accName = ['fbp' => 'פייסבוק אישי, לירן מזרחי', 'fb' => 'פייסבוק אפדוס מעלות', 'igp' => 'אינסטגרם אישי, liran_mizrahi10', 'igb' => 'אינסטגרם אפדוס, updos.comp', 'tt' => 'טיקטוק אפדוס, updos.phone', 'yt' => 'יוטיוב אפדוס, updos.maalot'];
$number = function ($v) { $v = strtoupper(preg_replace('~[\s,\x{200E}\x{200F}]~u', '', $v)); return preg_match('~^(\d{1,12}(?:\.\d+)?)([KM]?)$~D', $v, $m) ? (int)round((float)$m[1] * ['' => 1, 'K' => 1000, 'M' => 1000000][$m[2]]) : null; };
$figures = function ($acc, $fans, $rows, $clear = false) use ($dir, $accName, $number, $now, $today) { // one line per video: code|name|date|views|likes|comments|shares. An empty cell keeps what was known, or with $clear (the table form, which comes filled in) erases it
  $f = $dir . '/social.json'; $s = readJson($f); if (!isset($accName[$acc]) || empty($s['v'])) return [0, []]; $net = substr($acc, 0, 2) === 'ig' ? 'ig' : $acc; $ok = 0; $bad = [];
  foreach (array_slice(explode("\n", $rows), 0, 120) as $line) { $c = array_map('trim', explode('|', $line)); if (count($c) !== 7) { if (trim($line) !== '') $bad[] = mb_substr(trim($line), 0, 30, 'UTF-8'); continue; }
    $n = array_map($number, array_slice($c, 3)); if (array_filter($n, 'is_int') === [] && !$clear) continue; $at = null;
    foreach ($s['v'] as $i => $x) if (($c[0] !== '' && $c[0] === ($x['k'] ?: 'n' . $i)) || $c[1] === $x['t']) { $at = $i; break; }
    if ($at !== null && array_filter($n, 'is_int') === [] && !isset($s['v'][$at]['n'][$net])) continue;
    if ($at === null) { if (array_filter($n, 'is_int') === [] && $c[1] === '') continue; if ($c[1] === '' || !preg_match('~^\d{4}-\d\d-\d\d$~D', $c[2]) || $c[2] > $today || count($s['v']) >= 400) { $bad[] = $c[1] ?: $c[0]; continue; } $s['v'][] = ['k' => '', 't' => text($c[1], 90), 'd' => $c[2], 'n' => []] + ($net === 'ig' ? ['w' => $acc === 'igp' ? 'p' : 'b'] : []); $at = count($s['v']) - 1; }
    $old = $s['v'][$at]['n'][$net] ?? [null, null, null, null]; if (is_int($n[0]) && is_int($old[0]) && $n[0] < $old[0] * 0.9) { $bad[] = $s['v'][$at]['t'] . ' (פחות צפיות מקודם)'; continue; } // views never really go down
    $new = []; for ($j = 0; $j < 4; $j++) $new[$j] = $n[$j] ?? ($clear && $c[3 + $j] === '' ? null : ($old[$j] ?? null)); if (array_filter($new, 'is_int') === []) unset($s['v'][$at]['n'][$net]); else $s['v'][$at]['n'][$net] = $new; if ($net === 'fb' || $net === 'fbp') unset($s['v'][$at]['n']['fb0']); $ok++; }
  $fans = $number($fans); foreach ($s['acc'] as &$a) if ($a[0] === $acc) { if ($fans !== null) $a[3] = $fans; if ($ok || $fans !== null) $a[5] = $now; } unset($a);
  if ($ok || $fans !== null) $s['at'] = $now; $t = []; foreach ($s['v'] as $x) foreach ($x['n'] as $k => $r) { if ($k === 'fb0') continue; for ($j = 0; $j < 4; $j++) $t[$k][$j] = ($t[$k][$j] ?? 0) + (int)($r[$j] ?? 0); }
  $s['hist'][$today] = $t; ksort($s['hist']); foreach ($s['acc'] as $a) if (is_int($a[3])) $s['fans'][$today][$a[0]] = $a[3]; ksort($s['fans']); $s['fans'] = array_slice($s['fans'], -400, null, true); $s['hist'] = array_slice($s['hist'], -400, null, true); writeJson($f, $s); return [$ok, $bad]; };

/* ---------- Muse: its own page, plain and with forms, so any assistant that uses a browser can read and update it ---------- */
if (isset($_GET['m']) || isset($_POST['m'])) {
  $d = $load(); $m = $_POST['m'] ?? $_GET['m']; if (!is_string($m) || !hash_equals($museKey($d), $m)) gone();
  if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    $l = $lock(); $d = $load(); $id = text($_POST['id'] ?? '', 24); $act = $_POST['act'] ?? '';
    if ($act === 'post' && isset($d['posts'][$id])) { $in = $clean('posts', array_intersect_key($_POST, array_flip(['st', 'link', 'views', 'com', 'fol']))); if (!in_array($in['st'] ?? '', ['idea', 'work', 'ready', 'out'], true)) unset($in['st']); foreach ($in as $k => $v) if ($v !== '') $d['posts'][$id][$k] = $v; }
    elseif ($act === 'task' && isset($d['tasks'][$id])) $finish($d['tasks'][$id]);
    $say = text($_POST['say'] ?? '', 1500);
    $rowsIn = function () { $o = is_string($_POST['rows'] ?? null) ? [mb_substr($_POST['rows'], 0, 20000, 'UTF-8')] : []; $one = function ($v) { return str_replace(['|', "\n", "\r"], ' ', text($v, 90)); };
      foreach (is_array($_POST['n'] ?? null) ? $_POST['n'] : [] as $k => $x) if (is_array($x)) { $c = []; foreach (['t', 'd', 'v', 'l', 'c', 's'] as $q) $c[] = $one($x[$q] ?? ''); if (strncmp((string)$k, 'new', 3) !== 0 || implode('', $c) !== '') $o[] = (strncmp((string)$k, 'new', 3) === 0 ? '' : $one($k)) . '|' . implode('|', $c); } return implode("\n", $o); };
    if ($act === 'nums') { [$ok, $bad] = $figures((string)($_POST['net'] ?? ''), (string)($_POST['fans'] ?? ''), $rowsIn(), is_array($_POST['n'] ?? null)); $say = 'עדכן נתונים, ' . ($accName[$_POST['net'] ?? ''] ?? 'רשת לא מוכרת') . ': ' . $ok . ' סרטונים' . ($bad ? '. לא נשמרו: ' . implode(', ', array_slice($bad, 0, 8)) : ''); }
    if ($act === 'nums') { $pre = 'עדכן נתונים, ' . ($accName[$_POST['net'] ?? ''] ?? 'רשת לא מוכרת') . ':'; $d['reports'] = array_values(array_filter($d['reports'], function ($r) use ($pre) { return strpos($r['x'] ?? '', $pre) !== 0; })); } // only the latest hourly line per network, so real messages are not pushed out
    if ($say !== '' || $act !== 'say') array_unshift($d['reports'], ['at' => $now, 'x' => $say !== '' ? $say : ($act === 'task' ? 'סימן שבוצע: ' . ($d['tasks'][$id]['t'] ?? '') : 'עדכן: ' . ($d['posts'][$id]['t'] ?? ''))]);
    $d['reports'] = array_slice($d['reports'], 0, 200); $save($d); header('Location: hub.php?m=' . $m, true, 303); exit;
  }
  $n = $numbers(); $pc = count($people($d)); $S = ['idea' => 'רעיון', 'work' => 'בהכנה', 'ready' => 'מוכן לפרסום', 'out' => 'פורסם'];
  $hid = function ($id, $act) use ($m) { return '<input type="hidden" name="m" value="' . h($m) . '"><input type="hidden" name="id" value="' . h($id) . '"><input type="hidden" name="act" value="' . $act . '">'; };
  ?><!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><title>העבודה של מיוז</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><style>:root{color-scheme:dark}body{margin:0 auto;max-width:820px;padding:24px 16px 60px;background:#0a0a0c;color:#f3f3f5;font:18px/1.55 Arial,sans-serif}h1{text-align:center}h2{color:#f2c46b;margin-top:34px}article,.x{background:#131318;border:1px solid #2b2b33;border-radius:18px;padding:16px 18px;margin:12px 0}h3{margin:0 0 6px}pre{white-space:pre-wrap;font:inherit;background:#0a0a0c;border-radius:12px;padding:12px;margin:6px 0 12px}label{display:block;margin:8px 0}input,select,textarea,button{font:inherit;padding:10px;border-radius:12px;border:1px solid #55555f;background:#0a0a0c;color:#fff;box-sizing:border-box;width:100%}button{background:#c4000f;border:0;margin-top:8px;cursor:pointer}a{color:#f2c46b}h2,article{scroll-margin-top:16px}.nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:18px 0}.nav a{padding:10px 16px;border:1px solid #55555f;border-radius:99px;text-decoration:none;color:#fff}.nets{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.nets a{display:grid;gap:2px;padding:14px 16px;border:1px solid #2b2b33;border-radius:16px;background:#131318;color:#fff;text-decoration:none}small{color:#b9b9c4;font-size:15px}.hd{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}.hd h3{margin:0;font-size:21px}.fans{display:flex;align-items:center;gap:12px;margin:14px 0}.fans input{width:160px;text-align:center}table{width:100%;border-collapse:collapse;table-layout:fixed}thead th{font-size:16px;color:#f2c46b;font-weight:400;padding:6px 3px}thead th:first-child,tbody th{width:36%;text-align:start}tbody th{font-weight:400;padding:8px 0 8px 10px;line-height:1.3}tbody th small{display:block}td{padding:5px 3px}td input{text-align:center;padding:10px 4px}tr+tr{border-top:1px solid #2b2b33}.new th input{margin:3px 0;padding:8px 10px}:focus-visible{outline:3px solid #e7b968;outline-offset:2px}@media(max-width:620px){.nets{grid-template-columns:1fr}thead{display:none}table,tbody{display:block}tr{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:12px 0}tbody th{grid-column:1/-1;width:auto;padding:0}td{padding:0}td:before{content:attr(data-l);display:block;text-align:center;font-size:14px;color:#b9b9c4}}</style></head><body>
<h1>העבודה של מיוז</h1><p class="x">זה דף העבודה של לירן, אפדוס מחשבים וסלולר. כאן רשום מה לפרסם, מה לענות ומה לעדכן. היום <?= h($now) ?>.</p>
<nav class="nav"><a href="#nums">נתוני הרשתות</a><a href="#rules">הכללים</a><a href="#posts">פרסומים</a><a href="#tasks">משימות</a><a href="#answers">תשובות</a><a href="#say">דיווח ללירן</a></nav>
<h2 id="nums">נתוני הרשתות</h2><div class="x"><b>מה עושים:</b> פותחים את החשבון, ממלאים את המספרים שרואים עכשיו ולוחצים שמירה. מספר שלא רואים משאירים כמו שהוא. מספר שנרשם בטעות מוחקים: מרוקנים את השדה ולוחצים שמירה. לא מנחשים.<br><b>אילו סרטונים:</b> כל סרטון שפורסם מ־1.12.2026 והלאה. סרטונים ישנים יותר לא צריך. מעדכנים את כל מי שברשימה. סרטון שקיים בחשבון ולא מופיע כאן מוסיפים בשורות הריקות בתחתית הטופס, עם שם ותאריך פרסום. אחרי שמירה נפתחות עוד שורות ריקות. אותו סרטון בכמה רשתות מקבל בדיוק אותו שם.</div>
<?php $soc = readJson($dir . '/social.json'); $urls = ['fbp' => 'https://www.facebook.com/me', 'fb' => 'https://www.facebook.com/profile.php?id=100063583360114', 'igp' => 'https://www.instagram.com/liran_mizrahi10/reels/', 'igb' => 'https://www.instagram.com/updos.comp/reels/', 'tt' => 'https://www.tiktok.com/@updos.phone', 'yt' => 'https://www.youtube.com/@updos.maalot/shorts'];
  echo '<nav class="nets">'; foreach ($accName as $a => $nm) { $up = ''; foreach ($soc['acc'] ?? [] as $x) if ($x[0] === $a) $up = $x[5] ?? ''; echo '<a href="#net-' . $a . '"><b>' . h($nm) . '</b><small>' . ($up ? 'עודכן ' . h($up) : 'עוד לא עודכן') . '</small></a>'; } echo '</nav>';
  foreach ($accName as $a => $nm) { $net = substr($a, 0, 2) === 'ig' ? 'ig' : $a; $L = []; $fn = '';
    foreach ($soc['v'] ?? [] as $i => $x) { if ($x['d'] < '2026-12-01') continue; $w = $x['w'] ?? ''; if ($net === 'ig' && $w !== ($a === 'igp' ? 'p' : 'b') && !($w === '2' && $a === 'igp')) continue; $row = $x['n'][$net] ?? []; if (!$row && $net !== 'fb' && $net !== 'fbp') continue; $L[$x['k'] ?: 'n' . $i] = [$x['t'], $x['d'], $row]; }
    uasort($L, function ($p, $q) { return strcmp($q[1], $p[1]); }); $L = array_slice($L, 0, 120, true); foreach ($soc['acc'] ?? [] as $x) if ($x[0] === $a) $fn = $x[3];
    echo '<article id="net-' . $a . '"><div class="hd"><h3>' . h($nm) . '</h3><a href="' . h($urls[$a]) . '">לפתוח את החשבון</a></div>' . ($a === 'fb' ? '<p>צפיות ממלאים רק לריל שפורסם מהעמוד של אפדוס עצמו. אם זה שיתוף מהפרופיל האישי, הצפיות נשארות ריקות, וממלאים רק לייקים, תגובות ושיתופים של פוסט השיתוף</p>' : '') . ($a === 'igb' ? '<p>רילס שמשותפים לשני החשבונות ממלאים רק באינסטגרם האישי, כדי שלא ייספרו פעמיים</p>' : '') . '<form method="post" action="hub.php">' . $hid('', 'nums') . '<input type="hidden" name="net" value="' . $a . '"><label class="fans">כמה עוקבים<input name="fans" inputmode="numeric" value="' . h($fn) . '"></label><table><thead><tr><th>סרטון</th><th>צפיות</th><th>לייקים</th><th>תגובות</th><th>שיתופים</th></tr></thead><tbody>';
    $cell = function ($k, $q, $v, $lab) { return '<td data-l="' . $lab . '"><input name="n[' . h($k) . '][' . $q . ']" inputmode="numeric" aria-label="' . $lab . '" value="' . h($v) . '"></td>'; }; $M = ['v' => 'צפיות', 'l' => 'לייקים', 'c' => 'תגובות', 's' => 'שיתופים'];
    foreach ($L as $k => $x) { echo '<tr><th scope="row">' . h($x[0]) . '<small>' . h($x[1]) . '</small><input type="hidden" name="n[' . h($k) . '][t]" value="' . h($x[0]) . '"><input type="hidden" name="n[' . h($k) . '][d]" value="' . h($x[1]) . '"></th>'; $j = 0; foreach ($M as $q => $lab) echo $cell($k, $q, $x[2][$j++] ?? '', $lab); echo '</tr>'; }
    foreach (range(1, 10) as $z) { echo '<tr class="new"><th scope="row"><input name="n[new' . $z . '][t]" placeholder="סרטון חדש, שם" aria-label="שם סרטון חדש"><input type="date" name="n[new' . $z . '][d]" aria-label="תאריך פרסום"></th>'; foreach ($M as $q => $lab) echo $cell('new' . $z, $q, '', $lab); echo '</tr>'; }
    echo '</tbody></table><button>שמירה, ' . h($nm) . '</button></form></article>'; } ?>
<h2 id="rules">הכללים</h2><pre class="x"><?= h($d['museRules'] ?? '') ?></pre>
<h2 id="posts">סרטונים ופוסטים</h2><?php $P = array_filter($d['posts'], function ($p) { return !empty($p['m']); }); uasort($P, function ($a, $b) { return [$a['st'] === 'out', $a['d'] ?: '9'] <=> [$b['st'] === 'out', $b['d'] ?: '9']; });
  foreach ($P as $id => $p) { echo '<article><h3>' . h($p['t']) . '</h3><p>מצב: ' . h($S[$p['st']] ?? '') . ($p['d'] ? '. תאריך: ' . h($p['d'] . ' ' . ($p['tm'] ?? '')) : '') . '</p>';
    foreach (['file' => 'איפה הקובץ', 'cap' => 'הכיתוב לפייסבוק ולאינסטגרם', 'ctt' => 'הכיתוב לטיקטוק', 'yt' => 'הכותרת ליוטיוב', 'kw' => 'מילה שמגיבים', 'pub' => 'תשובה ציבורית לתגובה', 'dm' => 'הודעה פרטית', 'note' => 'הערות', 'link' => 'קישור לפוסט'] as $k => $t) if (!empty($p[$k])) echo '<b>' . $t . '</b><pre>' . h($p[$k]) . '</pre>';
    echo '<details><summary>עדכון אחרי פרסום</summary><form method="post" action="hub.php">' . $hid($id, 'post') . '<label>מצב<select name="st">'; foreach ($S as $k => $t) echo '<option value="' . $k . '"' . ($k === $p['st'] ? ' selected' : '') . '>' . $t . '</option>';
    echo '</select></label><label>קישור לפוסט<input name="link" value="' . h($p['link'] ?? '') . '"></label><label>צפיות<input name="views" value="' . h($p['views'] ?? '') . '"></label><label>תגובות<input name="com" value="' . h($p['com'] ?? '') . '"></label><label>עוקבים חדשים<input name="fol" value="' . h($p['fol'] ?? '') . '"></label><label>מה לספר ללירן<input name="say"></label><button>שמירת העדכון</button></form></details></article>'; } if (!$P) echo '<p>אין כרגע</p>'; ?>
<h2 id="tasks">משימות</h2><?php $T = array_filter($d['tasks'], function ($t) { return !empty($t['m']) && empty($t['done']); }); foreach ($T as $id => $t) echo '<article><h3>' . h($t['t']) . '</h3><p>' . h(trim(($t['d'] ?? '') . ' ' . ($t['note'] ?? ''))) . '</p><form method="post" action="hub.php">' . $hid($id, 'task') . '<label>מה עשית<input name="say"></label><button>בוצע</button></form></article>'; if (!$T) echo '<p>אין כרגע</p>'; ?>
<h2 id="answers">תשובות מוכנות</h2><?php foreach ($d['msgs'] as $x) if (($x['k'] ?? '') === 'reply') echo '<article><h3>' . h($x['t']) . '</h3><pre>' . h($x['x']) . '</pre></article>'; ?>
<h2>הידע של לירן</h2><?php foreach ($d['know'] as $x) echo '<article><details><summary>' . h($x['g'] . ': ' . $x['t']) . '</summary><pre>' . h($x['x']) . '</pre></details></article>'; ?>
<h2>המספרים</h2><p class="x">נרשמו לרשימה: <?= $pc ?>. ביקורים באתר אפדוס ב־7 ימים: <?= $n['u7']['visit'] ?>. ביקורים ב־KLIP AI ב־7 ימים: <?= $n['k7']['visit'] ?>. כניסות ישר לעמוד המדריך ב־30 יום: <?= $n['u30']['guide'] ?>.</p>
<h2 id="say">דיווח ללירן</h2><form method="post" action="hub.php"><?= $hid('', 'say') ?><label>מה קרה, מה לא הצליח, מי ביקש מחיר<textarea name="say" rows="4" required></textarea></label><button>שליחה ללירן</button></form></body></html><?php exit;
}

/* ---------- entry ---------- */
if (isset($_GET['k'])) { if (!is_string($_GET['k']) || !hash_equals($secret, $_GET['k'])) gone(); setcookie('hub', $pass, $opt); header('Location: hub', true, 303); exit; }
$c = $_COOKIE['hub'] ?? ''; if (!is_string($c) || !hash_equals($pass, $c)) gone();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
  if (($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://updos.co.il' || ($_SERVER['HTTP_X_HUB'] ?? '') !== '1') gone();
  $in = json_decode((string)file_get_contents('php://input', false, null, 0, 60000), true); if (!is_array($in)) { http_response_code(400); exit; }
  $act = $in['act'] ?? ''; header('Content-Type: application/json; charset=utf-8');
  $fail = function ($m) { http_response_code(400); echo json_encode(['err' => $m], JSON_UNESCAPED_UNICODE); exit; };
  if ($act === 'out') { setcookie('hub', '', ['expires' => 1] + $opt); echo '{}'; exit; }
  if ($act !== 'state') {
    $l = $lock(); $d = $load(); $id = text($in['id'] ?? '', 24); $col = is_string($in['c'] ?? null) ? $in['c'] : ''; $v = is_array($in['v'] ?? null) ? $in['v'] : [];
    if ($act === 'set' && isset($F[$col])) {
      $n = $clean($col, $v); if ($id === '') { if (count($d[$col]) >= 2000) $fail('הרשימה מלאה'); $id = bin2hex(random_bytes(6)); $d[$col][$id] = $n + array_fill_keys(array_keys($F[$col]), '') + ($col === 'camps' ? ['at' => $now, 'sent' => []] : []); }
      elseif (isset($d[$col][$id])) $d[$col][$id] = $n + $d[$col][$id]; else $fail('לא נמצא'); if (trim($d[$col][$id]['t'] ?? '') === '') $fail('חסר שם'); }
    elseif ($act === 'many' && is_array($in['items'] ?? null)) { foreach (array_slice($in['items'], 0, 40) as $x) { if (!is_array($x)) continue; $n = $clean('tasks', $x); if (($n['t'] ?? '') === '' || count($d['tasks']) >= 2000) continue; $d['tasks'][bin2hex(random_bytes(6))] = $n + array_fill_keys(array_keys($F['tasks']), ''); } }
    elseif ($act === 'del' && isset($F[$col])) unset($d[$col][$id]);
    elseif ($act === 'done' && isset($d['tasks'][$id])) { if (!empty($d['tasks'][$id]['done'])) $d['tasks'][$id]['done'] = ''; else $finish($d['tasks'][$id]); }
    elseif ($act === 'sent' && isset($d['camps'][$id])) { $p = text($in['p'] ?? '', 10); if (!preg_match('~^05\d{8}$~D', $p)) $fail('מספר לא תקין'); if (!empty($in['undo'])) unset($d['camps'][$id]['sent'][$p]); else $d['camps'][$id]['sent'][$p] = ($in['skip'] ?? 0) ? '-' : $now; }
    elseif ($act === 'person') {
      $p = preg_replace('~^(\+?972|00972)~', '0', preg_replace('~[^\d+]~', '', text($in['p'] ?? '', 20))); if (!preg_match('~^05\d{8}$~D', $p)) $fail('המספר לא נראה תקין');
      $known = isset(readJson($leadsFile)['leads'][$p]); $r = $d['people'][$p] ?? [];
      if (!empty($in['new']) && ($known || !empty($r['name']))) $fail('האיש הזה כבר ברשימה');
      if (!$known) { $r['name'] = text($v['name'] ?? $r['name'] ?? '', 40); if (mb_strlen($r['name'], 'UTF-8') < 2) $fail('חסר שם'); $e = strtolower(text($v['email'] ?? $r['email'] ?? '', 120)); if ($e !== '' && !filter_var($e, FILTER_VALIDATE_EMAIL)) $fail('כתובת המייל לא נראית תקינה'); $r['email'] = $e; $r['src'] = text($v['src'] ?? $r['src'] ?? '', 30); $r['first'] = $r['first'] ?? $now; if (isset($v['ok'])) $r['ok'] = $v['ok'] ? (($r['ok'] ?? '') ?: $now) : ''; }
      if (isset($v['tags']) && is_array($v['tags'])) $r['tags'] = array_slice(array_values(array_unique(array_filter(array_map(function ($t) { return text($t, 24); }, $v['tags'])))), 0, 12);
      if (isset($v['note'])) $r['note'] = text($v['note'], 1500); if (isset($v['off'])) $r['off'] = $v['off'] ? (($r['off'] ?? '') ?: $now) : ''; $d['people'][$p] = $r; }
    elseif ($act === 'forget') { $p = text($in['p'] ?? '', 10); if (!preg_match('~^05\d{8}$~D', $p)) $fail('מספר לא תקין'); unset($d['people'][$p]); foreach ($d['camps'] as &$cc) unset($cc['sent'][$p]); unset($cc);
      if (is_file($leadsFile) && ($f = fopen($leadsFile, 'r+')) && flock($f, LOCK_EX)) { $g = json_decode(stream_get_contents($f), true); if (isset($g['leads'][$p])) { unset($g['leads'][$p]); rewind($f); ftruncate($f, 0); fwrite($f, json_encode($g, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)); fflush($f); } flock($f, LOCK_UN); fclose($f); }
      @unlink($dir . '/hub-yesterday.json'); } // a removed person must not stay in the spare copy
    elseif ($act === 'seen') $d['seen'] = $now;
    elseif ($act === 'rules') $d['museRules'] = text($in['x'] ?? '', 4000);
    elseif ($act === 'muselink') $d['museVer'] = (int)($d['museVer'] ?? 1) + 1;
    elseif ($act === 'unreport') $d['reports'] = [];
    else $fail('פעולה לא מוכרת');
    $save($d); flock($l, LOCK_UN);
  } else $d = $load();
  echo json_encode(['now' => $now, 'people' => $people($d), 'posts' => (object)$d['posts'], 'tasks' => (object)$d['tasks'], 'msgs' => (object)$d['msgs'], 'know' => (object)$d['know'], 'plays' => (object)$d['plays'], 'camps' => (object)$d['camps'], 'reports' => $d['reports'], 'seen' => $d['seen'] ?? '', 'rules' => $d['museRules'] ?? '', 'muse' => 'https://updos.co.il/hub.php?m=' . $museKey($d), 'num' => $numbers(), 'soc' => (object)readJson($dir . '/social.json'), 'id' => $id ?? ''], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit;
}
if (isset($_GET['csv'])) {
  header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="updos-people.csv"'); echo "\xEF\xBB\xBF"; $o = fopen('php://output', 'w');
  $safe = function ($v) { return preg_match('~^[=+\-@\t\r]~', $v) ? "'" . $v : $v; };
  fputcsv($o, ['שם', 'טלפון', 'מייל', 'מאיפה', 'הצטרף', 'אישר דיוור', 'קבוצות', 'הערה', 'ביקש הסרה'], ',', '"', '');
  foreach ($people($load()) as $r) fputcsv($o, array_map($safe, [$r['name'], substr($r['p'], 0, 3) . '-' . substr($r['p'], 3), $r['email'], $r['src'], $r['first'], $r['ok'] ?? '', implode(', ', $r['tags'] ?? []), $r['note'] ?? '', $r['off'] ?? '']), ',', '"', ''); exit;
}
if (isset($_GET['stats'])) { header('Location: stats.php?k=' . $secret, true, 303); exit; }
$dark = ($_COOKIE['hubt'] ?? '') === 'dark'; // light first, like the site; the button in the corner keeps his choice on the device
?><!DOCTYPE html>
<html lang="he" dir="rtl"<?= $dark ? '' : ' data-theme="light"' ?>><head><meta charset="utf-8"><title>מרכז השיווק</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="<?= $dark ? '#06070d' : '#f3f1ec' ?>"><link rel="icon" href="assets/img/favicon.png"><link rel="apple-touch-icon" href="assets/img/favicon.png"><style><?php readfile(__DIR__ . '/assets/hub.css') ?></style></head>
<body><header class="nav"><a href="/" aria-label="אפדוס מחשבים וסלולר, לדף הבית"><img src="assets/img/logo-mark<?= $dark ? '' : '-gold' ?>.svg" alt="" width="54" height="48"><i></i><span aria-hidden="true">אפדוס<small>מחשבים וסלולר</small></span></a><button type="button" id="mode"></button></header>
<nav id="tabs" aria-label="מרכז השיווק"></nav><main id="app" tabindex="-1"><p class="empty">טוען</p></main><dialog id="dlg"></dialog><div id="toast" role="status"></div><script src="assets/hub.js?v=<?= substr(md5_file(__DIR__ . '/assets/hub.js'), 0, 8) ?>"></script></body></html>
