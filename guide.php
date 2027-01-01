<?php
// Saves who asked for the free guide (guide.html). The list is kept outside the public folder, in ../stats/guide-leads.json,
// and is shown only in the owner's private page, guide-list.php. Nothing is saved without the consent tick.
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Content-Type: application/json; charset=utf-8');
function out($code, $a) { http_response_code($code); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || strtolower($_SERVER['HTTP_HOST'] ?? '') !== 'updos.co.il'
    || ($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://updos.co.il') { http_response_code(404); exit; }
$in = function ($k) { $v = $_POST[$k] ?? ''; return is_string($v) && strlen($v) < 400 && preg_match('//u', $v) ? trim(preg_replace('~[\p{C}\s]+~u', ' ', $v)) : ''; };
if ($in('site') !== '') out(200, ['ok' => true]); // hidden field that only bots fill
$name = $in('name'); $phone = preg_replace('~^(\+?972|00972)~', '0', preg_replace('~[^\d+]~', '', $in('phone'))); $mail = strtolower($in('email'));
if (!preg_match('~^[\p{L}\p{M}\'"׳״ .-]{2,40}$~u', $name)) out(400, ['f' => 'nm']);
if (!preg_match('~^05\d{8}$~D', $phone)) out(400, ['f' => 'ph']);
if (strlen($mail) > 120 || !filter_var($mail, FILTER_VALIDATE_EMAIL)) out(400, ['f' => 'em']);
if ($in('ok') !== '1') out(400, ['f' => 'ok']);
$dir = dirname(__DIR__) . '/stats';
if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) out(500, []);
$path = $dir . '/guide-leads.json';
$f = @fopen($path, 'c+');
if (!$f || !flock($f, LOCK_EX)) out(500, []);
@chmod($path, 0600);
$raw = stream_get_contents($f);
$d = $raw === '' ? ['leads' => [], 'rate' => []] : json_decode($raw, true);
if (!is_array($d) || !isset($d['leads'])) out(500, []); // never overwrite a file we cannot read
// at most 15 sign-ups an hour from one connection, and 400 in all. Only a shortened fingerprint is kept, for one hour.
$now = time(); $who = substr(hash('sha256', $path . date('Y-m-d-H') . ($_SERVER['REMOTE_ADDR'] ?? '')), 0, 12);
$d['rate'] = array_values(array_filter($d['rate'] ?? [], function ($r) use ($now) { return $r[0] > $now - 3600; }));
if (count($d['rate']) >= 400 || count(array_filter($d['rate'], function ($r) use ($who) { return $r[1] === $who; })) >= 15) out(429, []);
$d['rate'][] = [$now, $who];
$when = (new DateTime('now', new DateTimeZone('Asia/Jerusalem')))->format('Y-m-d H:i');
$old = $d['leads'][$phone] ?? null; // the same phone again updates the row, never a second one
$d['leads'][$phone] = ['name' => $name, 'email' => $mail, 'first' => $old['first'] ?? $when, 'last' => $when, 'consent' => 'v1 ' . $when];
$json = json_encode($d, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
if ($json === false) out(500, []);
rewind($f); ftruncate($f, 0); $w = fwrite($f, $json); fflush($f); flock($f, LOCK_UN); fclose($f);
$w === strlen($json) ? out(200, ['ok' => true]) : out(500, []);
