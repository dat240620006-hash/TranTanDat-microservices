# Hướng Dẫn Kiểm Thử RESTful API Với Postman

## 1. Import Collection vào Postman
- File collection nằm tại thư mục gốc của đồ án: `postman_collection.json`.
- Mở ứng dụng Postman, bấm vào nút **Import** (góc trên bên trái), kéo thả file `postman_collection.json` vào.

---

## 2. Các kịch bản kiểm thử (Test Scenarios)

### Kịch bản A: Product Service (Port: 8081)

#### 1. Tạo mới Loại sản phẩm (Category):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/categories`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "name": "Điện thoại & Phụ kiện",
  "description": "Các thiết bị smartphone và phụ kiện cao cấp"
}
```
- **Response kỳ vọng**: `201 Created`

#### 2. Tạo mới Thương hiệu (Brand):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/brands`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "name": "Apple",
  "description": "Tập đoàn công nghệ Apple Inc. Hoa Kỳ"
}
```
- **Response kỳ vọng**: `201 Created`

#### 3. Tạo mới Sản phẩm (Product):
- **Method**: `POST`
- **URL**: `http://localhost:8081/api/products`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "name": "iPhone 16 Pro Max 256GB",
  "description": "Titan tự nhiên sang trọng, chip A18 Pro mạnh mẽ",
  "price": 34990000,
  "quantity": 50,
  "imageUrl": "https://example.com/iphone-16.png",
  "category": { "id": 1 },
  "brand": { "id": 1 }
}
```
- **Response kỳ vọng**: `201 Created`

#### 4. Tìm kiếm sản phẩm theo từ khóa:
- **Method**: `GET`
- **URL**: `http://localhost:8081/api/products/search?keyword=iPhone`
- **Response kỳ vọng**: `200 OK` (Danh sách sản phẩm chứa "iPhone")

---

### Kịch bản B: Order Service (Port: 8082)

#### 1. Khách hàng thêm sản phẩm vào giỏ hàng:
- **Method**: `POST`
- **URL**: `http://localhost:8082/api/cart-items/cart/1`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "productId": 1,
  "productName": "iPhone 16 Pro Max 256GB",
  "unitPrice": 34990000,
  "quantity": 2
}
```
- **Response kỳ vọng**: `201 Created`

#### 2. Khách hàng tạo Đơn đặt hàng (Checkout):
- **Method**: `POST`
- **URL**: `http://localhost:8082/api/orders`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "customerName": "Trần Tấn Đạt",
  "customerPhone": "0987654321",
  "customerEmail": "tandat@example.com",
  "shippingAddress": "123 Nguyễn Văn Cừ, Quận 5, TP.HCM",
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
- **Response kỳ vọng**: `201 Created` (Hệ thống tự động sinh `orderCode` và tính `totalAmount: 34990000`)

#### 3. Cập nhật trạng thái đơn hàng (Admin duyệt đơn):
- **Method**: `PATCH`
- **URL**: `http://localhost:8082/api/orders/1/status?status=PROCESSING`
- **Response kỳ vọng**: `200 OK` (Trạng thái chuyển thành `PROCESSING`)
