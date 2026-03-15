<?php
// ============================================================
// PLACE IN: C:\xampp\htdocs\cakeshop\fix_passwords.php
// VISIT:    http://localhost/cakeshop/fix_passwords.php
// DELETE AFTER USE!
// ============================================================
require_once 'backend/api/config.php';

$db   = getDB();
$hash = password_hash('admin123', PASSWORD_BCRYPT);
$stmt = $db->prepare("UPDATE users SET password=?");
$stmt->bind_param('s', $hash);
$stmt->execute();
$n    = $stmt->affected_rows;
$stmt->close(); $db->close();
?>
<!DOCTYPE html><html><body style="font-family:sans-serif;max-width:520px;margin:60px auto;padding:0 20px">
<h2 style="color:#5C3D2E">✅ Passwords Reset!</h2>
<p>Updated <strong><?=$n?></strong> user account(s). All passwords now set to <code>admin123</code>.</p>
<table border="1" cellpadding="10" cellspacing="0" style="border-collapse:collapse;width:100%;margin-top:16px;border-color:#ddd">
  <tr style="background:#fdf6ec"><th>Role</th><th>Email</th><th>Password</th></tr>
  <tr><td>Owner</td><td>owner@cakeshop.com</td><td>admin123</td></tr>
  <tr><td>Buyer</td><td>buyer@cakeshop.com</td><td>admin123</td></tr>
</table>
<p style="margin-top:20px;color:#c0392b"><strong>⚠ Please delete this file now!</strong></p>
</body></html>
