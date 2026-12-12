# LAB 04 – GIAO TIẾP BẤT ĐỒNG BỘ GIỮA CÁC MICROSERVICES VỚI RABBITMQ

## 1. Bảng thiết kế quy trình nghiệp vụ bất đồng bộ (Câu D.2)

### Quy trình 1: Trừ tồn kho tự động khi đặt hàng thành công
| Thành phần | Nội dung thiết kế |
| :--- | :--- |
| **Nghiệp vụ** | Sau khi `Order Service` kiểm tra sản phẩm & giá qua **RestClient** (đồng bộ) và lưu đơn hàng thành công, hệ thống gửi sự kiện đặt hàng bất đồng bộ sang `Product Service` để tự động trừ số lượng tồn kho (`products.quantity`). |
| **Producer** | `Order Service` (`OrderEventProducer.sendOrderCreatedEvent`) — Port `8082` |
| **Consumer** | `Product Service` (`ProductStockConsumer.handleOrderCreated`) — Port `8081` |
| **Exchange** | `order.exchange` (Loại: `DirectExchange`, durable = `true`) |
| **Queue** | `product.stock.queue` (durable = `true`) |
| **Binding** | Liên kết `product.stock.queue` với `order.exchange` thông qua routing key `order.created` |
| **Routing Key** | `order.created` |
| **Message DTO** | `OrderStockEvent(Long orderId, String orderCode, String action, List<OrderItemEvent> items)` với `OrderItemEvent(Long productId, Integer quantity)` — định dạng JSON qua `Jackson2JsonMessageConverter` |
| **Kết quả** | `Product Service` kiểm tra tính hợp lệ dữ liệu, trừ tồn kho từng sản phẩm trong `product_db` và ghi log kết quả. |

### Quy trình 2: Hoàn tồn kho tự động khi hủy đơn hàng
| Thành phần | Nội dung thiết kế |
| :--- | :--- |
| **Nghiệp vụ** | Khi Admin/Client hủy đơn (`status = CANCELLED`), `Order Service` gửi sự kiện hủy đơn sang `Product Service` để tự động cộng hoàn lại số lượng tồn kho. |
| **Producer** | `Order Service` (`OrderEventProducer.sendOrderCancelledEvent`) |
| **Consumer** | `Product Service` (`ProductStockConsumer.handleOrderCancelled`) |
| **Exchange** | `order.exchange` (`DirectExchange`) |
| **Queue** | `product.stock.restore.queue` |
| **Binding** | Liên kết `product.stock.restore.queue` với `order.exchange` qua routing key `order.cancelled` |
| **Routing Key** | `order.cancelled` |
| **Message DTO** | `OrderStockEvent(..., action = "RESTORE", items)` (JSON) |
| **Kết quả** | Tồn kho sản phẩm trong `product_db` được cộng hoàn lại đúng số lượng đã đặt. |

---

## 2. Hướng dẫn cài đặt RabbitMQ Server trên Windows (Câu B.2)
1. Tải và cài đặt **Erlang/OTP** (64-bit Windows): `https://www.erlang.org/downloads`
2. Tải và cài đặt **RabbitMQ Server** (Windows Installer): `https://www.rabbitmq.com/docs/install-windows`
3. Mở Command Prompt (Run as Administrator) tại thư mục `sbin` của RabbitMQ và bật giao diện quản trị:
   ```cmd
   cd "C:\Program Files\RabbitMQ Server\rabbitmq_server-*\sbin"
   rabbitmq-plugins.bat enable rabbitmq_management
   ```
4. Truy cập RabbitMQ Management UI:
   - URL: `http://localhost:15672`
   - Username / Password: `guest` / `guest`

---

## 3. Kịch bản kiểm thử (Câu C & Câu D.4)
1. **Demo Email bất đồng bộ (Câu A & C)**:
   - `POST http://localhost:8082/api/demo/order` (Response ~1 giây, Consumer xử lý 5 giây trên luồng riêng).
   - `POST http://localhost:8082/api/demo/order-json` với body JSON `EmailMessage`.
2. **Consumer đang hoạt động**: Gửi `POST http://localhost:8082/api/orders` → `order-service` tạo đơn và gửi sự kiện vào `product.stock.queue` → `product-service` tự động trừ `quantity` trong bảng `products`.
3. **Consumer tạm ngừng hoạt động**: Đổi `spring.rabbitmq.listener.simple.auto-startup=false` trong `backend/product-service/src/main/resources/application.properties` và khởi động lại `product-service` → Đặt đơn mới → Quan sát trên `http://localhost:15672` thấy Message tăng ở cột `Ready` trong `product.stock.queue`.
4. **Consumer hoạt động trở lại**: Đổi lại `auto-startup=true` và khởi động lại `product-service` → Tất cả Message tồn đọng được tự động nhận và trừ kho.
5. **Message dữ liệu không hợp lệ**: Publish trực tiếp JSON thiếu `orderId` hoặc `quantity <= 0` vào `product.stock.queue` từ RabbitMQ UI → `ProductStockConsumer` phát hiện, log cảnh báo và bỏ qua an toàn.
