package com.example.orderservice.service;

import com.example.orderservice.entity.Voucher;
import com.example.orderservice.repository.VoucherRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class VoucherService {

    private final VoucherRepository repository;

    public VoucherService(VoucherRepository repository) {
        this.repository = repository;
    }

    public List<Voucher> getAll() {
        return repository.findAll();
    }

    public List<Voucher> getActiveVouchers() {
        return repository.findByIsActiveTrue();
    }

    public Optional<Voucher> getByCode(String code) {
        return repository.findByCode(code.toUpperCase().trim());
    }

    public Voucher create(Voucher voucher) {
        voucher.setCode(voucher.getCode().toUpperCase().trim());
        if (voucher.getIsActive() == null) {
            voucher.setIsActive(true);
        }
        if (voucher.getUsedCount() == null) {
            voucher.setUsedCount(0);
        }
        return repository.save(voucher);
    }

    public Map<String, Object> applyVoucher(String code, BigDecimal orderAmount) {
        Map<String, Object> result = new HashMap<>();
        Optional<Voucher> voucherOpt = getByCode(code);

        if (voucherOpt.isEmpty()) {
            result.put("valid", false);
            result.put("message", "Mã giảm giá không tồn tại!");
            return result;
        }

        Voucher voucher = voucherOpt.get();

        if (!voucher.getIsActive()) {
            result.put("valid", false);
            result.put("message", "Mã giảm giá đã bị vô hiệu hóa!");
            return result;
        }

        if (voucher.getExpiryDate() != null && voucher.getExpiryDate().isBefore(LocalDateTime.now())) {
            result.put("valid", false);
            result.put("message", "Mã giảm giá đã hết hạn sử dụng!");
            return result;
        }

        if (voucher.getUsageLimit() != null && voucher.getUsedCount() >= voucher.getUsageLimit()) {
            result.put("valid", false);
            result.put("message", "Mã giảm giá đã hết lượt sử dụng!");
            return result;
        }

        if (voucher.getMinOrderAmount() != null && orderAmount.compareTo(voucher.getMinOrderAmount()) < 0) {
            result.put("valid", false);
            result.put("message", "Đơn hàng chưa đạt giá trị tối thiểu " + voucher.getMinOrderAmount() + " để áp dụng mã!");
            return result;
        }

        BigDecimal discount = BigDecimal.ZERO;
        if (voucher.getDiscountPercent() != null && voucher.getDiscountPercent() > 0) {
            discount = orderAmount.multiply(BigDecimal.valueOf(voucher.getDiscountPercent() / 100.0));
        } else if (voucher.getDiscountAmount() != null) {
            discount = voucher.getDiscountAmount();
        }

        if (discount.compareTo(orderAmount) > 0) {
            discount = orderAmount;
        }

        BigDecimal finalAmount = orderAmount.subtract(discount);

        result.put("valid", true);
        result.put("code", voucher.getCode());
        result.put("discountAmount", discount);
        result.put("finalAmount", finalAmount);
        result.put("message", "Áp dụng mã giảm giá thành công!");
        return result;
    }

    public void incrementUsedCount(String code) {
        getByCode(code).ifPresent(voucher -> {
            voucher.setUsedCount(voucher.getUsedCount() + 1);
            if (voucher.getUsageLimit() != null && voucher.getUsedCount() >= voucher.getUsageLimit()) {
                voucher.setIsActive(false);
            }
            repository.save(voucher);
        });
    }
}
