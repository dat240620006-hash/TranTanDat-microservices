package com.example.orderservice.service;

import com.example.orderservice.entity.Cart;
import com.example.orderservice.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    private final CartRepository repository;

    public CartService(CartRepository repository) {
        this.repository = repository;
    }

    public List<Cart> getAll() {
        return repository.findAll();
    }

    public Optional<Cart> getById(Long id) {
        return repository.findById(id);
    }

    public Optional<Cart> getByCustomerId(Long customerId) {
        return repository.findByCustomerId(customerId);
    }

    public Cart getOrCreateCart(Long customerId) {
        return repository.findByCustomerId(customerId)
                .orElseGet(() -> {
                    Cart newCart = new Cart();
                    newCart.setCustomerId(customerId);
                    newCart.setCreatedAt(LocalDateTime.now());
                    newCart.setUpdatedAt(LocalDateTime.now());
                    return repository.save(newCart);
                });
    }

    public Cart create(Cart cart) {
        if (cart.getCreatedAt() == null) {
            cart.setCreatedAt(LocalDateTime.now());
        }
        cart.setUpdatedAt(LocalDateTime.now());
        return repository.save(cart);
    }

    public boolean delete(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }
}
