# TranTanDat-microservices: E-Commerce Microservices System (Lab 02, Lab 03 & Lab 04)

## 📌 Giới thiệu đồ án
Hệ thống **Quản lý Bán hàng (E-Commerce)** theo kiến trúc **Microservices** gồm:
- **Backend**: 2 Spring Boot Microservices giao tiếp **đồng bộ qua `RestClient`** (Lab 03) và **bất đồng bộ qua `RabbitMQ` (`DirectExchange`, `Queue`, `Binding`, `Routing Key`, `JSON Record DTO`)** (Lab 04), chuẩn hóa **DTO (Java Record)**, **Jakarta Validation**, **GlobalExceptionHandler**, cấu hình **CORS** tập trung.
- **Frontend**: Ứng dụng **ReactJS (Vite + Axios + React Router)** kết nối trực tiếp tới 2 Microservices cho cả **Client** và **Admin**.
- **Database**: Tách biệt hoàn toàn CSDL cho từng Service (`product_db` và `order_db`), kèm script dữ liệu mẫu tại thư mục `database/`.
- **Tài liệu RabbitMQ (Lab 04)**: Xem chi tiết thiết kế Exchange/Queue/Routing Key và kịch bản test tại [LAB04_RABBITMQ.md](./LAB04_RABBITMQ.md).

---

## 🗂️ Cấu trúc thư mục đồ án
```text
TranTanDat-microservices/
├── backend/
│   ├── product-service/         # Port 8081 - MySQL (product_db)
│   │   └── src/main/java/com/example/productservice/
│   │       ├── config/          # CorsConfig, DataSeeder
│   │       ├── controller/      # Category, Brand, Product, ProductImage, Review
│   │       ├── dto/             # Request & Response DTO (Java Record)
│   │       ├── entity/          # JPA Entities
│   │       ├── exception/       # ResourceNotFoundException, BadRequestException, GlobalExceptionHandler
│   │       ├── repository/      # Spring Data JPA
│   │       └── service/         # Business Logic & Entity-DTO Mapping
│   └── order-service/           # Port 8082 - SQL Server / MySQL (order_db)
│       └── src/main/java/com/example/orderservice/
│           ├── client/          # ProductClient (RestClient gọi Product Service)
│           ├── config/          # CorsConfig, DataSeeder
│           ├── controller/      # Order, OrderItem, Cart, CartItem, Voucher
│           ├── dto/             # ProductResponse, OrderRequest, OrderResponse, ...
│           ├── entity/          # Order, OrderItem, Cart, CartItem, Voucher, OrderStatusHistory
│           ├── exception/       # GlobalExceptionHandler (400, 404, 502, 503)
│           ├── repository/
│           └── service/         # @Transactional createOrder gọi ProductClient tính tổng tiền
├── database/
│   ├── product_db_sample.sql    # Dữ liệu mẫu MySQL (Categories, Brands, Products, Images, Reviews)
│   └── order_db_sample.sql      # Dữ liệu mẫu SQL Server (Vouchers)
├── frontend/                    # Port 5173 - ReactJS (Vite)
│   ├── src/
│   │   ├── assets/              # styles.css
│   │   ├── components/          # Header, Footer, ProductCard, Cart
│   │   ├── context/             # CartContext
│   │   ├── layouts/             # ClientLayout, AdminLayout
│   │   ├── pages/
│   │   │   ├── client/          # HomePage, ProductListPage, ProductDetailPage, CartPage, OrderSuccessPage, OrderTrackingPage
│   │   │   └── admin/           # DashboardPage, CategoryAdminPage, BrandAdminPage, ProductAdminPage, OrderAdminPage, VoucherAdminPage
│   │   ├── routes/              # AppRoutes
│   │   └── services/            # api.js (Axios), categoryService, brandService, productService, reviewService, cartService, orderService, voucherService
│   ├── .env
│   ├── .env.example
│   └── package.json
├── postman_collection.json      # Collection kiểm thử RESTful API Lab 03
└── README.md
```

---

## ⚙️ Hướng dẫn khởi chạy hệ thống

### 1. Chạy Product Service (Port 8081)
```bash
cd backend/product-service
.\mvnw.cmd spring-boot:run
```
*(Hệ thống tự động seed dữ liệu mẫu nếu database còn trống, hoặc có thể import từ `database/product_db_sample.sql`)*

### 2. Chạy Order Service (Port 8082)
```bash
cd backend/order-service
.\mvnw.cmd spring-boot:run
```
Kiểm tra giao tiếp `RestClient` giữa Order Service và Product Service:
`GET http://localhost:8082/api/orders/product/1`

### 3. Chạy Frontend ReactJS (Port 5173)
```bash
cd frontend
npm install
npm run dev
```
Truy cập trình duyệt tại:
- **Client**: [http://localhost:5173](http://localhost:5173)
- **Admin**: [http://localhost:5173/admin](http://localhost:5173/admin)
