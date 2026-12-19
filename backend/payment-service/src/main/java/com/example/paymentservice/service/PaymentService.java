package com.example.paymentservice.service;

import com.example.paymentservice.dto.PaymentRequest;
import com.example.paymentservice.dto.PaymentResponse;
import com.example.paymentservice.entity.Payment;
import com.example.paymentservice.exception.BadRequestException;
import com.example.paymentservice.exception.ResourceNotFoundException;
import com.example.paymentservice.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    private final PaymentRepository repository;

    public PaymentService(PaymentRepository repository) {
        this.repository = repository;
    }

    private PaymentResponse toResponse(Payment p) {
        return new PaymentResponse(
                p.getId(),
                p.getPaymentCode(),
                p.getOrderId(),
                p.getOrderCode(),
                p.getAmount(),
                p.getMethod(),
                p.getStatus(),
                p.getNote(),
                p.getCreatedAt(),
                p.getUpdatedAt()
        );
    }

    public List<PaymentResponse> getAll() {
        return repository.findAll().stream().map(this::toResponse).toList();
    }

    public PaymentResponse getById(Long id) {
        Payment p = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giao dịch thanh toán: " + id));
        return toResponse(p);
    }

    public PaymentResponse getByOrderId(Long orderId) {
        Payment p = repository.findByOrderId(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy thanh toán cho đơn hàng: " + orderId));
        return toResponse(p);
    }

    public PaymentResponse create(PaymentRequest request) {
        if (repository.findByOrderId(request.orderId()).isPresent()) {
            throw new BadRequestException("Đơn hàng #" + request.orderId() + " đã có giao dịch thanh toán");
        }
        Payment p = new Payment();
        p.setPaymentCode("PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        p.setOrderId(request.orderId());
        p.setOrderCode(request.orderCode());
        p.setAmount(request.amount());
        p.setMethod(request.method() != null && !request.method().isBlank() ? request.method() : "COD");
        p.setStatus("PENDING");
        p.setNote(request.note());
        p.setCreatedAt(LocalDateTime.now());
        p.setUpdatedAt(LocalDateTime.now());
        return toResponse(repository.save(p));
    }

    public PaymentResponse updateStatus(Long id, String newStatus, String note) {
        Payment existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giao dịch thanh toán: " + id));
        if ("REFUNDED".equalsIgnoreCase(existing.getStatus())) {
            throw new BadRequestException("Giao dịch đã hoàn tiền, không thể thay đổi trạng thái");
        }
        existing.setStatus(newStatus.toUpperCase());
        if (note != null && !note.isBlank()) {
            existing.setNote(note);
        }
        existing.setUpdatedAt(LocalDateTime.now());
        return toResponse(repository.save(existing));
    }
}
