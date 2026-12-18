package com.example.orderservice.messaging;

import com.example.orderservice.config.RabbitMQConfig;
import com.example.orderservice.dto.OrderStockEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class OrderEventProducer {

    private static final Logger log = LoggerFactory.getLogger(OrderEventProducer.class);

    private final RabbitTemplate rabbitTemplate;

    public OrderEventProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendOrderCreatedEvent(OrderStockEvent event) {
        try {
            rabbitTemplate.convertAndSend(
                    RabbitMQConfig.ORDER_EXCHANGE,
                    RabbitMQConfig.ORDER_CREATED_ROUTING_KEY,
                    event
            );
            log.info("Đã gửi sự kiện đặt hàng (trừ tồn kho) tới RabbitMQ: {}", event.orderCode());
        } catch (AmqpException ex) {
            log.error("Không thể gửi Message đặt hàng tới RabbitMQ: {}", ex.getMessage());
        }
    }

    public void sendOrderCancelledEvent(OrderStockEvent event) {
        try {
            rabbitTemplate.convertAndSend(
                    RabbitMQConfig.ORDER_EXCHANGE,
                    RabbitMQConfig.ORDER_CANCELLED_ROUTING_KEY,
                    event
            );
            log.info("Đã gửi sự kiện hủy đơn (hoàn tồn kho) tới RabbitMQ: {}", event.orderCode());
        } catch (AmqpException ex) {
            log.error("Không thể gửi Message hủy đơn tới RabbitMQ: {}", ex.getMessage());
        }
    }
}
