# TranTanDat-microservices — Hệ thống Quản lý Bán hàng (Giai đoạn 1)

## 1. Thông tin sinh viên & Đề tài
- **Họ và tên:** Trần Tấn Đạt
- **MSSV:** `2124110127` | **STT:** `05`
- **Môn học:** Lập trình Web 3 – Spring Boot & Microservices (Lab 01 → Lab 05)
- **Đề tài:** Xây dựng hệ thống Quản lý Bán hàng (E-Commerce) theo kiến trúc Microservices

---

## 2. Danh sách Microservices, Port và Database

| Service / Ứng dụng | Port | Database riêng | Vai trò chính |
| :--- | :---: | :--- | :--- |
| **Product Service** (`backend/product-service`) | `8081` | `product_db` (MySQL) | Quản lý danh mục, thương hiệu, sản phẩm, ảnh, đánh giá; Consumer RabbitMQ trừ/hoàn tồn kho (Idempotency); `LowStockScheduler` |
| **Order Service** (`backend/order-service`) | `8082` | `order_db` (MySQL / SQL Server) | Quản lý giỏ hàng, đơn hàng, chi tiết đơn, voucher, lịch sử trạng thái; `RestClient` gọi Product Service; Producer RabbitMQ; `OrderSummaryScheduler` |
| **Frontend ReactJS** (`frontend`) | `5173` | — | Giao diện Client & Admin (Axios, React Router, Mock Authentication) |
| **RabbitMQ Broker** | `5672` / `15672` | — | Message Broker (`order.exchange`, `product.stock.queue`, `product.stock.restore.queue`, `email.queue`) |

---

## 3. Công nghệ sử dụng
- **Backend:** Java 17, Spring Boot 3.3.5, Spring Web, Spring Data JPA, Jakarta Validation, `RestClient`, Spring AMQP (RabbitMQ), `@Async`, `@Scheduled`, SLF4J / Logback, `springboot4-dotenv`.
- **Frontend:** React 18, Vite 4, Axios, React Router v6, Mock Authentication (`src/services/authService.js`).
- **Database & Tools:** MySQL (XAMPP), SQL Server, RabbitMQ 4.4.1 (Erlang 29.2), Postman, Git/GitHub.

---

## 4. Các chức năng & Quy trình nghiệp vụ đã hoàn thành
- **CRUD đầy đủ (DTO Record + Validation + GlobalExceptionHandler):** Danh mục, Thương hiệu, Sản phẩm, Hình ảnh sản phẩm, Đánh giá sao, Đơn hàng, Giỏ hàng, Mã giảm giá (Voucher).
- **Quy trình 1 — Đặt hàng & Trừ tồn kho tự động (RestClient + RabbitMQ):** Client đặt hàng → `Order Service` gọi `Product Service` qua `RestClient` kiểm tra sản phẩm, giá & tồn kho → Áp dụng Voucher & lưu đơn → Publish JSON (`order.created`) vào RabbitMQ → `Product Service` kiểm tra Idempotency (`processed_events`) và trừ tồn kho.
- **Quy trình 2 — Hủy đơn hàng & Hoàn tồn kho tự động:** Admin/Client hủy đơn → Kiểm tra ràng buộc không cho hủy/xóa đơn `DELIVERED` → Lưu lịch sử Order Timeline → Publish JSON (`order.cancelled`) vào RabbitMQ → `Product Service` tự động cộng hoàn tồn kho.
- **Tác vụ định kỳ (`@Scheduled`):** `LowStockScheduler` cảnh báo sản phẩm sắp hết hàng; `OrderSummaryScheduler` tổng hợp đơn `PENDING` gửi thông báo qua RabbitMQ.
- **Giao diện Web:** Trang Client (`/`, `/products`, `/products/:id`, `/cart`, `/order-success`, `/orders/track`) và Trang Admin (`/admin`, `/admin/categories`, `/admin/brands`, `/admin/products`, `/admin/orders`, `/admin/vouchers`, `/admin/reviews`).

---

## 5. Tài liệu & Kiểm thử đính kèm
- Báo cáo kiến trúc hệ thống V2: `TranTanDat_MS_V2.docx`
- File Excel tự kiểm thử (3 sheet `CRUD`, `Technical`, `Business`): `TranTanDat_2124110127.xlsx`
- Postman Collection (CRUD + RestClient + RabbitMQ + Script 20 request): `postman_collection.json`
- Dữ liệu mẫu SQL: `database/product_db_sample.sql`, `database/order_db_sample.sql`
- Chi tiết thiết kế RabbitMQ: `LAB04_RABBITMQ.md`
