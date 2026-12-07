<?php
// Run only from a command prompt: php create_admin.php
if (PHP_SAPI !== 'cli') { http_response_code(403); exit("Run this script from the command line only."); }
require_once __DIR__ . '/config/db.php';
$name = trim(readline("Admin name: "));
$email = trim(readline("Admin email: "));
$password = readline("Admin password (minimum 8 characters): ");
if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($password) < 8) {
    fwrite(STDERR, "Invalid details. Name, valid email and an 8+ character password are required.\n"); exit(1);
}
$hash = password_hash($password, PASSWORD_DEFAULT);
try {
    $stmt = $pdo->prepare("INSERT INTO users (name,email,password,role) VALUES (?,?,?,'admin')");
    $stmt->execute([$name,$email,$hash]);
    echo "Admin account created. You can now log in on the website.\n";
} catch (PDOException $e) {
    fwrite(STDERR, "Could not create admin. The email may already exist.\n"); exit(1);
}
