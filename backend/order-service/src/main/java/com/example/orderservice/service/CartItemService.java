package com.example.orderservice.service;

import com.example.orderservice.client.ProductClient;
import com.example.orderservice.dto.CartItemRequest;
import com.example.orderservice.dto.CartItemResponse;
import com.example.orderservice.dto.ProductResponse;
import com.example.orderservice.entity.Cart;
import com.example.orderservice.entity.CartItem;
import com.example.orderservice.exception.ResourceNotFoundException;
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
    private final ProductClient productClient;

    public CartItemService(CartItemRepository repository, CartRepository cartRepository, ProductClient productClient) {
        this.repository = repository;
        this.cartRepository = cartRepository;
        this.productClient = productClient;
    }

    private CartItemResponse toResponse(CartItem item) {
        return new CartItemResponse(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getUnitPrice(),
                item.getQuantity()
        );
    }

    public List<CartItemResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public CartItemResponse getById(Long id) {
        CartItem item = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm trong giỏ: " + id));
        return toResponse(item);
    }

    public List<CartItemResponse> getByCartId(Long cartId) {
        return repository.findByCartId(cartId).stream()
                .map(this::toResponse)
                .toList();
    }

    public CartItemResponse addItemToCart(Long cartId, CartItemRequest request) {
        Cart cart = cartRepository.findById(cartId)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy giỏ hàng: " + cartId));

        ProductResponse product = productClient.getById(request.productId());

        cart.setUpdatedAt(LocalDateTime.now());
        cartRepository.save(cart);

        Optional<CartItem> existing = repository.findByCartIdAndProductId(cartId, request.productId());
        if (existing.isPresent()) {
            CartItem cartItem = existing.get();
            cartItem.setQuantity(cartItem.getQuantity() + request.quantity());
            cartItem.setProductName(product.name());
            cartItem.setUnitPrice(product.price());
            return toResponse(repository.save(cartItem));
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setProductId(product.id());
            item.setProductName(product.name());
            item.setUnitPrice(product.price());
            item.setQuantity(request.quantity());
            return toResponse(repository.save(item));
        }
    }

    public CartItemResponse updateQuantity(Long id, Integer quantity) {
        CartItem existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm trong giỏ: " + id));
        existing.setQuantity(quantity);
        if (existing.getCart() != null) {
            existing.getCart().setUpdatedAt(LocalDateTime.now());
            cartRepository.save(existing.getCart());
        }
        return toResponse(repository.save(existing));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy sản phẩm trong giỏ: " + id);
        }
        repository.deleteById(id);
    }
}
