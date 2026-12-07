<?php
require_once __DIR__.'/../config/db.php';
function json_input(){ $data=json_decode(file_get_contents('php://input'),true); return is_array($data)?$data:$_POST; }
function respond($data,$code=200){ http_response_code($code); echo json_encode($data); exit; }
function current_user($pdo){
 $header=$_SERVER['HTTP_AUTHORIZATION']??$_SERVER['REDIRECT_HTTP_AUTHORIZATION']??''; if(!$header && function_exists('getallheaders')){$h=getallheaders();$header=$h['Authorization']??$h['authorization']??'';}
 if(!preg_match('/Bearer\s+(.+)/i',$header,$m)) respond(['success'=>false,'message'=>'Authentication required'],401);
 $stmt=$pdo->prepare('SELECT id,name,email,role FROM users WHERE token=?');$stmt->execute([trim($m[1])]);$u=$stmt->fetch();
 if(!$u) respond(['success'=>false,'message'=>'Invalid or expired token'],401); return $u;
}
function require_admin($pdo){$u=current_user($pdo);if($u['role']!=='admin')respond(['success'=>false,'message'=>'Admin access required'],403);return $u;}
function upload_image($field='image'){
 if(empty($_FILES[$field])||$_FILES[$field]['error']===UPLOAD_ERR_NO_FILE)return null;
 $f=$_FILES[$field];if($f['error']!==UPLOAD_ERR_OK)respond(['success'=>false,'message'=>'Image upload failed'],400);
 if($f['size']>2*1024*1024)respond(['success'=>false,'message'=>'Image must be 2 MB or smaller'],400);
 $mime=(new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);$allowed=['image/jpeg'=>'jpg','image/png'=>'png','image/webp'=>'webp'];
 if(!isset($allowed[$mime]))respond(['success'=>false,'message'=>'Only JPG, PNG and WebP images are allowed'],400);
 $name=bin2hex(random_bytes(16)).'.'.$allowed[$mime];$dir=__DIR__.'/../uploads/';if(!is_dir($dir))mkdir($dir,0775,true);
 if(!move_uploaded_file($f['tmp_name'],$dir.$name))respond(['success'=>false,'message'=>'Could not save image'],500);return $name;
}
