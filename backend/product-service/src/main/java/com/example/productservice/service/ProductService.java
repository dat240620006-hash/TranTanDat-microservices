package com.example.productservice.service;

import com.example.productservice.entity.Product;
import com.example.productservice.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository repository;

    public ProductService(ProductRepository repository) {
        this.repository = repository;
    }

    public List<Product> getAll() {
        return repository.findAll();
    }

    public Optional<Product> getById(Long id) {
        return repository.findById(id);
    }

    public Product create(Product product) {
        if (product.getViewCount() == null) {
            product.setViewCount(0L);
        }
        if (product.getIsFeatured() == null) {
            product.setIsFeatured(false);
        }
        return repository.save(product);
    }

    public Optional<Product> update(Long id, Product productDetails) {
        return repository.findById(id).map(existing -> {
            existing.setName(productDetails.getName());
            existing.setDescription(productDetails.getDescription());
            existing.setPrice(productDetails.getPrice());
            existing.setQuantity(productDetails.getQuantity());
            existing.setImageUrl(productDetails.getImageUrl());
            if (productDetails.getIsFeatured() != null) {
                existing.setIsFeatured(productDetails.getIsFeatured());
            }
            if (productDetails.getCategory() != null) {
                existing.setCategory(productDetails.getCategory());
            }
            if (productDetails.getBrand() != null) {
                existing.setBrand(productDetails.getBrand());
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

    public List<Product> getByCategoryId(Long categoryId) {
        return repository.findByCategoryId(categoryId);
    }

    public List<Product> getByBrandId(Long brandId) {
        return repository.findByBrandId(brandId);
    }

    public List<Product> search(String keyword) {
        return repository.findByNameContainingIgnoreCase(keyword);
    }

    public List<Product> getFeaturedProducts() {
        return repository.findByIsFeaturedTrue();
    }

    public List<Product> filterByPrice(BigDecimal min, BigDecimal max) {
        return repository.findByPriceBetween(min, max);
    }

    public Optional<Product> incrementViewCount(Long id) {
        return repository.findById(id).map(existing -> {
            long currentViews = existing.getViewCount() != null ? existing.getViewCount() : 0L;
            existing.setViewCount(currentViews + 1);
            return repository.save(existing);
        });
    }
}
