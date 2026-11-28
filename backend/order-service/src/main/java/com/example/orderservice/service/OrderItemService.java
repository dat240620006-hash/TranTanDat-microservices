package com.example.orderservice.service;

import com.example.orderservice.entity.OrderItem;
import com.example.orderservice.repository.OrderItemRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {

    private final OrderItemRepository repository;

    public OrderItemService(OrderItemRepository repository) {
        this.repository = repository;
    }

    public List<OrderItem> getAll() {
        return repository.findAll();
    }

    public Optional<OrderItem> getById(Long id) {
        return repository.findById(id);
    }

    public List<OrderItem> getByOrderId(Long orderId) {
        return repository.findByOrderId(orderId);
    }

    public OrderItem create(OrderItem item) {
        if (item.getTotalPrice() == null && item.getUnitPrice() != null && item.getQuantity() != null) {
            item.setTotalPrice(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
        }
        return repository.save(item);
    }

    public Optional<OrderItem> update(Long id, OrderItem details) {
        return repository.findById(id).map(existing -> {
            existing.setProductName(details.getProductName());
            existing.setUnitPrice(details.getUnitPrice());
            existing.setQuantity(details.getQuantity());
            if (details.getUnitPrice() != null && details.getQuantity() != null) {
                existing.setTotalPrice(details.getUnitPrice().multiply(BigDecimal.valueOf(details.getQuantity())));
            }
            return repository.save(existing);
        });
    }

    public boolean delete(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
