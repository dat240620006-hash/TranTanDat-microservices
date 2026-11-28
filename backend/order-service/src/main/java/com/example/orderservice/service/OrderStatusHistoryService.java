package com.example.orderservice.service;

import com.example.orderservice.entity.OrderStatusHistory;
import com.example.orderservice.repository.OrderStatusHistoryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderStatusHistoryService {

    private final OrderStatusHistoryRepository repository;

    public OrderStatusHistoryService(OrderStatusHistoryRepository repository) {
        this.repository = repository;
    }

    public List<OrderStatusHistory> getByOrderId(Long orderId) {
        return repository.findByOrderIdOrderByUpdatedAtDesc(orderId);
    }

    public OrderStatusHistory record(Long orderId, String previousStatus, String newStatus, String note) {
        OrderStatusHistory history = new OrderStatusHistory();
        history.setOrderId(orderId);
        history.setPreviousStatus(previousStatus);
        history.setNewStatus(newStatus);
        history.setNote(note);
        history.setUpdatedAt(LocalDateTime.now());
        return repository.save(history);
    }
}
