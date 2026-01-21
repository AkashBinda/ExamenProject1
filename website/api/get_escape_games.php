<?php
require 'db.php';

$stmt = $pdo->query("SELECT * FROM escape_games");
echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
?>