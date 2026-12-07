<?php require_once '../config/cors.php';require_once '../helpers/auth.php';
$d=json_input();$name=trim($d['name']??'');$email=filter_var($d['email']??'',FILTER_VALIDATE_EMAIL);$pass=$d['password']??'';
if(!$name||!$email||strlen($pass)<8)respond(['success'=>false,'message'=>'Enter a name, valid email and password (minimum 8 characters).'],422);
try{$s=$pdo->prepare('INSERT INTO users(name,email,password,role) VALUES(?,?,?,\'user\')');$s->execute([$name,$email,password_hash($pass,PASSWORD_DEFAULT)]);respond(['success'=>true,'message'=>'Account created']);}
catch(PDOException $e){respond(['success'=>false,'message'=>'Email is already registered'],409);}
