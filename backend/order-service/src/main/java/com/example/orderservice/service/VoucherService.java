package com.example.orderservice.service;

import com.example.orderservice.dto.VoucherRequest;
import com.example.orderservice.dto.VoucherResponse;
import com.example.orderservice.entity.Voucher;
import com.example.orderservice.exception.BadRequestException;
import com.example.orderservice.exception.ResourceNotFoundException;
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

    private VoucherResponse toResponse(Voucher v) {
        return new VoucherResponse(
                v.getId(),
                v.getCode(),
                v.getDescription(),
                v.getDiscountPercent(),
                v.getDiscountAmount(),
                v.getMinOrderAmount(),
                v.getUsageLimit(),
                v.getUsedCount(),
                v.getExpiryDate(),
                v.getIsActive()
        );
    }

    public List<VoucherResponse> getAll() {
        return repository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public List<VoucherResponse> getActiveVouchers() {
        return repository.findByIsActiveTrue().stream()
                .map(this::toResponse)
                .toList();
    }

    public VoucherResponse getByCode(String code) {
        Voucher voucher = repository.findByCode(code.toUpperCase().trim())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy mã giảm giá: " + code));
        return toResponse(voucher);
    }

    public VoucherResponse create(VoucherRequest request) {
        String code = request.code().toUpperCase().trim();
        if (repository.findByCode(code).isPresent()) {
            throw new BadRequestException("Mã giảm giá '" + code + "' đã tồn tại");
        }
        Voucher voucher = new Voucher();
        voucher.setCode(code);
        voucher.setDescription(request.description());
        voucher.setDiscountPercent(request.discountPercent());
        voucher.setDiscountAmount(request.discountAmount());
        voucher.setMinOrderAmount(request.minOrderAmount() != null ? request.minOrderAmount() : BigDecimal.ZERO);
        voucher.setUsageLimit(request.usageLimit() != null ? request.usageLimit() : 100);
        voucher.setUsedCount(0);
        voucher.setExpiryDate(request.expiryDate());
        voucher.setIsActive(request.isActive() != null ? request.isActive() : true);
        return toResponse(repository.save(voucher));
    }

    public VoucherResponse update(Long id, VoucherRequest request) {
        Voucher existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy voucher: " + id));
        existing.setCode(request.code().toUpperCase().trim());
        existing.setDescription(request.description());
        existing.setDiscountPercent(request.discountPercent());
        existing.setDiscountAmount(request.discountAmount());
        existing.setMinOrderAmount(request.minOrderAmount() != null ? request.minOrderAmount() : BigDecimal.ZERO);
        existing.setUsageLimit(request.usageLimit() != null ? request.usageLimit() : 100);
        existing.setExpiryDate(request.expiryDate());
        if (request.isActive() != null) {
            existing.setIsActive(request.isActive());
        }
        return toResponse(repository.save(existing));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy voucher: " + id);
        }
        repository.deleteById(id);
    }

    public Map<String, Object> applyVoucher(String code, BigDecimal orderAmount) {
        Map<String, Object> result = new HashMap<>();
        Optional<Voucher> voucherOpt = repository.findByCode(code.toUpperCase().trim());

        if (voucherOpt.isEmpty()) {
            result.put("valid", false);
            result.put("message", "Mã giảm giá không tồn tại!");
            return result;
        }

        Voucher voucher = voucherOpt.get();

        if (!Boolean.TRUE.equals(voucher.getIsActive())) {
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
        repository.findByCode(code.toUpperCase().trim()).ifPresent(voucher -> {
            voucher.setUsedCount(voucher.getUsedCount() + 1);
            if (voucher.getUsageLimit() != null && voucher.getUsedCount() >= voucher.getUsageLimit()) {
                voucher.setIsActive(false);
            }
            repository.save(voucher);
        });
    }
}
