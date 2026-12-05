package com.example.productservice.service;

import com.example.productservice.dto.ReviewRequest;
import com.example.productservice.dto.ReviewResponse;
import com.example.productservice.entity.Product;
import com.example.productservice.entity.Review;
import com.example.productservice.exception.ResourceNotFoundException;
import com.example.productservice.repository.ProductRepository;
import com.example.productservice.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReviewService {

    private final ReviewRepository repository;
    private final ProductRepository productRepository;

    public ReviewService(ReviewRepository repository, ProductRepository productRepository) {
        this.repository = repository;
        this.productRepository = productRepository;
    }

    private ReviewResponse toResponse(Review review) {
        return new ReviewResponse(
                review.getId(),
                review.getCustomerName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                review.getProduct() != null ? review.getProduct().getId() : null
        );
    }

    public List<ReviewResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ReviewResponse> getByProductId(Long productId) {
        return repository.findByProductId(productId).stream()
                .map(this::toResponse)
                .toList();
    }

    public ReviewResponse create(ReviewRequest request) {
        Product product = productRepository.findById(request.productId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + request.productId()));

        Review review = new Review();
        review.setCustomerName(request.customerName().trim());
        review.setRating(request.rating());
        review.setComment(request.comment());
        review.setCreatedAt(LocalDateTime.now());
        review.setProduct(product);

        return toResponse(repository.save(review));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy đánh giá: " + id);
        }
        repository.deleteById(id);
    }

    public Map<String, Object> getProductReviewSummary(Long productId) {
        if (!productRepository.existsById(productId)) {
            throw new ResourceNotFoundException("Không tìm thấy sản phẩm: " + productId);
        }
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
