package com.example.productservice.messaging;

import com.example.productservice.config.RabbitMQConfig;
import com.example.productservice.dto.OrderItemEvent;
import com.example.productservice.dto.OrderStockEvent;
import com.example.productservice.entity.ProcessedEvent;
import com.example.productservice.entity.Product;
import com.example.productservice.repository.ProcessedEventRepository;
import com.example.productservice.repository.ProductRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Component
public class ProductStockConsumer {

    private static final Logger log = LoggerFactory.getLogger(ProductStockConsumer.class);

    private final ProductRepository productRepository;
    private final ProcessedEventRepository processedEventRepository;

    public ProductStockConsumer(
            ProductRepository productRepository,
            ProcessedEventRepository processedEventRepository) {
        this.productRepository = productRepository;
        this.processedEventRepository = processedEventRepository;
    }

    @RabbitListener(queues = RabbitMQConfig.PRODUCT_STOCK_QUEUE)
    @Transactional
    public void handleOrderCreated(OrderStockEvent event) {
        log.info("Nhận yêu cầu trừ tồn kho từ đơn hàng: {} (Thread: {})", event, Thread.currentThread().getName());

        if (!isValidEvent(event)) {
            log.warn("Dữ liệu Message đặt hàng không hợp lệ, bỏ qua: {}", event);
            return;
        }

        // Cơ chế Idempotency (Lab 05 - Câu C.2.f): tránh xử lý trùng lặp Message
        String eventKey = "ORDER_CREATED:" + event.orderId();
        if (processedEventRepository.existsByEventKey(eventKey)) {
            log.warn("Message {} đã được xử lý trước đó, bỏ qua để tránh trừ tồn kho trùng lặp", eventKey);
            return;
        }

        for (OrderItemEvent item : event.items()) {
            if (item.productId() == null || item.quantity() == null || item.quantity() <= 0) {
                log.warn("Chi tiết sản phẩm không hợp lệ: {}", item);
                continue;
            }

            Optional<Product> opt = productRepository.findById(item.productId());
            if (opt.isEmpty()) {
                log.warn("Không tìm thấy sản phẩm ID: {}", item.productId());
                continue;
            }

            Product product = opt.get();
            int currentQty = product.getQuantity() != null ? product.getQuantity() : 0;
            if (currentQty < item.quantity()) {
                log.warn("Không đủ tồn kho cho sản phẩm '{}' (còn {}, yêu cầu {})",
                        product.getName(), currentQty, item.quantity());
                continue;
            }

            product.setQuantity(currentQty - item.quantity());
            productRepository.save(product);
            log.info("Đã trừ {} sản phẩm '{}' (tồn kho mới: {})",
                    item.quantity(), product.getName(), product.getQuantity());
        }

        processedEventRepository.save(new ProcessedEvent(eventKey));
    }

    @RabbitListener(queues = RabbitMQConfig.PRODUCT_STOCK_RESTORE_QUEUE)
    @Transactional
    public void handleOrderCancelled(OrderStockEvent event) {
        log.info("Nhận yêu cầu hoàn tồn kho do hủy đơn: {} (Thread: {})", event, Thread.currentThread().getName());

        if (!isValidEvent(event)) {
            log.warn("Dữ liệu Message hủy đơn không hợp lệ, bỏ qua: {}", event);
            return;
        }

        String eventKey = "ORDER_CANCELLED:" + event.orderId();
        if (processedEventRepository.existsByEventKey(eventKey)) {
            log.warn("Message {} đã được xử lý trước đó, bỏ qua để tránh hoàn kho trùng lặp", eventKey);
            return;
        }

        for (OrderItemEvent item : event.items()) {
            if (item.productId() == null || item.quantity() == null || item.quantity() <= 0) {
                log.warn("Chi tiết sản phẩm hoàn kho không hợp lệ: {}", item);
                continue;
            }

            Optional<Product> opt = productRepository.findById(item.productId());
            if (opt.isEmpty()) {
                log.warn("Không tìm thấy sản phẩm ID: {}", item.productId());
                continue;
            }

            Product product = opt.get();
            int currentQty = product.getQuantity() != null ? product.getQuantity() : 0;
            product.setQuantity(currentQty + item.quantity());
            productRepository.save(product);
            log.info("Đã hoàn {} sản phẩm '{}' (tồn kho mới: {})",
                    item.quantity(), product.getName(), product.getQuantity());
        }

        processedEventRepository.save(new ProcessedEvent(eventKey));
    }

    private boolean isValidEvent(OrderStockEvent event) {
        return event != null
                && event.orderId() != null
                && event.items() != null
                && !event.items().isEmpty();
    }
}
