<?php
require 'db.php';

$stmt = $pdo->query("SELECT * FROM multiplayer_games");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>