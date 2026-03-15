<?php
require_once 'config.php';
$user = authOnly();

$body  = json_decode(file_get_contents('php://input'), true);
$items = $body['items'] ?? [];
$special = $body['special_instructions'] ?? '';

if (empty($items)) fail('Cart is empty.');

$db    = getDB();
$total = 0;
$rows  = [];

foreach ($items as $item) {
    $pid = (int)($item['product_id'] ?? 0);
    $qty = (int)($item['quantity']   ?? 1);
    if ($pid<=0 || $qty<=0) continue;

    $s   = $db->prepare("SELECT id, price FROM products WHERE id=?");
    $s->bind_param('i',$pid);
    $s->execute();
    $p   = $s->get_result()->fetch_assoc();
    $s->close();

    if (!$p) fail("Product #$pid not found.");

    $total += $p['price'] * $qty;
    $rows[] = ['product_id'=>$pid, 'quantity'=>$qty, 'price'=>$p['price']];
}

if (empty($rows)) fail('No valid items.');

$uid  = $user['id'];

$stmt = $db->prepare("INSERT INTO orders (user_id, total_price, special_instructions) VALUES (?,?,?)");
$stmt->bind_param('ids',$uid,$total,$special);
$stmt->execute();
$oid  = $db->insert_id;
$stmt->close();

foreach ($rows as $r) {
    $s = $db->prepare("INSERT INTO order_items (order_id,product_id,quantity,price) VALUES (?,?,?,?)");
    $s->bind_param('iiid',$oid,$r['product_id'],$r['quantity'],$r['price']);
    $s->execute();
    $s->close();
}

$db->close();

ok([
  'message'=>'Order placed',
  'order_id'=>$oid,
  'total'=>$total,
  'special_instructions'=>$special
], 201);