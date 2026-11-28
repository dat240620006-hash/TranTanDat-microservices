-- ========================================================
-- LAB 02: DATABASE INITIALIZATION SCRIPT (ADVANCED)
-- ========================================================

-- 1. MYSQL SCRIPT CHO PRODUCT SERVICE (Port: 8081)
CREATE DATABASE IF NOT EXISTS product_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE product_db;

-- Bảng đánh giá sản phẩm (Tính năng mở rộng)
/*
CREATE TABLE IF NOT EXISTS reviews (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(150) NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment VARCHAR(1000),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    product_id BIGINT NOT NULL,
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

-- Bảng mã giảm giá Voucher (Tính năng mở rộng)
CREATE TABLE vouchers (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    description NVARCHAR(255),
    discount_percent FLOAT,
    discount_amount DECIMAL(15,2),
    min_order_amount DECIMAL(15,2) DEFAULT 0,
    usage_limit INT DEFAULT 100,
    used_count INT DEFAULT 0,
    expiry_date DATETIME2,
    is_active BIT DEFAULT 1
);

-- Bảng lịch sử trạng thái đơn hàng (Tính năng mở rộng)
CREATE TABLE order_status_history (
    id BIGINT IDENTITY(1,1) PRIMARY KEY,
    order_id BIGINT NOT NULL,
    previous_status VARCHAR(50),
    new_status VARCHAR(50) NOT NULL,
    note NVARCHAR(255),
    updated_at DATETIME2 DEFAULT GETDATE()
);
GO
*/
