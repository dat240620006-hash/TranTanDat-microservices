package com.example.productservice.service;

import com.example.productservice.dto.ProductRequest;
import com.example.productservice.dto.ProductResponse;
import com.example.productservice.entity.Brand;
import com.example.productservice.entity.Category;
import com.example.productservice.entity.Product;
import com.example.productservice.exception.ResourceNotFoundException;
import com.example.productservice.repository.BrandRepository;
import com.example.productservice.repository.CategoryRepository;
import com.example.productservice.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository repository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;

    public ProductService(
            ProductRepository repository,
            CategoryRepository categoryRepository,
            BrandRepository brandRepository) {
        this.repository = repository;
        this.categoryRepository = categoryRepository;
        this.brandRepository = brandRepository;
    }

    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getQuantity(),
                product.getImageUrl(),
                product.getIsFeatured(),
                product.getViewCount(),
                product.getCategory() != null ? product.getCategory().getId() : null,
                product.getCategory() != null ? product.getCategory().getName() : null,
                product.getBrand() != null ? product.getBrand().getId() : null,
                product.getBrand() != null ? product.getBrand().getName() : null
        );
    }

    private void mapRequestToEntity(ProductRequest request, Product product) {
        product.setName(request.name().trim());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setQuantity(request.quantity());
        product.setImageUrl(request.imageUrl());
        if (request.isFeatured() != null) {
            product.setIsFeatured(request.isFeatured());
        } else if (product.getIsFeatured() == null) {
            product.setIsFeatured(false);
        }

        if (request.categoryId() != null) {
            Category category = categoryRepository.findById(request.categoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy danh mục: " + request.categoryId()));
            product.setCategory(category);
        } else {
            product.setCategory(null);
        }

        if (request.brandId() != null) {
            Brand brand = brandRepository.findById(request.brandId())
                    .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy thương hiệu: " + request.brandId()));
            product.setBrand(brand);
        } else {
            product.setBrand(null);
        }
    }

    public List<ProductResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductResponse getById(Long id) {
        Product product = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + id));
        return toResponse(product);
    }

    public ProductResponse create(ProductRequest request) {
        Product product = new Product();
        product.setViewCount(0L);
        mapRequestToEntity(request, product);
        return toResponse(repository.save(product));
    }

    public ProductResponse update(Long id, ProductRequest request) {
        Product existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + id));
        mapRequestToEntity(request, existing);
        return toResponse(repository.save(existing));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy sản phẩm: " + id);
        }
        repository.deleteById(id);
    }

    public List<ProductResponse> getByCategoryId(Long categoryId) {
        return repository.findByCategoryId(categoryId).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ProductResponse> getByBrandId(Long brandId) {
        return repository.findByBrandId(brandId).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ProductResponse> search(String keyword) {
        return repository.findByNameContainingIgnoreCase(keyword).stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ProductResponse> getFeaturedProducts() {
        return repository.findByIsFeaturedTrue().stream()
                .map(this::toResponse)
                .toList();
    }

    public List<ProductResponse> filterByPrice(BigDecimal min, BigDecimal max) {
        return repository.findByPriceBetween(min, max).stream()
                .map(this::toResponse)
                .toList();
    }

    public ProductResponse incrementViewCount(Long id) {
        Product existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sản phẩm: " + id));
        long currentViews = existing.getViewCount() != null ? existing.getViewCount() : 0L;
        existing.setViewCount(currentViews + 1);
        return toResponse(repository.save(existing));
    }
}
