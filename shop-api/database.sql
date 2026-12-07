CREATE DATABASE IF NOT EXISTS shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop_db;
SET FOREIGN_KEY_CHECKS=0;
DROP TABLE IF EXISTS order_items; DROP TABLE IF EXISTS orders; DROP TABLE IF EXISTS products; DROP TABLE IF EXISTS categories; DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS=1;
CREATE TABLE users (
 id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(190) NOT NULL UNIQUE,
 password VARCHAR(255) NOT NULL, role ENUM('user','admin') NOT NULL DEFAULT 'user',
 token VARCHAR(128) NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
CREATE TABLE categories (id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL UNIQUE) ENGINE=InnoDB;
CREATE TABLE products (
 id INT AUTO_INCREMENT PRIMARY KEY, category_id INT NOT NULL, name VARCHAR(180) NOT NULL,
 description TEXT NOT NULL, price DECIMAL(10,2) NOT NULL, stock INT NOT NULL DEFAULT 0,
 image VARCHAR(255) NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(category_id) REFERENCES categories(id) ON DELETE RESTRICT
) ENGINE=InnoDB;
CREATE TABLE orders (
 id INT AUTO_INCREMENT PRIMARY KEY,user_id INT NOT NULL,total DECIMAL(10,2) NOT NULL,
 status ENUM('Pending','Shipped','Delivered','Cancelled') NOT NULL DEFAULT 'Pending',
 name VARCHAR(120) NOT NULL,phone VARCHAR(20) NOT NULL,address TEXT NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB;
CREATE TABLE order_items (
 id INT AUTO_INCREMENT PRIMARY KEY,order_id INT NOT NULL,product_id INT NULL,qty INT NOT NULL,
 price DECIMAL(10,2) NOT NULL,FOREIGN KEY(order_id) REFERENCES orders(id) ON DELETE CASCADE,
 FOREIGN KEY(product_id) REFERENCES products(id) ON DELETE SET NULL
) ENGINE=InnoDB;
INSERT INTO categories(name) VALUES ('Electronics'),('Fashion'),('Home & Living'),('Accessories'),('Lifestyle');
INSERT INTO products(category_id,name,description,price,stock,image) VALUES
(1,'Wireless Headphones','Comfortable wireless headphones with clear sound and long battery life.',2499,25,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'),
(1,'Smart Watch','A modern smart watch for everyday activity tracking and notifications.',3299,18,'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'),
(1,'Portable Speaker','Compact Bluetooth speaker with rich sound for indoor and outdoor use.',1799,30,'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800'),
(2,'Classic Backpack','A versatile everyday backpack with spacious compartments.',1499,22,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800'),
(2,'Minimal Sneakers','Lightweight casual sneakers designed for daily comfort.',2199,16,'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800'),
(3,'Desk Lamp','Elegant LED desk lamp with adjustable brightness.',999,40,'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800'),
(4,'Leather Wallet','Slim wallet with practical card slots and a clean finish.',799,35,'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800'),
(4,'Sunglasses','Timeless sunglasses with UV-protective lenses.',1199,20,'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800'),
(5,'Insulated Bottle','Reusable stainless steel bottle that keeps drinks at temperature.',699,50,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800'),
(3,'Ceramic Planter','Minimal ceramic planter for your desk or living space.',549,28,'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800');
-- Create the admin account after importing by following README instructions.
