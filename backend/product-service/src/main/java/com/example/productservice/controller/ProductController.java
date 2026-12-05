package com.example.productservice.controller;

import com.example.productservice.dto.ProductRequest;
import com.example.productservice.dto.ProductResponse;
import com.example.productservice.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping
    public List<ProductResponse> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @GetMapping("/category/{categoryId}")
    public List<ProductResponse> getByCategory(@PathVariable Long categoryId) {
        return service.getByCategoryId(categoryId);
    }

    @GetMapping("/brand/{brandId}")
    public List<ProductResponse> getByBrand(@PathVariable Long brandId) {
        return service.getByBrandId(brandId);
    }

    @GetMapping("/search")
    public List<ProductResponse> search(@RequestParam(name = "keyword", defaultValue = "") String keyword) {
        return service.search(keyword);
    }

    @GetMapping("/featured")
    public List<ProductResponse> getFeaturedProducts() {
        return service.getFeaturedProducts();
    }

    @GetMapping("/filter")
    public List<ProductResponse> filterByPrice(@RequestParam BigDecimal minPrice, @RequestParam BigDecimal maxPrice) {
        return service.filterByPrice(minPrice, maxPrice);
    }

    @PatchMapping("/{id}/view")
    public ResponseEntity<ProductResponse> incrementView(@PathVariable Long id) {
        return ResponseEntity.ok(service.incrementViewCount(id));
    }

    @PostMapping
    public ResponseEntity<ProductResponse> create(@Valid @RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProductResponse> update(@PathVariable Long id, @Valid @RequestBody ProductRequest request) {
        return ResponseEntity.ok(service.update(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
