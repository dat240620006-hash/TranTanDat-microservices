-- ========================================================
-- LAB 02: DATABASE INITIALIZATION SCRIPT
-- ========================================================

-- 1. MYSQL SCRIPT CHO PRODUCT SERVICE (Port: 8081)
-- Tạo Database product_db
CREATE DATABASE IF NOT EXISTS product_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE product_db;

-- Lưu ý: Hibernate sẽ tự động sinh bảng nhờ spring.jpa.hibernate.ddl-auto=update.
-- Dưới đây là cấu trúc bảng tham khảo nếu cần tạo trực tiếp (Cách 1 trong đề bài):
/*
CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS brands (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(500)
);

CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description VARCHAR(1000),
    price DECIMAL(15,2) NOT NULL,
    quantity INT NOT NULL,
    image_url VARCHAR(500),
    category_id BIGINT,
    brand_id BIGINT,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS product_images (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    image_url VARCHAR(500) NOT NULL,
    is_thumbnail BOOLEAN DEFAULT FALSE,
    product_id BIGINT,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
*/

-- ========================================================
-- 2. SQL SERVER SCRIPT CHO ORDER SERVICE (Port: 8082)
-- Chạy trên MS SQL Server Management Studio (SSMS)
-- ========================================================
/*
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'order_db')
BEGIN
    CREATE DATABASE order_db;
END;
GO

USE order_db;
GO

-- Cấu trúc bảng tham khảo:
CREATE TABLE orders (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    order_code VARCHAR(50) UNIQUE,
    customer_name NVARCHAR(150) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(100),
    shipping_address NVARCHAR(255) NOT NULL,
    total_amount DECIMAL(15,2) NOT NULL,
    status VARCHAR(50) NOT NULL,
    order_date DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE order_items (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    order_id BIGINT,
    product_id BIGINT NOT NULL,
    product_name NVARCHAR(200) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    quantity INT NOT NULL,
    total_price DECIMAL(15,2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

CREATE TABLE carts (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    customer_id BIGINT NOT NULL UNIQUE,
    created_at DATETIME2 DEFAULT GETDATE(),
    updated_at DATETIME2 DEFAULT GETDATE()
);

CREATE TABLE cart_items (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    cart_id BIGINT,
    product_id BIGINT NOT NULL,
    product_name NVARCHAR(200) NOT NULL,
    unit_price DECIMAL(15,2) NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE
);
GO
*/
