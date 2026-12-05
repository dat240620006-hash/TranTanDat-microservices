package com.example.orderservice.config;

import com.example.orderservice.entity.Voucher;
import com.example.orderservice.repository.VoucherRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedOrderData(VoucherRepository voucherRepository) {
        return args -> {
            if (voucherRepository.count() > 0) {
                return;
            }
            voucherRepository.saveAll(List.of(
                    new Voucher(null, "GIAM100K", "Giảm trực tiếp 100.000đ cho đơn từ 1.000.000đ", null, new BigDecimal("100000"), new BigDecimal("1000000"), 100, 0, null, true),
                    new Voucher(null, "GIAM500K", "Giảm trực tiếp 500.000đ cho đơn từ 10.000.000đ", null, new BigDecimal("500000"), new BigDecimal("10000000"), 50, 0, null, true),
                    new Voucher(null, "SALE10", "Giảm 10% cho mọi đơn hàng từ 2.000.000đ", 10.0, null, new BigDecimal("2000000"), 200, 0, null, true),
                    new Voucher(null, "WELCOME50K", "Mã chào mừng khách hàng mới giảm 50.000đ", null, new BigDecimal("50000"), new BigDecimal("500000"), 500, 0, null, true),
                    new Voucher(null, "VIP15", "Ưu đãi thành viên VIP giảm 15% cho đơn từ 20.000.000đ", 15.0, null, new BigDecimal("20000000"), 30, 0, null, true)
            ));
        };
    }
}
