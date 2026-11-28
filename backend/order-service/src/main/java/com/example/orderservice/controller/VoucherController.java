package com.example.orderservice.controller;

import com.example.orderservice.entity.Voucher;
import com.example.orderservice.service.VoucherService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vouchers")
@CrossOrigin(origins = "*")
public class VoucherController {

    private final VoucherService service;

    public VoucherController(VoucherService service) {
        this.service = service;
    }

    @GetMapping
    public List<Voucher> getAll() {
        return service.getAll();
    }

    @GetMapping("/active")
    public List<Voucher> getActiveVouchers() {
        return service.getActiveVouchers();
    }

    @GetMapping("/{code}")
    public ResponseEntity<Voucher> getByCode(@PathVariable String code) {
        return service.getByCode(code)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Voucher> create(@Valid @RequestBody Voucher voucher) {
        Voucher saved = service.create(voucher);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PostMapping("/apply")
    public ResponseEntity<Map<String, Object>> applyVoucher(
            @RequestParam String code,
            @RequestParam BigDecimal orderAmount) {
        return ResponseEntity.ok(service.applyVoucher(code, orderAmount));
    }
}
