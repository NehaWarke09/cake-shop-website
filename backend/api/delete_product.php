<?php
require_once 'config.php';
ownerOnly();

$body = json_decode(file_get_contents('php://input'), true);
$id   = (int)($body['id'] ?? 0);
if (!$id) fail('Product ID required.');

$db   = getDB();
$chk  = $db->prepare("SELECT image FROM products WHERE id=?");
$chk->bind_param('i',$id); $chk->execute();
$row  = $chk->get_result()->fetch_assoc(); $chk->close();
if (!$row) { $db->close(); fail('Product not found.',404); }

if ($row['image'] && file_exists(UPLOAD_DIR.$row['image'])) @unlink(UPLOAD_DIR.$row['image']);

$stmt = $db->prepare("DELETE FROM products WHERE id=?");
$stmt->bind_param('i',$id); $stmt->execute(); $stmt->close(); $db->close();

ok(['message'=>'Product deleted']);
