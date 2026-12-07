<?php require_once '../config/cors.php';require_once '../helpers/auth.php';require_admin($pdo);
$name=trim($_POST['name']??'');$desc=trim($_POST['description']??'');$price=(float)($_POST['price']??0);$stock=(int)($_POST['stock']??-1);$cat=(int)($_POST['category_id']??0);
if(!$name||!$desc||$price<=0||$stock<0||$cat<=0)respond(['success'=>false,'message'=>'Please complete all product fields correctly'],422);
$image=upload_image();$s=$pdo->prepare('INSERT INTO products(category_id,name,description,price,stock,image) VALUES(?,?,?,?,?,?)');$s->execute([$cat,$name,$desc,$price,$stock,$image]);respond(['success'=>true,'id'=>$pdo->lastInsertId()]);
