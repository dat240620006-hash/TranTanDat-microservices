# TranTanDat-microservices: E-Commerce Microservices System (Lab 02)

## 📌 Giới thiệu đồ án
Dự án được xây dựng theo kiến trúc **Microservices** phục vụ đề tài **Hệ thống Quản lý Bán hàng (E-Commerce)** sử dụng **Spring Boot**, **Spring Data JPA**, **MySQL** và **SQL Server**.

## 🗂️ Cấu trúc thư mục đồ án
```
TranTanDat-microservices/
├── backend/
│   ├── product-service/       # Microservice quản lý sản phẩm (Port: 8081 - MySQL)
│   │   ├── src/
│   │   ├── .env               # Biến môi trường kết nối MySQL
│   │   ├── pom.xml
│   │   └── ...
│   └── order-service/         # Microservice quản lý đơn hàng & giỏ hàng (Port: 8082 - SQL Server)
│       ├── src/
│       ├── .env               # Biến môi trường kết nối SQL Server/MySQL
│       ├── pom.xml
│       └── ...
├── frontend/
│   ├── admin/                 # Giao diện dành cho quản trị viên (Admin)
│   └── client/                # Giao diện dành cho khách hàng (Client)
├── .gitignore                 # Loại trừ target/, .env, *.log, .idea, .vscode
├── README.md                  # Tài liệu hướng dẫn đồ án
├── postman_collection.json    # Collection kiểm thử RESTful API trên Postman
├── API_TESTING_POSTMAN.md     # Bảng tổng hợp chi tiết các API endpoints
└── BAO_CAO_PHAN_TICH_DE_TAI.md# Báo cáo phân tích đề tài nộp theo quy định (Câu E)
```

---

## ⚙️ Cấu hình và Chạy các Microservices

### 1. Yêu cầu môi trường
- **Java**: OpenJDK 17 trở lên
- **Maven**: 3.8+ (hoặc dùng `./mvnw`)
- **Hệ quản trị CSDL**:
  - MySQL Server (Port: 3306) cho `product-service` (Database: `product_db`)
  - MS SQL Server (Port: 1433) hoặc MySQL cho `order-service` (Database: `order_db`)

### 2. Cấu hình biến môi trường (.env)
- **`backend/product-service/.env`**:
  ```env
  MYSQL_USER=root
  MYSQL_PASSWORD=your_password
  ```
- **`backend/order-service/.env`**:
  ```env
  SQLSERVER_USER=sa
  SQLSERVER_PASSWORD=your_password
  MYSQL_USER=root
  MYSQL_PASSWORD=your_password
  ```

### 3. Khởi chạy Services
#### Chạy Product Service (Port: 8081):
```bash
cd backend/product-service
mvn spring-boot:run
# hoặc .\mvnw spring-boot:run
```
Kiểm tra tại: [http://localhost:8081/api/products](http://localhost:8081/api/products)

#### Chạy Order Service (Port: 8082):
```bash
cd backend/order-service
mvn spring-boot:run
# hoặc .\mvnw spring-boot:run
```
Kiểm tra tại: [http://localhost:8082/api/orders](http://localhost:8082/api/orders)

---

## 🚀 Danh sách RESTful API CRUD đã xây dựng

### 1. Product Service (Port: 8081)
- **Categories (Loại sản phẩm)**:
  - `GET /api/categories` : Lấy danh sách danh mục
  - `GET /api/categories/{id}` : Lấy chi tiết danh mục theo ID
  - `POST /api/categories` : Thêm mới danh mục
  - `PUT /api/categories/{id}` : Cập nhật danh mục
  - `DELETE /api/categories/{id}` : Xóa danh mục
- **Brands (Thương hiệu)**:
  - `GET /api/brands` : Lấy danh sách thương hiệu
  - `GET /api/brands/{id}` : Lấy chi tiết thương hiệu theo ID
  - `POST /api/brands` : Thêm mới thương hiệu
  - `PUT /api/brands/{id}` : Cập nhật thương hiệu
  - `DELETE /api/brands/{id}` : Xóa thương hiệu
- **Products (Sản phẩm)**:
  - `GET /api/products` : Lấy danh sách tất cả sản phẩm
  - `GET /api/products/{id}` : Lấy chi tiết sản phẩm
  - `GET /api/products/category/{categoryId}` : Lọc sản phẩm theo danh mục
  - `GET /api/products/brand/{brandId}` : Lọc sản phẩm theo thương hiệu
  - `GET /api/products/search?keyword=...` : Tìm kiếm sản phẩm theo tên
  - `POST /api/products` : Tạo mới sản phẩm
  - `PUT /api/products/{id}` : Cập nhật sản phẩm
  - `DELETE /api/products/{id}` : Xóa sản phẩm
- **Product Images (Hình ảnh sản phẩm)**:
  - `GET /api/product-images` : Lấy danh sách ảnh
  - `GET /api/product-images/product/{productId}` : Lấy ảnh theo sản phẩm
  - `POST /api/product-images` : Thêm ảnh mới cho sản phẩm
  - `DELETE /api/product-images/{id}` : Xóa ảnh

### 2. Order Service (Port: 8082)
- **Orders (Đơn hàng)**:
  - `GET /api/orders` : Lấy danh sách tất cả đơn hàng
  - `GET /api/orders/{id}` : Lấy chi tiết đơn hàng
  - `GET /api/orders/code/{orderCode}` : Tra cứu theo mã đơn hàng
  - `GET /api/orders/customer?phone=...` : Tra cứu theo số điện thoại khách hàng
  - `GET /api/orders/status/{status}` : Lọc đơn hàng theo trạng thái
  - `POST /api/orders` : Đặt hàng mới (tự động tính tổng tiền và tạo mã đơn)
  - `PUT /api/orders/{id}` : Cập nhật thông tin giao hàng
  - `PATCH /api/orders/{id}/status?status=...` : Cập nhật trạng thái đơn (PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED)
  - `DELETE /api/orders/{id}` : Hủy/Xóa đơn hàng
- **Carts & Cart Items (Giỏ hàng)**:
  - `GET /api/carts/customer/{customerId}` : Xem hoặc tự khởi tạo giỏ hàng cho khách hàng
  - `POST /api/cart-items/cart/{cartId}` : Thêm sản phẩm vào giỏ
  - `PUT /api/cart-items/{id}/quantity?quantity=...` : Cập nhật số lượng
  - `DELETE /api/cart-items/{id}` : Xóa sản phẩm khỏi giỏ hàng

---

## 🧪 Kiểm thử bằng Postman
1. Mở Postman.
2. Chọn **Import** -> chọn file `postman_collection.json` tại thư mục gốc.
3. Chạy lần lượt các request để kiểm thử các thao tác CRUD.
