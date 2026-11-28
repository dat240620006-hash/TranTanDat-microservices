package com.example.productservice.service;

import com.example.productservice.entity.Review;
import com.example.productservice.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReviewService {

    private final ReviewRepository repository;

    public ReviewService(ReviewRepository repository) {
        this.repository = repository;
    }

    public List<Review> getAll() {
        return repository.findAll();
    }

    public List<Review> getByProductId(Long productId) {
        return repository.findByProductId(productId);
    }

    public Review create(Review review) {
        if (review.getCreatedAt() == null) {
            review.setCreatedAt(LocalDateTime.now());
        }
        return repository.save(review);
    }

    public boolean delete(Long id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        }
        return false;
    }

    public Map<String, Object> getProductReviewSummary(Long productId) {
        List<Review> reviews = repository.findByProductId(productId);
        Map<String, Object> summary = new HashMap<>();
        summary.put("productId", productId);
        summary.put("totalReviews", reviews.size());

        if (reviews.isEmpty()) {
            summary.put("averageRating", 0.0);
        } else {
            double avg = reviews.stream()
                    .mapToInt(Review::getRating)
                    .average()
                    .orElse(0.0);
            summary.put("averageRating", Math.round(avg * 10.0) / 10.0);
        }
        return summary;
    }
}
