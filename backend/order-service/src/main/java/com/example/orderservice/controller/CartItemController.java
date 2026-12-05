package com.example.orderservice.controller;

import com.example.orderservice.dto.CartItemRequest;
import com.example.orderservice.dto.CartItemResponse;
import com.example.orderservice.service.CartItemService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart-items")
public class CartItemController {

    private final CartItemService service;

    public CartItemController(CartItemService service) {
        this.service = service;
    }

    @GetMapping
    public List<CartItemResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<CartItemResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @GetMapping("/cart/{cartId}")
    public List<CartItemResponse> getByCart(@PathVariable Long cartId) {
        return service.getByCartId(cartId);
    }

    @PostMapping("/cart/{cartId}")
    public ResponseEntity<CartItemResponse> addItemToCart(
            @PathVariable Long cartId,
            @Valid @RequestBody CartItemRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.addItemToCart(cartId, request));
    }

    @PutMapping("/{id}/quantity")
    public ResponseEntity<CartItemResponse> updateQuantity(
            @PathVariable Long id,
            @RequestParam @Min(1) Integer quantity) {
        return ResponseEntity.ok(service.updateQuantity(id, quantity));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
