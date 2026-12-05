-- =================================================================
-- LAB 03: DỮ LIỆU MẪU CHO ORDER SERVICE (SQL Server - order_db)
-- =================================================================
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'order_db')
BEGIN
    CREATE DATABASE order_db;
END;
GO

USE order_db;
GO

-- Tạo dữ liệu mẫu Voucher khuyến mãi (5 bản ghi)
INSERT INTO vouchers (code, description, discount_percent, discount_amount, min_order_amount, usage_limit, used_count, is_active) VALUES
('GIAM100K', N'Giảm trực tiếp 100.000đ cho đơn từ 1.000.000đ', NULL, 100000.00, 1000000.00, 100, 0, 1),
('GIAM500K', N'Giảm trực tiếp 500.000đ cho đơn từ 10.000.000đ', NULL, 500000.00, 10000000.00, 50, 0, 1),
('SALE10', N'Giảm 10% tối đa cho mọi đơn hàng từ 2.000.000đ', 10.0, NULL, 2000000.00, 200, 0, 1),
('WELCOME50K', N'Mã chào mừng khách hàng mới giảm 50.000đ', NULL, 50000.00, 500000.00, 500, 0, 1),
('VIP15', N'Ưu đãi thành viên VIP giảm 15% cho đơn từ 20.000.000đ', 15.0, NULL, 20000000.00, 30, 0, 1);
GO
