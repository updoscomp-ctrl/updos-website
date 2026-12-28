<?php
// Counts visits and clicks on the contact buttons. Daily totals only: no IP, no cookies, no personal details.
// The totals are kept outside the public folder, in ../stats/clicks.json, and are shown in https://updos.co.il/stats.php
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || !in_array($host, ['updos.co.il', 'klip.updos.co.il'], true)
    || ($_SERVER['HTTP_ORIGIN'] ?? '') !== 'https://' . $host) { http_response_code(404); exit; }
$page = $_POST['p'] ?? ''; $kind = $_POST['k'] ?? ''; $from = $_POST['s'] ?? '';
if (!is_string($page) || !preg_match('~^[a-z0-9-]{1,40}(/[a-z0-9-]{1,40})?$~D', $page) || !is_file(__DIR__ . '/' . ($page === 'home' ? 'index' : $page) . '.html')
    || !in_array($kind, ['visit', 'whatsapp', 'phone', 'map'], true)
    || !in_array($from, ['ads', 'google', 'search', 'social', 'ai', 'updos', 'other', 'direct'], true)) { http_response_code(400); exit; }
$dir = dirname(__DIR__) . '/stats';
if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) { http_response_code(500); exit; }
$f = @fopen($dir . '/clicks.json', 'c+');
if (!$f || !flock($f, LOCK_EX)) { http_response_code(500); exit; }
$raw = stream_get_contents($f);
$data = $raw === '' ? [] : json_decode($raw, true);
if (!is_array($data)) { http_response_code(500); exit; } // never overwrite a file we cannot read
$day = (new DateTime('now', new DateTimeZone('Asia/Jerusalem')))->format('Y-m-d');
$key = "$kind|$page|$from";
$data[$day][$key] = ($data[$day][$key] ?? 0) + 1;
rewind($f); ftruncate($f, 0); fwrite($f, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)); fflush($f); flock($f, LOCK_UN); fclose($f);
http_response_code(204);
