package com.example.orderservice.service;

import com.example.orderservice.entity.Order;
import com.example.orderservice.entity.OrderItem;
import com.example.orderservice.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    private final OrderRepository repository;
    private final VoucherService voucherService;
    private final OrderStatusHistoryService historyService;

    public OrderService(OrderRepository repository, VoucherService voucherService, OrderStatusHistoryService historyService) {
        this.repository = repository;
        this.voucherService = voucherService;
        this.historyService = historyService;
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
        BigDecimal total = BigDecimal.ZERO;
        if (order.getItems() != null && !order.getItems().isEmpty()) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
                if (item.getTotalPrice() == null && item.getUnitPrice() != null && item.getQuantity() != null) {
                    item.setTotalPrice(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())));
                }
                if (item.getTotalPrice() != null) {
                    total = total.add(item.getTotalPrice());
                }
            }
        }
        order.setTotalAmount(total);

        // Apply voucher if exists
        BigDecimal discount = BigDecimal.ZERO;
        if (order.getVoucherCode() != null && !order.getVoucherCode().trim().isEmpty()) {
            Map<String, Object> voucherResult = voucherService.applyVoucher(order.getVoucherCode(), total);
            if (Boolean.TRUE.equals(voucherResult.get("valid"))) {
                discount = (BigDecimal) voucherResult.get("discountAmount");
                voucherService.incrementUsedCount(order.getVoucherCode());
            } else {
                order.setVoucherCode(null);
            }
        }
        order.setDiscountAmount(discount);
        order.setFinalAmount(total.subtract(discount));

        Order savedOrder = repository.save(order);

        // Record creation history
        historyService.record(savedOrder.getId(), null, savedOrder.getStatus(), "Khách hàng tạo đơn hàng mới");

        return savedOrder;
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
            if (details.getFinalAmount() != null) {
                existing.setFinalAmount(details.getFinalAmount());
            }
            if (details.getStatus() != null && !details.getStatus().equals(existing.getStatus())) {
                historyService.record(existing.getId(), existing.getStatus(), details.getStatus(), "Cập nhật thông tin và trạng thái đơn hàng");
                existing.setStatus(details.getStatus());
            }
            return repository.save(existing);
        });
    }

    public Optional<Order> updateStatus(Long id, String newStatus, String note) {
        return repository.findById(id).map(existing -> {
            String prev = existing.getStatus();
            existing.setStatus(newStatus);
            Order saved = repository.save(existing);
            historyService.record(id, prev, newStatus, note != null ? note : "Chuyển trạng thái đơn sang " + newStatus);
            return saved;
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
