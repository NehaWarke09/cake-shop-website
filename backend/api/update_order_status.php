<?php
require_once 'config.php';
ownerOnly();

$body   = json_decode(file_get_contents('php://input'), true);
$id     = (int)($body['id']     ?? 0);
$status = trim($body['status']  ?? '');
$valid  = ['Pending','Preparing','Delivered'];

if (!$id)                    fail('Order ID required.');
if (!in_array($status,$valid)) fail('Invalid status. Use: '.implode(', ',$valid));

$db   = getDB();
$stmt = $db->prepare("UPDATE orders SET status=? WHERE id=?");
$stmt->bind_param('si',$status,$id);
$stmt->execute();
if ($stmt->affected_rows === 0) { $stmt->close(); $db->close(); fail('Order not found.',404); }
$stmt->close(); $db->close();

ok(['message'=>"Order #$id updated to $status"]);
