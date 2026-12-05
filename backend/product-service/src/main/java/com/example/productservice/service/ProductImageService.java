package com.example.productservice.service;

import com.example.productservice.dto.ProductImageRequest;
import com.example.productservice.dto.ProductImageResponse;
import com.example.productservice.entity.Product;
import com.example.productservice.entity.ProductImage;
import com.example.productservice.exception.ResourceNotFoundException;
import com.example.productservice.repository.ProductImageRepository;
import com.example.productservice.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductImageService {

    private final ProductImageRepository repository;
    private final ProductRepository productRepository;

    public ProductImageService(ProductImageRepository repository, ProductRepository productRepository) {
        this.repository = repository;
        this.productRepository = productRepository;
    }

    private ProductImageResponse toResponse(ProductImage image) {
        return new ProductImageResponse(
                image.getId(),
                image.getImageUrl(),
                image.getIsThumbnail(),
                image.getProduct() != null ? image.getProduct().getId() : null
        );
    }

    public List<ProductImageResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductImageResponse getById(Long id) {
        ProductImage image = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy hình ảnh: " + id));
        return toResponse(image);
    }

    public List<ProductImageResponse> getByProductId(Long productId) {
        return repository.findByProductId(productId).stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductImageResponse create(ProductImageRequest request) {
        Product product = productRepository.findById(request.productId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + request.productId()));
        ProductImage image = new ProductImage();
        image.setImageUrl(request.imageUrl());
        image.setIsThumbnail(request.isThumbnail() != null ? request.isThumbnail() : false);
        image.setProduct(product);
        return toResponse(repository.save(image));
    }

    public ProductImageResponse update(Long id, ProductImageRequest request) {
        ProductImage existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy hình ảnh: " + id));
        Product product = productRepository.findById(request.productId())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + request.productId()));
        existing.setImageUrl(request.imageUrl());
        existing.setIsThumbnail(request.isThumbnail() != null ? request.isThumbnail() : false);
        existing.setProduct(product);
        return toResponse(repository.save(existing));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy hình ảnh: " + id);
        }
        repository.deleteById(id);
    }
}
