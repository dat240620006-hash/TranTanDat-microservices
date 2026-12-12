package com.example.orderservice.config;

import org.springframework.amqp.core.Binding;
import org.springframework.amqp.core.BindingBuilder;
import org.springframework.amqp.core.DirectExchange;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    // Câu C: Default Exchange demo gửi/nhận Email
    public static final String QUEUE_NAME = "email.queue";

    // Câu D: Direct Exchange giao tiếp bất đồng bộ Order Service -> Product Service
    public static final String ORDER_EXCHANGE = "order.exchange";
    public static final String PRODUCT_STOCK_QUEUE = "product.stock.queue";
    public static final String PRODUCT_STOCK_RESTORE_QUEUE = "product.stock.restore.queue";
    public static final String ORDER_CREATED_ROUTING_KEY = "order.created";
    public static final String ORDER_CANCELLED_ROUTING_KEY = "order.cancelled";

    @Bean
    public Queue emailQueue() {
        return new Queue(QUEUE_NAME, true);
    }

    @Bean
    public DirectExchange orderExchange() {
        return new DirectExchange(ORDER_EXCHANGE, true, false);
    }

    @Bean
    public Queue productStockQueue() {
        return new Queue(PRODUCT_STOCK_QUEUE, true);
    }

    @Bean
    public Queue productStockRestoreQueue() {
        return new Queue(PRODUCT_STOCK_RESTORE_QUEUE, true);
    }

    @Bean
    public Binding stockDecreaseBinding(Queue productStockQueue, DirectExchange orderExchange) {
        return BindingBuilder.bind(productStockQueue)
                .to(orderExchange)
                .with(ORDER_CREATED_ROUTING_KEY);
    }

    @Bean
    public Binding stockRestoreBinding(Queue productStockRestoreQueue, DirectExchange orderExchange) {
        return BindingBuilder.bind(productStockRestoreQueue)
                .to(orderExchange)
                .with(ORDER_CANCELLED_ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }
}
