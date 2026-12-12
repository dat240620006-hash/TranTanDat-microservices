package com.example.orderservice.messaging;

import com.example.orderservice.config.RabbitMQConfig;
import com.example.orderservice.dto.OrderStockEvent;
import org.springframework.amqp.AmqpException;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

@Component
public class OrderEventProducer {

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
            System.out.println("OrderEventProducer - Đã gửi sự kiện đặt hàng (trừ tồn kho) tới RabbitMQ: " + event.orderCode());
        } catch (AmqpException ex) {
            System.err.println("OrderEventProducer - Không thể gửi Message tới RabbitMQ (hãy kiểm tra RabbitMQ Server): " + ex.getMessage());
        }
    }

    public void sendOrderCancelledEvent(OrderStockEvent event) {
        try {
            rabbitTemplate.convertAndSend(
                    RabbitMQConfig.ORDER_EXCHANGE,
                    RabbitMQConfig.ORDER_CANCELLED_ROUTING_KEY,
                    event
            );
            System.out.println("OrderEventProducer - Đã gửi sự kiện hủy đơn (hoàn tồn kho) tới RabbitMQ: " + event.orderCode());
        } catch (AmqpException ex) {
            System.err.println("OrderEventProducer - Không thể gửi Message tới RabbitMQ (hãy kiểm tra RabbitMQ Server): " + ex.getMessage());
        }
    }
}
