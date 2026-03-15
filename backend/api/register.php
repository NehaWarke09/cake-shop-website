<?php
require_once 'config.php';

$body     = json_decode(file_get_contents('php://input'), true);
$name     = trim($body['name']     ?? '');
$email    = trim($body['email']    ?? '');
$password = trim($body['password'] ?? '');

if (!$name)     fail('Name is required.');
if (!$email)    fail('Email is required.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail('Invalid email address.');
if (!$password) fail('Password is required.');
if (strlen($password) < 6) fail('Password must be at least 6 characters.');

$db   = getDB();
$chk  = $db->prepare("SELECT id FROM users WHERE email = ?");
$chk->bind_param('s', $email);
$chk->execute();
$chk->store_result();
if ($chk->num_rows > 0) { $chk->close(); $db->close(); fail('Email already registered.'); }
$chk->close();

$hash = password_hash($password, PASSWORD_BCRYPT);
$role = 'buyer';
$stmt = $db->prepare("INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)");
$stmt->bind_param('ssss', $name, $email, $hash, $role);
$stmt->execute();
$id = $db->insert_id;
$stmt->close(); $db->close();

$token = makeJWT(['id'=>$id,'email'=>$email,'role'=>$role,'exp'=>time()+86400]);
ok(['message'=>'Registration successful','token'=>$token,'user'=>['id'=>$id,'name'=>$name,'email'=>$email,'role'=>$role]], 201);
