package com.example.orderservice.controller;

import com.example.orderservice.dto.EmailMessage;
import com.example.orderservice.messaging.EmailProducer;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/demo")
public class AsyncDemoController {

    private final EmailProducer emailProducer;

    public AsyncDemoController(EmailProducer emailProducer) {
        this.emailProducer = emailProducer;
    }

    @PostMapping("/order")
    public String createOrder() throws InterruptedException {
        System.out.println("Bắt đầu đặt hàng");
        System.out.println("Request Thread: " + Thread.currentThread().getName());
        Thread.sleep(1000); // Mô phỏng xử lý đơn hàng
        System.out.println("Lưu đơn hàng thành công");
        // emailService.sendEmail(); // comment không được xóa
        emailProducer.sendMessage(new EmailMessage(
                "khachhang@example.com",
                "Xác nhận đơn hàng",
                "Gửi Email xác nhận đơn hàng"
        ));
        System.out.println("Trả Response cho Client");
        return "Đặt hàng thành công";
    }

    @PostMapping("/order-json")
    public String createOrderWithJson(@Valid @RequestBody EmailMessage emailMessage) throws InterruptedException {
        System.out.println("Bắt đầu đặt hàng (JSON Message)");
        System.out.println("Request Thread: " + Thread.currentThread().getName());
        Thread.sleep(1000);
        emailProducer.sendMessage(emailMessage);
        System.out.println("Trả Response cho Client");
        return "Đặt hàng thành công - Đã đẩy thông báo Email vào RabbitMQ";
    }
}
