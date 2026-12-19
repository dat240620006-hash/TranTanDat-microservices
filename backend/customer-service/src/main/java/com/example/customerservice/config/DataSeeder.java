package com.example.customerservice.config;

import com.example.customerservice.entity.Customer;
import com.example.customerservice.repository.CustomerRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedCustomers(CustomerRepository repository) {
        return args -> {
            if (repository.count() > 0) {
                return;
            }
            repository.saveAll(List.of(
                    new Customer(null, "Trần Tấn Đạt", "0987654321", "tandat@example.com", "123 Nguyễn Văn Cừ, Quận 5, TP.HCM", "VIP", "ACTIVE", LocalDateTime.now()),
                    new Customer(null, "Nguyễn Minh Khang", "0901234567", "khang.nm@example.com", "45 Lê Lợi, Quận 1, TP.HCM", "GOLD", "ACTIVE", LocalDateTime.now()),
                    new Customer(null, "Lê Thị Ngọc Hân", "0912345678", "han.ltn@example.com", "88 Võ Văn Tần, Quận 3, TP.HCM", "SILVER", "ACTIVE", LocalDateTime.now()),
                    new Customer(null, "Phạm Quốc Bảo", "0933445566", "bao.pq@example.com", "210 Điện Biên Phủ, Bình Thạnh, TP.HCM", "STANDARD", "ACTIVE", LocalDateTime.now()),
                    new Customer(null, "Võ Hoàng Nam", "0977889900", "nam.vh@example.com", "15 Cộng Hòa, Tân Bình, TP.HCM", "STANDARD", "ACTIVE", LocalDateTime.now())
            ));
        };
    }
}
