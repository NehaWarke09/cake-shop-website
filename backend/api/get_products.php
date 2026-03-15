<?php
require_once 'config.php';

$db = getDB();

if (!empty($_GET['id'])) {
    $id   = (int)$_GET['id'];
    $stmt = $db->prepare("SELECT * FROM products WHERE id = ?");
    $stmt->bind_param('i', $id);
    $stmt->execute();
    $row  = $stmt->get_result()->fetch_assoc();
    $stmt->close(); $db->close();
    if (!$row) fail('Product not found.', 404);
    $row['image_url'] = $row['image'] ? UPLOAD_URL . $row['image'] : null;
    ok($row);
} else {
    $result = $db->query("SELECT * FROM products ORDER BY created_at DESC");
    $rows   = [];
    while ($r = $result->fetch_assoc()) {
        $r['image_url'] = $r['image'] ? UPLOAD_URL . $r['image'] : null;
        $rows[] = $r;
    }
    $db->close();
    ok($rows);
}
