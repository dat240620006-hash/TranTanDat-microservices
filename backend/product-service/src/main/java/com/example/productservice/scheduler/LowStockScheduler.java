package com.example.productservice.scheduler;

import com.example.productservice.entity.Product;
import com.example.productservice.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class LowStockScheduler {

    private static final Logger log = LoggerFactory.getLogger(LowStockScheduler.class);
    private static final int LOW_STOCK_THRESHOLD = 10;

    private final ProductRepository productRepository;

    public LowStockScheduler(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Lab 05 (Câu C.4): Kiểm tra định kỳ mỗi 5 phút để cảnh báo sản phẩm sắp hết hàng
    @Scheduled(fixedRate = 300000, initialDelay = 30000)
    public void checkLowStockProducts() {
        List<Product> lowStock = productRepository.findAll().stream()
                .filter(p -> p.getQuantity() != null && p.getQuantity() <= LOW_STOCK_THRESHOLD)
                .toList();

        if (!lowStock.isEmpty()) {
            log.warn("[SCHEDULER] Cảnh báo {} sản phẩm sắp hết hàng (tồn kho <= {}):",
                    lowStock.size(), LOW_STOCK_THRESHOLD);
            for (Product p : lowStock) {
                log.warn("  - SP #{} '{}' chỉ còn {} sản phẩm", p.getId(), p.getName(), p.getQuantity());
            }
        } else {
            log.info("[SCHEDULER] Kiểm tra định kỳ tồn kho: tất cả sản phẩm đều đủ hàng (> {}).", LOW_STOCK_THRESHOLD);
        }
    }
}
