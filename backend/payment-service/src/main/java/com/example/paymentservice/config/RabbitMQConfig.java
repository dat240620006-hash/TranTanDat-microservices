package com.example.paymentservice.config;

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

    public static final String ORDER_EXCHANGE = "order.exchange";
    public static final String PAYMENT_ORDER_CREATED_QUEUE = "payment.order.created.queue";
    public static final String PAYMENT_ORDER_CANCELLED_QUEUE = "payment.order.cancelled.queue";
    public static final String ORDER_CREATED_ROUTING_KEY = "order.created";
    public static final String ORDER_CANCELLED_ROUTING_KEY = "order.cancelled";

    @Bean
    public DirectExchange orderExchange() {
        return new DirectExchange(ORDER_EXCHANGE, true, false);
    }

    @Bean
    public Queue paymentOrderCreatedQueue() {
        return new Queue(PAYMENT_ORDER_CREATED_QUEUE, true);
    }

    @Bean
    public Queue paymentOrderCancelledQueue() {
        return new Queue(PAYMENT_ORDER_CANCELLED_QUEUE, true);
    }

    @Bean
    public Binding paymentCreatedBinding(Queue paymentOrderCreatedQueue, DirectExchange orderExchange) {
        return BindingBuilder.bind(paymentOrderCreatedQueue)
                .to(orderExchange)
                .with(ORDER_CREATED_ROUTING_KEY);
    }

    @Bean
    public Binding paymentCancelledBinding(Queue paymentOrderCancelledQueue, DirectExchange orderExchange) {
        return BindingBuilder.bind(paymentOrderCancelledQueue)
                .to(orderExchange)
                .with(ORDER_CANCELLED_ROUTING_KEY);
    }

    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }
}
