# TranTanDat-microservices: E-Commerce Microservices System (Lab 02)

## 📌 Giới thiệu đồ án
Dự án được xây dựng theo kiến trúc **Microservices** phục vụ đề tài **Hệ thống Quản lý Bán hàng (E-Commerce)** sử dụng **Spring Boot**, **Spring Data JPA**, **MySQL** và **SQL Server**.

Đặc biệt, dự án đã được **chủ động nghiên cứu và phát triển thêm các tính năng mở rộng thực tế** so với yêu cầu cơ bản trong đề bài của giảng viên:
- **Product Service**:
  - Đánh giá sao & bình luận sản phẩm (`Review` & `Rating` từ 1 đến 5 sao).
  - Tự động thống kê điểm đánh giá trung bình (`averageRating`) và tổng số đánh giá của sản phẩm.
  - Lọc sản phẩm theo khoảng giá tùy chọn (`filter?minPrice=...&maxPrice=...`).
  - Lấy danh sách sản phẩm nổi bật (`/featured`).
  - Đếm và tăng lượt xem sản phẩm (`/view`).
- **Order Service**:
  - Quản lý mã giảm giá khuyến mãi (`Voucher` / `Coupon`): hỗ trợ giảm theo % hoặc số tiền cố định, kiểm tra điều kiện giá trị đơn hàng tối thiểu (`minOrderAmount`), hạn sử dụng và giới hạn số lượt dùng.
  - Áp dụng mã Voucher tự động khi đặt hàng và tính toán tiền giảm (`discountAmount`), tiền thanh toán cuối cùng (`finalAmount`).
  - Ghi nhật ký hành trình trạng thái đơn hàng (`OrderStatusHistory` / Timeline tracking) kèm ghi chú chuyển trạng thái.

---

## 🗂️ Cấu trúc thư mục đồ án
```
TranTanDat-microservices/
├── backend/
│   ├── product-service/       # Microservice quản lý sản phẩm (Port: 8081 - MySQL)
│   └── order-service/         # Microservice quản lý đơn hàng & giỏ hàng (Port: 8082 - SQL Server/MySQL)
├── frontend/
│   ├── admin/                 # Giao diện dành cho quản trị viên (Admin)
│   └── client/                # Giao diện dành cho khách hàng (Client)
├── .gitignore                 # Loại trừ target/, .env, *.log, .idea, .vscode
├── README.md                  # Tài liệu hướng dẫn đồ án
├── database_init.sql          # Script khởi tạo Database cho MySQL & SQL Server
├── postman_collection.json    # Collection kiểm thử RESTful API trên Postman (Đầy đủ CRUD & tính năng mới)
├── API_TESTING_POSTMAN.md     # Bảng tổng hợp chi tiết các API endpoints
├── BAO_CAO_PHAN_TICH_DE_TAI.md# Báo cáo phân tích đề tài nộp theo quy định (Câu E)
└── STT_TranTanDat_MSSV.docx   # File Word báo cáo theo đúng định dạng mẫu của giảng viên
```

---

## ⚙️ Cấu hình và Chạy các Microservices

### 1. Yêu cầu môi trường
- **Java**: OpenJDK 17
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
.\mvnw.cmd spring-boot:run
```
Kiểm tra tại: [http://localhost:8081/api/products](http://localhost:8081/api/products)

#### Chạy Order Service (Port: 8082):
```bash
cd backend/order-service
.\mvnw.cmd spring-boot:run
```
Kiểm tra tại: [http://localhost:8082/api/orders](http://localhost:8082/api/orders)

---

## 🧪 Kiểm thử bằng Postman
1. Mở Postman.
2. Chọn **Import** -> chọn file `postman_collection.json` tại thư mục gốc.
3. Chạy lần lượt các request trong các thư mục để kiểm thử các thao tác CRUD và các tính năng mở rộng.
