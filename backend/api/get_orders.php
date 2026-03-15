<?php
require_once 'config.php';
$user = authOnly();

$db  = getDB();

if ($user['role'] === 'owner') {
    $res = $db->query("
        SELECT o.*, u.name AS buyer_name, u.email AS buyer_email
        FROM orders o
        JOIN users u ON u.id = o.user_id
        ORDER BY o.created_at DESC
    ");
} else {
    $uid  = $user['id'];
    $stmt = $db->prepare("SELECT o.*, u.name AS buyer_name, u.email AS buyer_email
        FROM orders o JOIN users u ON u.id=o.user_id
        WHERE o.user_id=? ORDER BY o.created_at DESC");
    $stmt->bind_param('i',$uid); $stmt->execute();
    $res  = $stmt->get_result();
}

$orders = [];
while ($row = $res->fetch_assoc()) {
    $oid  = $row['id'];
    $is   = $db->prepare("
        SELECT oi.*, p.name AS product_name, p.image
        FROM order_items oi
        JOIN products p ON p.id = oi.product_id
        WHERE oi.order_id = ?
    ");
    $is->bind_param('i',$oid); $is->execute();
    $ir   = $is->get_result();
    $row['items'] = [];
    while ($i = $ir->fetch_assoc()) {
        $i['image_url'] = $i['image'] ? UPLOAD_URL.$i['image'] : null;
        $row['items'][] = $i;
    }
    $is->close();
    $orders[] = $row;
}
$db->close();
ok($orders);
