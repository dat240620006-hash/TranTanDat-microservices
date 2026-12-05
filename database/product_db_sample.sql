-- =================================================================
-- LAB 03: DỮ LIỆU MẪU CHO PRODUCT SERVICE (MySQL - product_db)
-- =================================================================
CREATE DATABASE IF NOT EXISTS product_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE product_db;

-- 1. Danh mục sản phẩm (categories - 6 bản ghi)
INSERT INTO categories (name, description) VALUES
('Điện thoại thông minh', 'Smartphone chính hãng các dòng cao cấp và tầm trung'),
('Laptop & Máy tính', 'Laptop văn phòng, gaming, đồ họa và ultrabook'),
('Tai nghe & Âm thanh', 'Tai nghe không dây, chống ồn và loa Bluetooth'),
('Đồng hồ thông minh', 'Smartwatch theo dõi sức khỏe và thể thao'),
('Máy tính bảng', 'Tablet phục vụ học tập, giải trí và công việc'),
('Phụ kiện công nghệ', 'Sạc nhanh, chuột, bàn phím cơ và cáp kết nối');

-- 2. Thương hiệu (brands - 6 bản ghi)
INSERT INTO brands (name, description) VALUES
('Apple', 'Tập đoàn công nghệ Apple Inc. Hoa Kỳ'),
('Samsung', 'Thương hiệu điện tử hàng đầu Hàn Quốc'),
('Dell', 'Hãng máy tính và thiết bị văn phòng Dell Technologies'),
('Sony', 'Thương hiệu điện tử và âm thanh nổi tiếng Nhật Bản'),
('Logitech', 'Thương hiệu phụ kiện máy tính Thụy Sĩ'),
('Xiaomi', 'Hệ sinh thái thiết bị thông minh giá tốt');

-- 3. Sản phẩm (products - 10 bản ghi)
INSERT INTO products (name, description, price, quantity, image_url, is_featured, view_count, category_id, brand_id) VALUES
('iPhone 16 Pro Max 256GB', 'Chip A18 Pro mạnh mẽ, khung Titan tự nhiên, camera 48MP', 34990000.00, 45, 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', TRUE, 320, 1, 1),
('Samsung Galaxy S24 Ultra 512GB', 'Tích hợp Galaxy AI, bút S-Pen, camera zoom 100x', 29990000.00, 30, 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80', TRUE, 215, 1, 2),
('MacBook Pro 14 inch M3 Pro', 'Màn hình Liquid Retina XDR, RAM 18GB, SSD 512GB', 48990000.00, 15, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80', TRUE, 190, 2, 1),
('Laptop Dell Inspiron 15 3530', 'Intel Core i7 Gen 13, RAM 16GB, màn hình 15.6 inch FHD', 15990000.00, 25, 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80', FALSE, 142, 2, 3),
('Tai nghe Sony WH-1000XM5', 'Chống ồn chủ động hàng đầu, pin 30 giờ, âm thanh Hi-Res', 7990000.00, 40, 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80', TRUE, 280, 3, 4),
('AirPods Pro 2 USB-C', 'Chip H2 chống ồn chủ động, hộp sạc MagSafe USB-C', 6190000.00, 60, 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80', FALSE, 175, 3, 1),
('Apple Watch Series 10 GPS 42mm', 'Màn hình OLED rộng hơn, đo nhịp tim và ECG chính xác', 10990000.00, 35, 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80', FALSE, 110, 4, 1),
('iPad Air M2 11 inch WiFi 128GB', 'Chip Apple M2 siêu mượt, hỗ trợ Apple Pencil Pro', 16490000.00, 20, 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80', TRUE, 158, 5, 1),
('Chuột Logitech G102 Lightsync', 'Cảm biến 8000 DPI, LED RGB 16.8 triệu màu, siêu nhẹ', 590000.00, 120, 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80', FALSE, 410, 6, 5),
('Xiaomi Watch S3 HyperOS', 'Thiết kế viền bezel tháo lắp linh hoạt, pin 15 ngày', 3290000.00, 50, 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80', FALSE, 95, 4, 6);

-- 4. Hình ảnh sản phẩm (product_images - 6 bản ghi)
INSERT INTO product_images (image_url, is_thumbnail, product_id) VALUES
('https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80', TRUE, 1),
('https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80', TRUE, 2),
('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80', TRUE, 3),
('https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80', TRUE, 4),
('https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80', TRUE, 5),
('https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80', TRUE, 9);

-- 5. Đánh giá sản phẩm (reviews - 6 bản ghi)
INSERT INTO reviews (customer_name, rating, comment, created_at, product_id) VALUES
('Nguyễn Minh Khang', 5, 'iPhone 16 Pro Max cầm cực kỳ đầm tay, camera quay 4K nét căng.', NOW(), 1),
('Lê Thị Ngọc Hân', 5, 'Giao hàng siêu nhanh, máy nguyên seal chính hãng VN/A.', NOW(), 1),
('Trần Văn Hùng', 4, 'Galaxy S24 Ultra AI dịch thuật rất tiện, pin dùng cả ngày thoải mái.', NOW(), 2),
('Phạm Quốc Bảo', 5, 'MacBook Pro M3 Pro render video cực nhanh, màn hình đẹp xuất sắc.', NOW(), 3),
('Võ Hoàng Nam', 5, 'Tai nghe Sony XM5 chống ồn quá đỉnh, đi máy bay cực kỳ êm.', NOW(), 5),
('Đỗ Thảo Vy', 4, 'Chuột Logitech G102 giá rẻ mà bấm rất nảy, LED đẹp.', NOW(), 9);
