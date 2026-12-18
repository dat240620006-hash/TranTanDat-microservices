package com.example.orderservice.scheduler;

import com.example.orderservice.dto.EmailMessage;
import com.example.orderservice.entity.Order;
import com.example.orderservice.messaging.EmailProducer;
import com.example.orderservice.repository.OrderRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.AmqpException;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class OrderSummaryScheduler {

    private static final Logger log = LoggerFactory.getLogger(OrderSummaryScheduler.class);

    private final OrderRepository orderRepository;
    private final EmailProducer emailProducer;

    public OrderSummaryScheduler(OrderRepository orderRepository, EmailProducer emailProducer) {
        this.orderRepository = orderRepository;
        this.emailProducer = emailProducer;
    }

    // Lab 05 (Câu C.4): Tổng hợp đơn hàng PENDING chưa xử lý mỗi 5 phút và gửi thông báo qua RabbitMQ
    @Scheduled(fixedRate = 300000, initialDelay = 45000)
    public void summarizePendingOrders() {
        List<Order> pendingOrders = orderRepository.findByStatus("PENDING");
        log.info("[SCHEDULER] Kiểm tra định kỳ đơn hàng chưa xử lý: hiện có {} đơn PENDING", pendingOrders.size());

        if (!pendingOrders.isEmpty()) {
            try {
                emailProducer.sendMessage(new EmailMessage(
                        "admin@shoponline.vn",
                        "Nhắc nhở xử lý đơn hàng chờ duyệt",
                        "Hiện có " + pendingOrders.size() + " đơn hàng đang ở trạng thái PENDING cần Admin xác nhận."
                ));
            } catch (AmqpException ex) {
                log.warn("[SCHEDULER] Không thể gửi thông báo tổng hợp tới RabbitMQ: {}", ex.getMessage());
            }
        }
    }
}
