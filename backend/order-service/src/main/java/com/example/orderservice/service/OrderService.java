package com.example.orderservice.service;

import com.example.orderservice.client.CustomerClient;
import com.example.orderservice.client.ProductClient;
import com.example.orderservice.dto.*;
import com.example.orderservice.entity.Order;
import com.example.orderservice.entity.OrderItem;
import com.example.orderservice.exception.BadRequestException;
import com.example.orderservice.exception.ResourceNotFoundException;
import com.example.orderservice.messaging.OrderEventProducer;
import com.example.orderservice.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class OrderService {

    private final OrderRepository repository;
    private final ProductClient productClient;
    private final CustomerClient customerClient;
    private final VoucherService voucherService;
    private final OrderStatusHistoryService historyService;
    private final OrderEventProducer orderEventProducer;

    public OrderService(
            OrderRepository repository,
            ProductClient productClient,
            CustomerClient customerClient,
            VoucherService voucherService,
            OrderStatusHistoryService historyService,
            OrderEventProducer orderEventProducer) {
        this.repository = repository;
        this.productClient = productClient;
        this.customerClient = customerClient;
        this.voucherService = voucherService;
        this.historyService = historyService;
        this.orderEventProducer = orderEventProducer;
    }

    public ProductResponse getProduct(Long productId) {
        return productClient.getById(productId);
    }

    public CustomerResponse getCustomer(Long customerId) {
        return customerClient.getById(customerId);
    }

    private OrderItemResponse toItemResponse(OrderItem item) {
        return new OrderItemResponse(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getUnitPrice(),
                item.getQuantity(),
                item.getTotalPrice()
        );
    }

    private OrderResponse toResponse(Order order) {
        List<OrderItemResponse> itemResponses = order.getItems() == null
                ? List.of()
                : order.getItems().stream().map(this::toItemResponse).toList();
        return new OrderResponse(
                order.getId(),
                order.getOrderCode(),
                order.getCustomerName(),
                order.getCustomerPhone(),
                order.getCustomerEmail(),
                order.getShippingAddress(),
                order.getTotalAmount(),
                order.getVoucherCode(),
                order.getDiscountAmount(),
                order.getFinalAmount(),
                order.getStatus(),
                order.getOrderDate(),
                itemResponses
        );
    }

    public List<OrderResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public OrderResponse getById(Long id) {
        Order order = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng: " + id));
        return toResponse(order);
    }

    public OrderResponse getByOrderCode(String orderCode) {
        Order order = repository.findByOrderCode(orderCode)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng có mã: " + orderCode));
        return toResponse(order);
    }

    public List<OrderResponse> getByCustomerPhone(String phone) {
        return repository.findByCustomerPhone(phone).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<OrderResponse> getByStatus(String status) {
        return repository.findByStatus(status).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request) {
        Order order = new Order();
        order.setOrderCode("ORD-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("PENDING");

        String customerName = (request.customerName() != null && !request.customerName().isBlank())
                ? request.customerName().trim() : "Khách vãng lai";
        String customerPhone = (request.customerPhone() != null && !request.customerPhone().isBlank())
                ? request.customerPhone().trim() : "0000000000";
        String shippingAddress = (request.shippingAddress() != null && !request.shippingAddress().isBlank())
                ? request.shippingAddress().trim() : "Tại cửa hàng";

        order.setCustomerName(customerName);
        order.setCustomerPhone(customerPhone);
        order.setCustomerEmail(request.customerEmail());
        order.setShippingAddress(shippingAddress);

        BigDecimal totalAmount = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.items()) {
            // Gọi Product Service qua RestClient để lấy thông tin và giá sản phẩm thực tế
            ProductResponse product = productClient.getById(itemReq.productId());
            if (product == null || product.price() == null) {
                throw new BadRequestException("Thông tin sản phẩm không hợp lệ: " + itemReq.productId());
            }
            if (product.quantity() != null && product.quantity() < itemReq.quantity()) {
                throw new BadRequestException("Sản phẩm '" + product.name() + "' chỉ còn " + product.quantity() + " trong kho");
            }

            BigDecimal amount = product.price().multiply(BigDecimal.valueOf(itemReq.quantity()));
            totalAmount = totalAmount.add(amount);

            OrderItem orderItem = new OrderItem();
            orderItem.setProductId(product.id());
            orderItem.setProductName(product.name());
            orderItem.setUnitPrice(product.price());
            orderItem.setQuantity(itemReq.quantity());
            orderItem.setTotalPrice(amount);
            order.addItem(orderItem);
        }

        order.setTotalAmount(totalAmount);

        BigDecimal discount = BigDecimal.ZERO;
        if (request.voucherCode() != null && !request.voucherCode().isBlank()) {
            String code = request.voucherCode().trim().toUpperCase();
            Map<String, Object> voucherResult = voucherService.applyVoucher(code, totalAmount);
            if (!Boolean.TRUE.equals(voucherResult.get("valid"))) {
                throw new BadRequestException(String.valueOf(voucherResult.get("message")));
            }
            discount = (BigDecimal) voucherResult.get("discountAmount");
            order.setVoucherCode(code);
            voucherService.incrementUsedCount(code);
        }

        order.setDiscountAmount(discount);
        order.setFinalAmount(totalAmount.subtract(discount));

        Order savedOrder = repository.save(order);
        historyService.record(savedOrder.getId(), null, savedOrder.getStatus(), "Khách hàng tạo đơn hàng mới");

        // Lab 04 & Lab 05: Gửi Message bất đồng bộ qua RabbitMQ sang Product Service (trừ tồn kho) & Payment Service (tạo thanh toán)
        List<OrderItemEvent> itemEvents = savedOrder.getItems().stream()
                .map(i -> new OrderItemEvent(i.getProductId(), i.getQuantity()))
                .toList();
        orderEventProducer.sendOrderCreatedEvent(new OrderStockEvent(
                savedOrder.getId(),
                savedOrder.getOrderCode(),
                "DECREASE",
                savedOrder.getFinalAmount(),
                itemEvents
        ));

        return toResponse(savedOrder);
    }

    public OrderResponse update(Long id, OrderUpdateRequest details) {
        Order existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng: " + id));
        existing.setCustomerName(details.customerName().trim());
        existing.setCustomerPhone(details.customerPhone().trim());
        existing.setCustomerEmail(details.customerEmail());
        existing.setShippingAddress(details.shippingAddress().trim());

        if (details.status() != null && !details.status().isBlank() && !details.status().equals(existing.getStatus())) {
            historyService.record(existing.getId(), existing.getStatus(), details.status(), "Cập nhật thông tin và trạng thái đơn hàng");
            existing.setStatus(details.status());
        }
        return toResponse(repository.save(existing));
    }

    public OrderResponse updateStatus(Long id, String newStatus, String note) {
        Order existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng: " + id));
        String prev = existing.getStatus();

        // Ràng buộc nghiệp vụ (Lab 05 - Câu E.2.c): không cho hủy đơn hàng đã giao thành công
        if ("DELIVERED".equalsIgnoreCase(prev) && "CANCELLED".equalsIgnoreCase(newStatus)) {
            throw new BadRequestException("Không thể hủy đơn hàng đã giao thành công (DELIVERED)");
        }

        existing.setStatus(newStatus);
        Order saved = repository.save(existing);
        historyService.record(id, prev, newStatus, note != null ? note : "Chuyển trạng thái đơn sang " + newStatus);

        // Lab 04 & Lab 05: Nếu hủy đơn hàng -> gửi Message sang Product Service (hoàn tồn kho) & Payment Service (hủy/hoàn tiền)
        if ("CANCELLED".equalsIgnoreCase(newStatus) && !"CANCELLED".equalsIgnoreCase(prev)) {
            List<OrderItemEvent> itemEvents = saved.getItems().stream()
                    .map(i -> new OrderItemEvent(i.getProductId(), i.getQuantity()))
                    .toList();
            orderEventProducer.sendOrderCancelledEvent(new OrderStockEvent(
                    saved.getId(),
                    saved.getOrderCode(),
                    "RESTORE",
                    saved.getFinalAmount(),
                    itemEvents
            ));
        }
        return toResponse(saved);
    }

    public void delete(Long id) {
        Order existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy đơn hàng: " + id));
        // Ràng buộc nghiệp vụ (Lab 05 - Câu F.1): không cho phép xóa đơn hàng đã hoàn tất
        if ("DELIVERED".equalsIgnoreCase(existing.getStatus())) {
            throw new BadRequestException("Không được phép xóa đơn hàng đã hoàn tất (DELIVERED)");
        }
        repository.deleteById(id);
    }
}
