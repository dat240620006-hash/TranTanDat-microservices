package com.example.orderservice.service;

import com.example.orderservice.entity.Cart;
import com.example.orderservice.entity.CartItem;
import com.example.orderservice.repository.CartItemRepository;
import com.example.orderservice.repository.CartRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CartItemService {

    private final CartItemRepository repository;
    private final CartRepository cartRepository;

    public CartItemService(CartItemRepository repository, CartRepository cartRepository) {
        this.repository = repository;
        this.cartRepository = cartRepository;
    }

    public List<CartItem> getAll() {
        return repository.findAll();
    }

    public Optional<CartItem> getById(Long id) {
        return repository.findById(id);
    }

    public List<CartItem> getByCartId(Long cartId) {
        return repository.findByCartId(cartId);
    }

    public CartItem addItemToCart(Long cartId, CartItem item) {
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new IllegalArgumentException("Cart not found with id: " + cartId));

        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);

        Optional<CartItem> existing = repository.findByCartIdAndProductId(cartId, item.getProductId());
        if (existing.isPresent()) {
            CartItem cartItem = existing.get();
            cartItem.setQuantity(cartItem.getQuantity() + item.getQuantity());
            return repository.save(cartItem);
        } else {
            item.setCart(cart);
            return repository.save(item);
        }
    }

    public Optional<CartItem> updateQuantity(Long id, Integer quantity) {
        return repository.findById(id).map(existing -> {
            existing.setQuantity(quantity);
            if (existing.getCart() != null) {
                existing.getCart().setUpdatedAt(LocalDateTime.now());
                cartRepository.save(existing.getCart());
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
