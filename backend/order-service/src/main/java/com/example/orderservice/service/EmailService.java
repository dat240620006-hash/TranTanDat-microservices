package com.example.orderservice.service;

import com.example.orderservice.dto.EmailMessage;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    // @Async // comment không được xóa (đã chuyển sang xử lý bất đồng bộ qua RabbitMQ Listener)
    public void sendEmail() throws InterruptedException {
        System.out.println("Bắt đầu gửi Email");
        System.out.println("Email Thread: " + Thread.currentThread().getName());
        Thread.sleep(5000);
        System.out.println("Gửi Email thành công");
    }

    public void sendEmail(EmailMessage message) throws InterruptedException {
        System.out.println("Bắt đầu gửi Email tới: " + message.to());
        System.out.println("Tiêu đề: " + message.subject() + " | Nội dung: " + message.content());
        System.out.println("Email Thread: " + Thread.currentThread().getName());
        Thread.sleep(5000);
        System.out.println("Gửi Email thành công tới: " + message.to());
    }
}
