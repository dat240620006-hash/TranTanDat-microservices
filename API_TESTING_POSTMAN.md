# Hướng Dẫn Kiểm Thử RESTful API Với Postman (Đầy đủ tính năng nâng cao)

## 1. Import Collection vào Postman
- File collection nằm tại thư mục gốc của đồ án: `postman_collection.json`.
- Mở ứng dụng Postman, bấm vào nút **Import** (góc trên bên trái), kéo thả file `postman_collection.json` vào.

---

## 2. Các kịch bản kiểm thử (Test Scenarios)

### Kịch bản A: Product Service (Port: 8081)

#### 1. Tạo mới Loại sản phẩm (Category):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/categories`
- **Body (raw JSON)**:
```json
{
  "name": "Điện thoại & Phụ kiện",
  "description": "Các thiết bị smartphone và phụ kiện cao cấp"
}
```

#### 2. Tạo mới Thương hiệu (Brand):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/brands`
- **Body (raw JSON)**:
```json
{
  "name": "Apple",
  "description": "Tập đoàn công nghệ Apple Inc. Hoa Kỳ"
}
```

#### 3. Tạo mới Sản phẩm (Product) có đánh dấu Nổi bật (`isFeatured: true`):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/products`
- **Body (raw JSON)**:
```json
{
  "name": "iPhone 16 Pro Max 256GB",
  "description": "Titan tự nhiên sang trọng, chip A18 Pro mạnh mẽ",
  "price": 34990000,
  "quantity": 50,
  "imageUrl": "https://example.com/iphone-16.png",
  "isFeatured": true,
  "category": { "id": 1 },
  "brand": { "id": 1 }
}
```

#### 4. Xem danh sách sản phẩm nổi bật (Tính năng mở rộng):
- **Method**: `GET`
- **URL**: `http://localhost:8081/api/products/featured`

#### 5. Lọc sản phẩm theo khoảng giá (Tính năng mở rộng):
- **Method**: `GET`
- **URL**: `http://localhost:8081/api/products/filter?minPrice=20000000&maxPrice=40000000`

#### 6. Gửi đánh giá sao & nhận xét cho sản phẩm (Tính năng mở rộng):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/reviews`
- **Body (raw JSON)**:
```json
{
  "customerName": "Nguyễn Văn A",
  "rating": 5,
  "comment": "Máy dùng rất mượt, pin trâu, màu titan sa mạc cực kỳ đẹp!",
  "product": { "id": 1 }
}
```

#### 7. Xem thống kê điểm đánh giá trung bình của sản phẩm:
- **Method**: `GET`
- **URL**: `http://localhost:8081/api/reviews/product/1/summary`
- **Response**:
```json
{
  "productId": 1,
  "totalReviews": 1,
  "averageRating": 5.0
}
```

---

### Kịch bản B: Order Service (Port: 8082)

#### 1. Tạo mới mã giảm giá Voucher (Tính năng mở rộng):
- **Method**: `POST`
- **URL**: `http://localhost:8082/api/vouchers`
- **Body (raw JSON)**:
```json
{
  "code": "GIAM100K",
  "description": "Giảm ngay 100,000 VND cho đơn hàng từ 5,000,000 VND",
  "discountAmount": 100000,
  "minOrderAmount": 5000000,
  "usageLimit": 50,
  "isActive": true
}
```

#### 2. Thử áp dụng mã giảm giá vào số tiền đơn:
- **Method**: `POST`
- **URL**: `http://localhost:8082/api/vouchers/apply?code=GIAM100K&orderAmount=10000000`
- **Response**:
```json
{
  "valid": true,
  "code": "GIAM100K",
  "discountAmount": 100000,
  "finalAmount": 9900000,
  "message": "Áp dụng mã giảm giá thành công!"
}
```

#### 3. Tạo Đơn đặt hàng kèm mã Voucher:
- **Method**: `POST`
- **URL**: `http://localhost:8082/api/orders`
- **Body (raw JSON)**:
```json
{
  "customerName": "Trần Tấn Đạt",
  "customerPhone": "0987654321",
  "customerEmail": "tandat@example.com",
  "shippingAddress": "123 Nguyễn Văn Cừ, Quận 5, TP.HCM",
  "voucherCode": "GIAM100K",
  "items": [
    {
      "productId": 1,
      "productName": "iPhone 16 Pro Max 256GB",
      "unitPrice": 34990000,
      "quantity": 1
    }
  ]
}
```
- **Response**: Hệ thống tự động tính `totalAmount: 34990000`, `discountAmount: 100000`, `finalAmount: 34890000` và ghi nhận lịch sử tạo đơn.

#### 4. Cập nhật trạng thái đơn hàng kèm ghi chú:
- **Method**: `PATCH`
- **URL**: `http://localhost:8082/api/orders/1/status?status=PROCESSING&note=Đã xác nhận và chuyển kho đóng gói`

#### 5. Xem lịch sử hành trình trạng thái đơn hàng (Order Timeline):
- **Method**: `GET`
- **URL**: `http://localhost:8082/api/orders/1/history`
- **Response**: Danh sách các lần chuyển trạng thái, ghi chú lý do và thời gian cập nhật chính xác.
