package com.example.productservice.controller;

import com.example.productservice.entity.Review;
import com.example.productservice.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    private final ReviewService service;

    public ReviewController(ReviewService service) {
        this.service = service;
    }

    @GetMapping
    public List<Review> getAll() {
        return service.getAll();
    }

    @GetMapping("/product/{productId}")
    public List<Review> getByProduct(@PathVariable Long productId) {
        return service.getByProductId(productId);
    }

    @GetMapping("/product/{productId}/summary")
    public ResponseEntity<Map<String, Object>> getProductSummary(@PathVariable Long productId) {
        return ResponseEntity.ok(service.getProductReviewSummary(productId));
    }

    @PostMapping
    public ResponseEntity<Review> create(@Valid @RequestBody Review review) {
        Review saved = service.create(review);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.delete(id)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
