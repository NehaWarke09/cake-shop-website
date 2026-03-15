<?php
require_once 'config.php';

// Enable errors for debugging (remove in production)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Read input JSON
$body = json_decode(file_get_contents('php://input'), true);

$email    = trim($body['email'] ?? '');
$password = trim($body['password'] ?? '');

if (!$email || !$password) {
    fail('Email and password are required.');
}

// Get DB connection
$db = getDB();

// Prepare statement
$stmt = $db->prepare("SELECT id, name, email, password, role FROM users WHERE email = ?");
if (!$stmt) {
    fail('Database query failed: ' . $db->error);
}
$stmt->bind_param('s', $email);
$stmt->execute();

// Use bind_result if get_result() is not available
$stmt->bind_result($id, $name, $db_email, $db_password, $role);
if (!$stmt->fetch()) {
    $stmt->close();
    $db->close();
    fail('Invalid email or password.', 401);
}

$stmt->close();
$db->close();

// Verify password
if (!password_verify($password, $db_password)) {
    fail('Invalid email or password.', 401);
}

// Create JWT
$token = makeJWT([
    'id'    => $id,
    'email' => $db_email,
    'role'  => $role,
    'exp'   => time() + 86400 // 24 hours
]);

// Return response
ok([
    'message' => 'Login successful',
    'token'   => $token,
    'user'    => ['id'=>$id, 'name'=>$name, 'email'=>$db_email, 'role'=>$role]
]);
?>