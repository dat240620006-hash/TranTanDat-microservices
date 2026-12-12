package com.example.productservice.messaging;

import com.example.productservice.config.RabbitMQConfig;
import com.example.productservice.dto.OrderItemEvent;
import com.example.productservice.dto.OrderStockEvent;
import com.example.productservice.entity.Product;
import com.example.productservice.repository.ProductRepository;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Component
public class ProductStockConsumer {

    private final ProductRepository productRepository;

    public ProductStockConsumer(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @RabbitListener(queues = RabbitMQConfig.PRODUCT_STOCK_QUEUE)
    @Transactional
    public void handleOrderCreated(OrderStockEvent event) {
        System.out.println("ProductStockConsumer - Nhận yêu cầu trừ tồn kho từ đơn hàng: " + event);
        System.out.println("Consumer Thread: " + Thread.currentThread().getName());

        if (!isValidEvent(event)) {
            System.err.println("ProductStockConsumer - Dữ liệu Message không hợp lệ, bỏ qua: " + event);
            return;
        }

        for (OrderItemEvent item : event.items()) {
            if (item.productId() == null || item.quantity() == null || item.quantity() <= 0) {
                System.err.println("ProductStockConsumer - Chi tiết sản phẩm không hợp lệ: " + item);
                continue;
            }

            Optional<Product> opt = productRepository.findById(item.productId());
            if (opt.isEmpty()) {
                System.err.println("ProductStockConsumer - Không tìm thấy sản phẩm ID: " + item.productId());
                continue;
            }

            Product product = opt.get();
            int currentQty = product.getQuantity() != null ? product.getQuantity() : 0;
            if (currentQty < item.quantity()) {
                System.err.println("ProductStockConsumer - Không đủ tồn kho cho sản phẩm '" + product.getName()
                        + "' (hiện còn " + currentQty + ", yêu cầu " + item.quantity() + ")");
                continue;
            }

            product.setQuantity(currentQty - item.quantity());
            productRepository.save(product);
            System.out.println("ProductStockConsumer - Đã trừ " + item.quantity()
                    + " sản phẩm '" + product.getName() + "' (tồn kho mới: " + product.getQuantity() + ")");
        }
    }

    @RabbitListener(queues = RabbitMQConfig.PRODUCT_STOCK_RESTORE_QUEUE)
    @Transactional
    public void handleOrderCancelled(OrderStockEvent event) {
        System.out.println("ProductStockConsumer - Nhận yêu cầu hoàn tồn kho do hủy đơn: " + event);
        System.out.println("Consumer Thread: " + Thread.currentThread().getName());

        if (!isValidEvent(event)) {
            System.err.println("ProductStockConsumer - Dữ liệu Message hủy đơn không hợp lệ, bỏ qua: " + event);
            return;
        }

        for (OrderItemEvent item : event.items()) {
            if (item.productId() == null || item.quantity() == null || item.quantity() <= 0) {
                System.err.println("ProductStockConsumer - Chi tiết sản phẩm hoàn kho không hợp lệ: " + item);
                continue;
            }

            Optional<Product> opt = productRepository.findById(item.productId());
            if (opt.isEmpty()) {
                System.err.println("ProductStockConsumer - Không tìm thấy sản phẩm ID: " + item.productId());
                continue;
            }

            Product product = opt.get();
            int currentQty = product.getQuantity() != null ? product.getQuantity() : 0;
            product.setQuantity(currentQty + item.quantity());
            productRepository.save(product);
            System.out.println("ProductStockConsumer - Đã hoàn " + item.quantity()
                    + " sản phẩm '" + product.getName() + "' (tồn kho mới: " + product.getQuantity() + ")");
        }
    }

    private boolean isValidEvent(OrderStockEvent event) {
        return event != null
                && event.orderId() != null
                && event.items() != null
                && !event.items().isEmpty();
    }
}
