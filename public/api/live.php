<?php
/*
 * Tells the website whether the SufiLive YouTube channel is live right now.
 * Answer: {"live":true,"videoId":"...","title":"..."} or {"live":false}
 *
 * The YouTube API key is NOT in this file (this file is public on GitHub).
 * Put it in a file OUTSIDE public_html, next to it, named sufi-life-config.php:
 *
 *   <?php return ['youtube_api_key' => 'PASTE-KEY-HERE'];
 *
 * Cost: 2 API units per check, at most one check a minute = under 3,000 of the free 10,000 a day.
 */
header('Content-Type: application/json');
header('Cache-Control: no-store');

$CHANNEL_ID = 'UC6_L-INyWa1S6A7oTeVFOiA';
$CACHE_SECONDS = 60;

$cacheFile = sys_get_temp_dir() . '/sufi-life-live.json';
if (is_file($cacheFile) && time() - filemtime($cacheFile) < $CACHE_SECONDS) {
    readfile($cacheFile);
    exit;
}

$configFile = dirname(__DIR__, 2) . '/sufi-life-config.php';
$config = is_file($configFile) ? include $configFile : [];
$key = is_array($config) ? trim((string)($config['youtube_api_key'] ?? '')) : '';

function yt_get(string $url): ?array {
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 6]);
        $body = curl_exec($ch);
        curl_close($ch);
    } else {
        $body = @file_get_contents($url, false, stream_context_create(['http' => ['timeout' => 6]]));
    }
    $data = $body ? json_decode($body, true) : null;
    return is_array($data) ? $data : null;
}

$result = ['live' => false];
if ($key !== '') {
    // The channel's uploads list (cheap: 1 unit). A live broadcast shows up there while it runs.
    $uploads = 'UU' . substr($CHANNEL_ID, 2);
    $list = yt_get('https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=10&playlistId='
        . urlencode($uploads) . '&key=' . urlencode($key));
    $ids = [];
    foreach (($list['items'] ?? []) as $item) {
        $id = $item['contentDetails']['videoId'] ?? '';
        if (preg_match('/^[\w-]{11}$/', $id)) $ids[] = $id;
    }
    if ($ids) {
        $videos = yt_get('https://www.googleapis.com/youtube/v3/videos?part=snippet&id=' . implode(',', $ids)
            . '&key=' . urlencode($key));
        foreach (($videos['items'] ?? []) as $v) {
            if (($v['snippet']['liveBroadcastContent'] ?? '') === 'live') {
                $result = ['live' => true, 'videoId' => $v['id'], 'title' => $v['snippet']['title'] ?? ''];
                break;
            }
        }
    }
}

$json = json_encode($result);
@file_put_contents($cacheFile, $json, LOCK_EX);
echo $json;
