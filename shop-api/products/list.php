<?php require_once '../config/cors.php';require_once '../config/db.php';
$sql='SELECT p.*,c.name AS category_name FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE 1=1';$args=[];
if(!empty($_GET['search'])){$sql.=' AND (p.name LIKE ? OR p.description LIKE ?)';$v='%'.$_GET['search'].'%';$args[]=$v;$args[]=$v;}
if(!empty($_GET['category'])){$sql.=' AND p.category_id=?';$args[]=(int)$_GET['category'];}
$sort=$_GET['sort']??'';$sql.=$sort==='price_asc'?' ORDER BY p.price ASC':($sort==='price_desc'?' ORDER BY p.price DESC':' ORDER BY p.created_at DESC');
if(isset($_GET['limit'])){$limit=max(1,min(100,(int)$_GET['limit']));$sql.=' LIMIT '.$limit;}
$s=$pdo->prepare($sql);$s->execute($args);echo json_encode(['success'=>true,'products'=>$s->fetchAll()]);
