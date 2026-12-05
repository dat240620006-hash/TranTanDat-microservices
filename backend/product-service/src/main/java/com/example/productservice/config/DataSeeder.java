package com.example.productservice.config;

import com.example.productservice.entity.Brand;
import com.example.productservice.entity.Category;
import com.example.productservice.entity.Product;
import com.example.productservice.entity.ProductImage;
import com.example.productservice.entity.Review;
import com.example.productservice.repository.BrandRepository;
import com.example.productservice.repository.CategoryRepository;
import com.example.productservice.repository.ProductImageRepository;
import com.example.productservice.repository.ProductRepository;
import com.example.productservice.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedProductData(
            CategoryRepository categoryRepo,
            BrandRepository brandRepo,
            ProductRepository productRepo,
            ProductImageRepository imageRepo,
            ReviewRepository reviewRepo) {
        return args -> {
            if (categoryRepo.count() > 0 || productRepo.count() > 0) {
                return;
            }

            Category cPhone = categoryRepo.save(new Category(null, "Điện thoại thông minh", "Smartphone chính hãng các dòng cao cấp và tầm trung"));
            Category cLaptop = categoryRepo.save(new Category(null, "Laptop & Máy tính", "Laptop văn phòng, gaming, đồ họa và ultrabook"));
            Category cAudio = categoryRepo.save(new Category(null, "Tai nghe & Âm thanh", "Tai nghe không dây, chống ồn và loa Bluetooth"));
            Category cWatch = categoryRepo.save(new Category(null, "Đồng hồ thông minh", "Smartwatch theo dõi sức khỏe và thể thao"));
            Category cTablet = categoryRepo.save(new Category(null, "Máy tính bảng", "Tablet phục vụ học tập, giải trí và công việc"));
            Category cAcc = categoryRepo.save(new Category(null, "Phụ kiện công nghệ", "Sạc nhanh, chuột, bàn phím cơ và cáp kết nối"));

            Brand bApple = brandRepo.save(new Brand(null, "Apple", "Tập đoàn công nghệ Apple Inc. Hoa Kỳ"));
            Brand bSamsung = brandRepo.save(new Brand(null, "Samsung", "Thương hiệu điện tử hàng đầu Hàn Quốc"));
            Brand bDell = brandRepo.save(new Brand(null, "Dell", "Hãng máy tính và thiết bị văn phòng Dell Technologies"));
            Brand bSony = brandRepo.save(new Brand(null, "Sony", "Thương hiệu điện tử và âm thanh nổi tiếng Nhật Bản"));
            Brand bLogitech = brandRepo.save(new Brand(null, "Logitech", "Thương hiệu phụ kiện máy tính Thụy Sĩ"));
            Brand bXiaomi = brandRepo.save(new Brand(null, "Xiaomi", "Hệ sinh thái thiết bị thông minh giá tốt"));

            Product p1 = productRepo.save(new Product(null, "iPhone 16 Pro Max 256GB", "Chip A18 Pro mạnh mẽ, khung Titan tự nhiên, camera 48MP", new BigDecimal("34990000"), 45, "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80", true, 320L, cPhone, bApple));
            Product p2 = productRepo.save(new Product(null, "Samsung Galaxy S24 Ultra 512GB", "Tích hợp Galaxy AI, bút S-Pen, camera zoom 100x", new BigDecimal("29990000"), 30, "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&q=80", true, 215L, cPhone, bSamsung));
            Product p3 = productRepo.save(new Product(null, "MacBook Pro 14 inch M3 Pro", "Màn hình Liquid Retina XDR, RAM 18GB, SSD 512GB", new BigDecimal("48990000"), 15, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80", true, 190L, cLaptop, bApple));
            Product p4 = productRepo.save(new Product(null, "Laptop Dell Inspiron 15 3530", "Intel Core i7 Gen 13, RAM 16GB, màn hình 15.6 inch FHD", new BigDecimal("15990000"), 25, "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&q=80", false, 142L, cLaptop, bDell));
            Product p5 = productRepo.save(new Product(null, "Tai nghe Sony WH-1000XM5", "Chống ồn chủ động hàng đầu, pin 30 giờ, âm thanh Hi-Res", new BigDecimal("7990000"), 40, "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80", true, 280L, cAudio, bSony));
            productRepo.save(new Product(null, "AirPods Pro 2 USB-C", "Chip H2 chống ồn chủ động, hộp sạc MagSafe USB-C", new BigDecimal("6190000"), 60, "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80", false, 175L, cAudio, bApple));
            productRepo.save(new Product(null, "Apple Watch Series 10 GPS 42mm", "Màn hình OLED rộng hơn, đo nhịp tim và ECG chính xác", new BigDecimal("10990000"), 35, "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80", false, 110L, cWatch, bApple));
            productRepo.save(new Product(null, "iPad Air M2 11 inch WiFi 128GB", "Chip Apple M2 siêu mượt, hỗ trợ Apple Pencil Pro", new BigDecimal("16490000"), 20, "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80", true, 158L, cTablet, bApple));
            Product p9 = productRepo.save(new Product(null, "Chuột Logitech G102 Lightsync", "Cảm biến 8000 DPI, LED RGB 16.8 triệu màu, siêu nhẹ", new BigDecimal("590000"), 120, "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80", false, 410L, cAcc, bLogitech));
            productRepo.save(new Product(null, "Xiaomi Watch S3 HyperOS", "Thiết kế viền bezel tháo lắp linh hoạt, pin 15 ngày", new BigDecimal("3290000"), 50, "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&q=80", false, 95L, cWatch, bXiaomi));

            imageRepo.saveAll(List.of(
                    new ProductImage(null, p1.getImageUrl(), true, p1),
                    new ProductImage(null, p2.getImageUrl(), true, p2),
                    new ProductImage(null, p3.getImageUrl(), true, p3),
                    new ProductImage(null, p4.getImageUrl(), true, p4),
                    new ProductImage(null, p5.getImageUrl(), true, p5),
                    new ProductImage(null, p9.getImageUrl(), true, p9)
            ));

            reviewRepo.saveAll(List.of(
                    new Review(null, "Nguyễn Minh Khang", 5, "iPhone 16 Pro Max cầm cực kỳ đầm tay, camera quay 4K nét căng.", LocalDateTime.now(), p1),
                    new Review(null, "Lê Thị Ngọc Hân", 5, "Giao hàng siêu nhanh, máy nguyên seal chính hãng VN/A.", LocalDateTime.now(), p1),
                    new Review(null, "Trần Văn Hùng", 4, "Galaxy S24 Ultra AI dịch thuật rất tiện, pin dùng cả ngày thoải mái.", LocalDateTime.now(), p2),
                    new Review(null, "Phạm Quốc Bảo", 5, "MacBook Pro M3 Pro render video cực nhanh, màn hình đẹp xuất sắc.", LocalDateTime.now(), p3),
                    new Review(null, "Võ Hoàng Nam", 5, "Tai nghe Sony XM5 chống ồn quá đỉnh, đi máy bay cực kỳ êm.", LocalDateTime.now(), p5),
                    new Review(null, "Đỗ Thảo Vy", 4, "Chuột Logitech G102 giá rẻ mà bấm rất nảy, LED đẹp.", LocalDateTime.now(), p9)
            ));
        };
    }
}
