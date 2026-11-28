package com.example.orderservice.service;

import com.example.orderservice.entity.Order;
import com.example.orderservice.entity.OrderItem;
import com.example.orderservice.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    private final OrderRepository repository;

    public OrderService(OrderRepository repository) {
        this.repository = repository;
    }

    public List<Order> getAll() {
        return repository.findAll();
    }

    public Optional<Order> getById(Long id) {
        return repository.findById(id);
    }

    public Optional<Order> getByOrderCode(String orderCode) {
        return repository.findByOrderCode(orderCode);
    }

    public List<Order> getByCustomerPhone(String phone) {
        return repository.findByCustomerPhone(phone);
    }

    public List<Order> getByStatus(String status) {
        return repository.findByStatus(status);
    }

    public Order create(Order order) {
        if (order.getOrderCode() == null || order.getOrderCode().trim().isEmpty()) {
            order.setOrderCode("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        if (order.getOrderDate() == null) {
            order.setOrderDate(LocalDateTime.now());
        }
        if (order.getStatus() == null) {
            order.setStatus("PENDING");
        }

        // Link items to order and calculate total
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            BigDecimal total = BigDecimal.ZERO;
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
                if (item.getTotalPrice() == null && item.getUnitPrice() != null && item.getQuantity() != null) {
                    item.setTotalPrice(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
                }
                if (item.getTotalPrice() != null) {
                    total = total.add(item.getTotalPrice());
                }
            }
            if (order.getTotalAmount() == null) {
                order.setTotalAmount(total);
            }
        }
        return repository.save(order);
    }

    public Optional<Order> update(Long id, Order details) {
        return repository.findById(id).map(existing -> {
            existing.setCustomerName(details.getCustomerName());
            existing.setCustomerPhone(details.getCustomerPhone());
            existing.setCustomerEmail(details.getCustomerEmail());
            existing.setShippingAddress(details.getShippingAddress());
            if (details.getTotalAmount() != null) {
                existing.setTotalAmount(details.getTotalAmount());
            }
            if (details.getStatus() != null) {
                existing.setStatus(details.getStatus());
            }
            return repository.save(existing);
        });
    }

    public Optional<Order> updateStatus(Long id, String newStatus) {
        return repository.findById(id).map(existing -> {
            existing.setStatus(newStatus);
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
