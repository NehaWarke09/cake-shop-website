<?php
require_once 'config.php';
ownerOnly();

$id          = (int)($_POST['id']           ?? 0);
$name        = trim($_POST['name']          ?? '');
$price       = floatval($_POST['price']     ?? 0);
$description = trim($_POST['description']   ?? '');
$category    = trim($_POST['category']      ?? 'Cake');

if (!$id)   fail('Product ID required.');
if (!$name) fail('Product name is required.');
if ($price<=0) fail('Valid price is required.');

$db   = getDB();
$chk  = $db->prepare("SELECT image FROM products WHERE id=?");
$chk->bind_param('i',$id); $chk->execute();
$row  = $chk->get_result()->fetch_assoc(); $chk->close();
if (!$row) { $db->close(); fail('Product not found.',404); }

$imageFile = $row['image'];
if (!empty($_FILES['image']['tmp_name'])) {
    $ext     = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowed = ['jpg','jpeg','png','webp','gif'];
    if (!in_array($ext,$allowed)) fail('Invalid image type.');
    $newFile = uniqid('cake_').'.'.$ext;
    if (!move_uploaded_file($_FILES['image']['tmp_name'], UPLOAD_DIR.$newFile)) fail('Image upload failed.');
    if ($imageFile && file_exists(UPLOAD_DIR.$imageFile)) @unlink(UPLOAD_DIR.$imageFile);
    $imageFile = $newFile;
}

$stmt = $db->prepare("UPDATE products SET name=?, price=?, description=?, category=?, image=? WHERE id=?");
$stmt->bind_param('sdsssi', $name, $price, $description, $category, $imageFile, $id);
$stmt->execute(); $stmt->close(); $db->close();

ok(['message'=>'Product updated']);
