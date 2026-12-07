<?php require_once '../config/cors.php';require_once '../helpers/auth.php';
$d=json_input();$s=$pdo->prepare('SELECT id,name,email,password,role FROM users WHERE email=?');$s->execute([trim($d['email']??'')]);$u=$s->fetch();
if(!$u||!password_verify($d['password']??'',$u['password']))respond(['success'=>false,'message'=>'Invalid email or password'],401);
$token=bin2hex(random_bytes(32));$up=$pdo->prepare('UPDATE users SET token=? WHERE id=?');$up->execute([$token,$u['id']]);unset($u['password']);respond(['success'=>true,'token'=>$token,'user'=>$u]);
