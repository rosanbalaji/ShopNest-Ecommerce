<?php require_once '../config/cors.php';require_once '../helpers/auth.php';require_admin($pdo);
$id=(int)($_POST['id']??0);$s=$pdo->prepare('SELECT image FROM products WHERE id=?');$s->execute([$id]);$old=$s->fetch();if(!$old)respond(['success'=>false,'message'=>'Product not found'],404);
$name=trim($_POST['name']??'');$desc=trim($_POST['description']??'');$price=(float)($_POST['price']??0);$stock=(int)($_POST['stock']??-1);$cat=(int)($_POST['category_id']??0);
if(!$name||!$desc||$price<=0||$stock<0||$cat<=0)respond(['success'=>false,'message'=>'Please complete all product fields correctly'],422);
$image=upload_image()??$old['image'];$q=$pdo->prepare('UPDATE products SET category_id=?,name=?,description=?,price=?,stock=?,image=? WHERE id=?');$q->execute([$cat,$name,$desc,$price,$stock,$image,$id]);respond(['success'=>true]);
