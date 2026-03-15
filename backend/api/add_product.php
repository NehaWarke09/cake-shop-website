<?php
require_once 'config.php';
ownerOnly();

$name        = trim($_POST['name']        ?? '');
$price       = floatval($_POST['price']   ?? 0);
$description = trim($_POST['description'] ?? '');
$category    = trim($_POST['category']    ?? 'Cake');

if (!$name)    fail('Product name is required.');
if ($price<=0) fail('Valid price is required.');

$imageFile = null;
if (!empty($_FILES['image']['tmp_name'])) {
    $ext  = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowed = ['jpg','jpeg','png','webp','gif'];
    if (!in_array($ext, $allowed)) fail('Invalid image type. Use JPG, PNG or WEBP.');
    $imageFile = uniqid('cake_') . '.' . $ext;
    if (!move_uploaded_file($_FILES['image']['tmp_name'], UPLOAD_DIR . $imageFile)) fail('Image upload failed.');
}

$db   = getDB();
$stmt = $db->prepare("INSERT INTO products (name, price, description, category, image) VALUES (?,?,?,?,?)");
$stmt->bind_param('sdsss', $name, $price, $description, $category, $imageFile);
$stmt->execute();
$id   = $db->insert_id;
$stmt->close(); $db->close();

ok(['message'=>'Product added', 'id'=>$id], 201);
