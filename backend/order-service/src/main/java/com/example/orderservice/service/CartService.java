package com.example.orderservice.service;

import com.example.orderservice.dto.CartItemResponse;
import com.example.orderservice.dto.CartRequest;
import com.example.orderservice.dto.CartResponse;
import com.example.orderservice.entity.Cart;
import com.example.orderservice.exception.ResourceNotFoundException;
import com.example.orderservice.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CartService {

    private final CartRepository repository;

    public CartService(CartRepository repository) {
        this.repository = repository;
    }

    private CartResponse toResponse(Cart cart) {
        List<CartItemResponse> items = cart.getItems() == null
                ? List.of()
                : cart.getItems().stream()
                .map(i -> new CartItemResponse(i.getId(), i.getProductId(), i.getProductName(), i.getUnitPrice(), i.getQuantity()))
                .toList();
        return new CartResponse(cart.getId(), cart.getCustomerId(), cart.getCreatedAt(), cart.getUpdatedAt(), items);
    }

    public List<CartResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public CartResponse getById(Long id) {
        Cart cart = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giỏ hàng: " + id));
        return toResponse(cart);
    }

    public CartResponse getOrCreateCart(Long customerId) {
        Cart cart = repository.findByCustomerId(customerId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setCustomerId(customerId);
                    newCart.setCreatedAt(LocalDateTime.now());
                    newCart.setUpdatedAt(LocalDateTime.now());
                    return repository.save(newCart);
                });
        return toResponse(cart);
    }

    public CartResponse create(CartRequest request) {
        return getOrCreateCart(request.customerId());
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy giỏ hàng: " + id);
        }
        repository.deleteById(id);
    }
}
