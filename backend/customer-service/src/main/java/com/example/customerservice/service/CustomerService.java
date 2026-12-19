package com.example.customerservice.service;

import com.example.customerservice.dto.CustomerRequest;
import com.example.customerservice.dto.CustomerResponse;
import com.example.customerservice.entity.Customer;
import com.example.customerservice.exception.BadRequestException;
import com.example.customerservice.exception.ResourceNotFoundException;
import com.example.customerservice.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository repository;

    public CustomerService(CustomerRepository repository) {
        this.repository = repository;
    }

    private CustomerResponse toResponse(Customer c) {
        return new CustomerResponse(
                c.getId(),
                c.getFullName(),
                c.getPhone(),
                c.getEmail(),
                c.getAddress(),
                c.getMembershipTier(),
                c.getStatus(),
                c.getCreatedAt()
        );
    }

    public List<CustomerResponse> getAll() {
        return repository.findAll().stream().map(this::toResponse).toList();
    }

    public CustomerResponse getById(Long id) {
        Customer c = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách hàng: " + id));
        return toResponse(c);
    }

    public CustomerResponse getByPhone(String phone) {
        Customer c = repository.findByPhone(phone.trim())
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách hàng có SĐT: " + phone));
        return toResponse(c);
    }

    public List<CustomerResponse> search(String keyword) {
        return repository.findByFullNameContainingIgnoreCaseOrPhoneContaining(keyword, keyword)
                .stream().map(this::toResponse).toList();
    }

    public CustomerResponse create(CustomerRequest request) {
        String phone = request.phone().trim();
        if (repository.findByPhone(phone).isPresent()) {
            throw new BadRequestException("Số điện thoại '" + phone + "' đã được đăng ký");
        }
        Customer c = new Customer();
        c.setFullName(request.fullName().trim());
        c.setPhone(phone);
        c.setEmail(request.email());
        c.setAddress(request.address().trim());
        c.setMembershipTier(request.membershipTier() != null && !request.membershipTier().isBlank()
                ? request.membershipTier() : "STANDARD");
        c.setStatus(request.status() != null && !request.status().isBlank()
                ? request.status() : "ACTIVE");
        c.setCreatedAt(LocalDateTime.now());
        return toResponse(repository.save(c));
    }

    public CustomerResponse update(Long id, CustomerRequest request) {
        Customer existing = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy khách hàng: " + id));
        existing.setFullName(request.fullName().trim());
        existing.setPhone(request.phone().trim());
        existing.setEmail(request.email());
        existing.setAddress(request.address().trim());
        if (request.membershipTier() != null && !request.membershipTier().isBlank()) {
            existing.setMembershipTier(request.membershipTier());
        }
        if (request.status() != null && !request.status().isBlank()) {
            existing.setStatus(request.status());
        }
        return toResponse(repository.save(existing));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy khách hàng: " + id);
        }
        repository.deleteById(id);
    }
}
