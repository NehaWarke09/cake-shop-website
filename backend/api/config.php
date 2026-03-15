<?php
// ================================================
// DATABASE CONFIG — edit if needed
// ================================================
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'cakeshop');

define('JWT_SECRET', 'cakeshop_secret_key_2024');
define('UPLOAD_DIR', __DIR__ . '/../uploads/');
define('UPLOAD_URL', 'http://localhost/cakeshop/backend/uploads/');

// ================================================
// CORS — allow Angular dev server
// ================================================
$origin = $_SERVER['HTTP_ORIGIN'] ?? '*';
header("Access-Control-Allow-Origin: $origin");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200); exit;
}

// ================================================
// DB CONNECTION
// ================================================
function getDB() {
    $db = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    if ($db->connect_error) {
        http_response_code(500);
        echo json_encode(['error' => 'DB connection failed: ' . $db->connect_error]);
        exit;
    }
    $db->set_charset('utf8mb4');
    return $db;
}

// ================================================
// JWT helpers (HS256, no library needed)
// ================================================
function base64url($data) {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}
function makeJWT($payload) {
    $h = base64url(json_encode(['alg'=>'HS256','typ'=>'JWT']));
    $p = base64url(json_encode($payload));
    $sig = base64url(hash_hmac('sha256', "$h.$p", JWT_SECRET, true));
    return "$h.$p.$sig";
}
function checkJWT($token) {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    [$h,$p,$sig] = $parts;
    $expected = base64url(hash_hmac('sha256', "$h.$p", JWT_SECRET, true));
    if (!hash_equals($expected, $sig)) return null;
    $payload = json_decode(base64_decode(strtr($p,'-_','+/')), true);
    if (!$payload || (isset($payload['exp']) && $payload['exp'] < time())) return null;
    return $payload;
}
function getUser() {
    $token = null;
    if (!empty($_SERVER['HTTP_AUTHORIZATION'])) {
        $token = str_replace('Bearer ', '', $_SERVER['HTTP_AUTHORIZATION']);
    } elseif (!empty($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
        $token = str_replace('Bearer ', '', $_SERVER['REDIRECT_HTTP_AUTHORIZATION']);
    } elseif (function_exists('getallheaders')) {
        $hdrs = getallheaders();
        foreach ($hdrs as $k=>$v) {
            if (strtolower($k)==='authorization') $token = str_replace('Bearer ','',$v);
        }
    }
    if (!$token) return null;
    return checkJWT($token);
}
function ownerOnly() {
    $u = getUser();
    if (!$u || $u['role'] !== 'owner') {
        http_response_code(403);
        echo json_encode(['error'=>'Owner access required']);
        exit;
    }
    return $u;
}
function authOnly() {
    $u = getUser();
    if (!$u) {
        http_response_code(401);
        echo json_encode(['error'=>'Login required']);
        exit;
    }
    return $u;
}

// ================================================
// Response helpers
// ================================================
function ok($data, $code=200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}
function fail($msg, $code=400) {
    http_response_code($code);
    echo json_encode(['error'=>$msg]);
    exit;
}
