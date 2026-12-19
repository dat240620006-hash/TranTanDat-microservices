package com.example.paymentservice.messaging;

import com.example.paymentservice.config.RabbitMQConfig;
import com.example.paymentservice.dto.OrderPaymentEvent;
import com.example.paymentservice.entity.Payment;
import com.example.paymentservice.entity.ProcessedEvent;
import com.example.paymentservice.repository.PaymentRepository;
import com.example.paymentservice.repository.ProcessedEventRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@Component
public class PaymentEventConsumer {

    private static final Logger log = LoggerFactory.getLogger(PaymentEventConsumer.class);

    private final PaymentRepository paymentRepository;
    private final ProcessedEventRepository processedEventRepository;

    public PaymentEventConsumer(PaymentRepository paymentRepository, ProcessedEventRepository processedEventRepository) {
        this.paymentRepository = paymentRepository;
        this.processedEventRepository = processedEventRepository;
    }

    @RabbitListener(queues = RabbitMQConfig.PAYMENT_ORDER_CREATED_QUEUE)
    @Transactional
    public void handleOrderCreated(OrderPaymentEvent event) {
        log.info("Nhận sự kiện tạo thanh toán từ RabbitMQ: {}", event);
        if (event == null || event.orderId() == null) {
            log.warn("Message thanh toán không hợp lệ, bỏ qua: {}", event);
            return;
        }

        String eventKey = "PAYMENT_CREATED:" + event.orderId();
        if (processedEventRepository.existsByEventKey(eventKey)) {
            log.warn("Message {} đã được xử lý trước đó, bỏ qua", eventKey);
            return;
        }

        if (paymentRepository.findByOrderId(event.orderId()).isEmpty()) {
            Payment payment = new Payment();
            payment.setPaymentCode("PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
            payment.setOrderId(event.orderId());
            payment.setOrderCode(event.orderCode());
            payment.setAmount(event.finalAmount() != null ? event.finalAmount() : BigDecimal.ZERO);
            payment.setMethod("COD");
            payment.setStatus("PENDING");
            payment.setNote("Tự động khởi tạo khi khách đặt đơn " + event.orderCode());
            payment.setCreatedAt(LocalDateTime.now());
            payment.setUpdatedAt(LocalDateTime.now());
            paymentRepository.save(payment);
            log.info("Đã tạo giao dịch thanh toán {} cho đơn {}", payment.getPaymentCode(), event.orderCode());
        }

        processedEventRepository.save(new ProcessedEvent(eventKey));
    }

    @RabbitListener(queues = RabbitMQConfig.PAYMENT_ORDER_CANCELLED_QUEUE)
    @Transactional
    public void handleOrderCancelled(OrderPaymentEvent event) {
        log.info("Nhận sự kiện hủy/hoàn tiền từ RabbitMQ: {}", event);
        if (event == null || event.orderId() == null) {
            log.warn("Message hủy thanh toán không hợp lệ, bỏ qua: {}", event);
            return;
        }

        String eventKey = "PAYMENT_CANCELLED:" + event.orderId();
        if (processedEventRepository.existsByEventKey(eventKey)) {
            log.warn("Message {} đã được xử lý trước đó, bỏ qua", eventKey);
            return;
        }

        Optional<Payment> opt = paymentRepository.findByOrderId(event.orderId());
        if (opt.isPresent()) {
            Payment payment = opt.get();
            if ("PAID".equalsIgnoreCase(payment.getStatus())) {
                payment.setStatus("REFUNDED");
                payment.setNote("Tự động hoàn tiền do đơn hàng " + event.orderCode() + " bị hủy");
            } else {
                payment.setStatus("CANCELLED");
                payment.setNote("Đã hủy yêu cầu thanh toán do đơn hàng " + event.orderCode() + " bị hủy");
            }
            payment.setUpdatedAt(LocalDateTime.now());
            paymentRepository.save(payment);
            log.info("Đã cập nhật thanh toán {} sang trạng thái {}", payment.getPaymentCode(), payment.getStatus());
        }

        processedEventRepository.save(new ProcessedEvent(eventKey));
    }
}
