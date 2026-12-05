package com.example.orderservice.service;

import com.example.orderservice.dto.OrderItemResponse;
import com.example.orderservice.entity.OrderItem;
import com.example.orderservice.exception.ResourceNotFoundException;
import com.example.orderservice.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderItemService {

    private final OrderItemRepository repository;

    public OrderItemService(OrderItemRepository repository) {
        this.repository = repository;
    }

    private OrderItemResponse toResponse(OrderItem item) {
        return new OrderItemResponse(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getUnitPrice(),
                item.getQuantity(),
                item.getTotalPrice()
        );
    }

    public List<OrderItemResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public OrderItemResponse getById(Long id) {
        OrderItem item = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy chi tiết đơn hàng: " + id));
        return toResponse(item);
    }

    public List<OrderItemResponse> getByOrderId(Long orderId) {
        return repository.findByOrderId(orderId).stream()
                .map(this::toResponse)
                .toList();
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy chi tiết đơn hàng: " + id);
        }
        repository.deleteById(id);
    }
}
