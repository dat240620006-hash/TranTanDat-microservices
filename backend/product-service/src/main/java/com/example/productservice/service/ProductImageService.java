package com.example.productservice.service;

import com.example.productservice.entity.ProductImage;
import com.example.productservice.repository.ProductImageRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductImageService {

    private final ProductImageRepository repository;

    public ProductImageService(ProductImageRepository repository) {
        this.repository = repository;
    }

    public List<ProductImage> getAll() {
        return repository.findAll();
    }

    public Optional<ProductImage> getById(Long id) {
        return repository.findById(id);
    }

    public List<ProductImage> getByProductId(Long productId) {
        return repository.findByProductId(productId);
    }

    public ProductImage create(ProductImage image) {
        return repository.save(image);
    }

    public Optional<ProductImage> update(Long id, ProductImage details) {
        return repository.findById(id).map(existing -> {
            existing.setImageUrl(details.getImageUrl());
            existing.setIsThumbnail(details.getIsThumbnail());
            if (details.getProduct() != null) {
                existing.setProduct(details.getProduct());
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
