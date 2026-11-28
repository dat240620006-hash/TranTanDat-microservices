# BÁO CÁO PHÂN TÍCH ĐỀ TÀI - LAB 02 (CÓ BỔ SUNG TÍNH NĂNG MỞ RỘNG)
## MÔN HỌC: LẬP TRÌNH WEB 3 – SPRING BOOT & MICROSERVICES

---

### THÔNG TIN SINH VIÊN
- **Họ và tên**: Trần Tấn Đạt
- **Mã số sinh viên (MSSV)**: 2124110127
- **Số thứ tự (STT)**: *[Điền STT của bạn khi nộp]*
- **Tên file nộp quy định**: `TranTanDat_2124110127.docx` (hoặc `STT_TranTanDat_2124110127.docx`)
- **Tên đề tài**: **XÂY DỰNG HỆ THỐNG QUẢN LÝ BÁN HÀNG THEO KIẾN TRÚC MICROSERVICES**

---

## A./ Xác định các chức năng của hệ thống

> *Lưu ý: Admin và Client là hai nhóm giao diện / nhóm đối tượng người dùng, không phải hai Microservices.*

### 1. Admin – Trang quản trị (Dành cho nhân viên quản trị)
*(Tối thiểu 05 nhóm chức năng quản trị - Đã bổ sung tính năng thực tế)*

| STT | Nhóm chức năng | Chức năng dự kiến |
| :---: | :--- | :--- |
| **1** | **Quản lý sản phẩm** | - Thêm, sửa, xóa, tìm kiếm danh mục (Category) và thương hiệu (Brand).<br>- Quản lý thông tin sản phẩm: tên, mô tả, giá niêm yết, số lượng tồn, hình ảnh đại diện và bộ sưu tập ảnh.<br>- **Tính năng mở rộng**: Đánh dấu sản phẩm nổi bật (`isFeatured`), theo dõi lượt xem sản phẩm (`viewCount`), quản lý và kiểm duyệt đánh giá/bình luận của khách hàng. |
| **2** | **Quản lý đơn hàng** | - Xem danh sách đơn hàng toàn hệ thống với bộ lọc theo trạng thái (Chờ xử lý, Đang đóng gói, Đang giao, Đã giao, Đã hủy).<br>- Xem chi tiết sản phẩm, thông tin giao hàng, tiền giảm giá voucher và tiền thực thu.<br>- **Tính năng mở rộng**: Xem và cập nhật lịch sử hành trình trạng thái đơn hàng (Order Timeline Tracking) kèm ghi chú lý do. |
| **3** | **Quản lý khuyến mãi & Voucher** *(Mở rộng)* | - Tạo mới, sửa, bật/tắt các mã giảm giá (Voucher / Coupon).<br>- Thiết lập loại giảm (theo % hoặc số tiền cố định), điều kiện đơn hàng tối thiểu (`minOrderAmount`), hạn dùng và số lượt dùng tối đa. |
| **4** | **Quản lý khách hàng** | - Xem danh sách tài khoản khách hàng đã đăng ký.<br>- Tra cứu lịch sử mua hàng, tổng chi tiêu của từng khách hàng.<br>- Khóa / mở khóa tài khoản khách hàng khi có vi phạm. |
| **5** | **Quản lý kho hàng (Inventory)** | - Quản lý số lượng tồn kho thực tế của từng mã sản phẩm.<br>- Lập phiếu nhập kho khi nhập hàng mới từ nhà cung cấp.<br>- Theo dõi lịch sử biến động kho (nhập kho, xuất bán, hoàn trả do hủy đơn). |
| **6** | **Quản lý thanh toán & Doanh thu** | - Quản lý các phương thức thanh toán hỗ trợ (COD, Chuyển khoản, Ví điện tử).<br>- Thống kê doanh thu theo ngày, tuần, tháng và xử lý hoàn tiền cho đơn hủy. |
| **7** | **Quản lý nhân viên & Phân quyền** | - Quản lý danh sách nhân viên nội bộ.<br>- Phân quyền truy cập các chức năng theo vai trò: Admin, Bán hàng, Thủ kho. |

---

### 2. Client – Trang khách hàng (Dành cho người tiêu dùng)
*(Tối thiểu 03 nhóm chức năng dành cho khách hàng - Đã bổ sung tính năng thực tế)*

| STT | Nhóm chức năng | Chức năng dự kiến |
| :---: | :--- | :--- |
| **1** | **Trang chủ & Khám phá sản phẩm** | - Hiển thị banner quảng cáo, chương trình khuyến mãi.<br>- Cây danh mục sản phẩm trực quan.<br>- **Tính năng mở rộng**: Khối sản phẩm nổi bật (`/featured`), sản phẩm được xem nhiều nhất, danh sách voucher khuyến mãi đang mở. |
| **2** | **Danh sách & Tìm kiếm sản phẩm** | - Xem danh sách sản phẩm theo danh mục hoặc thương hiệu.<br>- Tìm kiếm sản phẩm theo từ khóa tên hoặc mô tả.<br>- **Tính năng mở rộng**: Lọc sản phẩm theo khoảng giá tùy chọn (`filter?minPrice=...&maxPrice=...`), sắp xếp theo giá và độ phổ biến. |
| **3** | **Chi tiết sản phẩm & Đánh giá** | - Xem hình ảnh chi tiết, mô tả, thông số kỹ thuật, giá bán và tình trạng còn hàng.<br>- **Tính năng mở rộng**: Đánh giá sao (1-5 sao) và viết bình luận nhận xét; xem điểm đánh giá trung bình (`averageRating`) của cộng đồng người mua. |
| **4** | **Quản lý giỏ hàng** | - Thêm sản phẩm vào giỏ hàng cá nhân.<br>- Điều chỉnh số lượng sản phẩm trực tiếp trên giao diện giỏ hàng.<br>- Xóa sản phẩm khỏi giỏ hàng, tự động tính toán tổng số tiền tạm tính. |
| **5** | **Đặt hàng & Áp dụng Voucher (Checkout)** | - Nhập địa chỉ giao hàng và số điện thoại người nhận.<br>- **Tính năng mở rộng**: Nhập mã giảm giá (Voucher), hệ thống tự động kiểm tra điều kiện và trừ tiền giảm giá vào tổng thanh toán.<br>- Xác nhận đặt hàng và nhận mã tra cứu đơn hàng duy nhất (`ORD-XXXXXXXX`). |
| **6** | **Tài khoản cá nhân & Theo dõi đơn hàng** | - Đăng ký, đăng nhập tài khoản cá nhân.<br>- Xem lịch sử các đơn hàng đã đặt.<br>- **Tính năng mở rộng**: Xem chi tiết lịch sử hành trình trạng thái đơn hàng (Order Timeline: Tạo đơn -> Xác nhận -> Đóng gói -> Đang giao -> Hoàn tất).<br>- Gửi yêu cầu hủy đơn hàng hợp lệ. |

---

## B./ Xác định các quy trình nghiệp vụ chính

| STT | Quy trình nghiệp vụ | Đối tượng thực hiện | Microservices liên quan |
| :---: | :--- | :--- | :--- |
| **1** | Quản lý danh mục và thông tin sản phẩm | Admin | **Product Service** |
| **2** | Tìm kiếm, lọc theo giá và xem sản phẩm nổi bật | Client | **Product Service** |
| **3** | Đánh giá sao và gửi bình luận sản phẩm *(Mới)* | Client | **Product Service** |
| **4** | Thêm sản phẩm vào giỏ hàng | Client | **Order Service**, **Product Service** |
| **5** | Tạo mã giảm giá Voucher *(Mới)* | Admin | **Order Service** |
| **6** | Áp dụng Voucher và Đặt hàng (Checkout) | Client | **Order Service**, **Product Service**, **Inventory Service** |
| **7** | Kiểm tra và tạm giữ tồn kho khi đặt hàng | Hệ thống tự động | **Inventory Service**, **Order Service** |
| **8** | Tiếp nhận, xác nhận và cập nhật lịch sử trạng thái đơn *(Mới)* | Admin | **Order Service**, **Inventory Service** |
| **9** | Tra cứu hành trình lịch sử trạng thái đơn hàng *(Mới)* | Client / Admin | **Order Service** |
| **10** | Thanh toán đơn hàng và xác nhận giao dịch | Client / Cổng thanh toán | **Payment Service**, **Order Service** |
| **11** | Hủy đơn hàng và hoàn lại hàng tồn kho | Admin / Client | **Order Service**, **Inventory Service**, **Payment Service** |
| **12** | Quản lý hồ sơ khách hàng | Client / Admin | **Customer Service** |
| **13** | Nhập kho và kiểm kê số lượng sản phẩm | Admin (Thủ kho) | **Inventory Service**, **Product Service** |
| **14** | Thống kê doanh số và báo cáo bán hàng | Admin | **Order Service**, **Payment Service** |

---

## C./ Xác định các Business Microservices sẽ xây dựng
*(Tối thiểu 03 Microservices, khuyến khích 4–6 Services)*

| STT | Tên Service | Cổng (Port) / CSDL | Chức năng phụ trách (Bao gồm tính năng mở rộng) | Service cần giao tiếp |
| :---: | :--- | :---: | :--- | :--- |
| **1** | **Product Service** *(Đã xây dựng Lab 02)* | **Port 8081**<br>MySQL (`product_db`) | - Quản lý `Category`, `Brand`, `Product`, `ProductImage`.<br>- **Mở rộng**: Quản lý đánh giá nhận xét `Review` (rating 1-5 sao), lọc theo khoảng giá, sản phẩm nổi bật `isFeatured`, đếm lượt xem `viewCount`. | **Order Service**, **Inventory Service** |
| **2** | **Order Service** *(Đã xây dựng Lab 02)* | **Port 8082**<br>SQL Server / MySQL (`order_db`) | - Quản lý `Cart`, `CartItem`, `Order`, `OrderItem`.<br>- **Mở rộng**: Quản lý mã giảm giá `Voucher` (áp dụng voucher, tính chiết khấu), ghi nhận lịch sử chuyển trạng thái `OrderStatusHistory`. | **Product Service**, **Customer Service**, **Inventory Service**, **Payment Service** |
| **3** | **Customer Service** | **Port 8083**<br>MySQL (`customer_db`) | Quản lý hồ sơ khách hàng (`Customer`), danh sách địa chỉ giao nhận (`Address`), thông tin tài khoản và hạng thành viên. | **Order Service** |
| **4** | **Inventory Service** | **Port 8084**<br>MySQL (`inventory_db`) | Quản lý số lượng tồn kho theo sản phẩm (`Stock`), phiếu nhập kho (`StockIn`), khóa giữ hàng khi tạo đơn (`Hold`), hoàn kho khi hủy đơn. | **Product Service**, **Order Service** |
| **5** | **Payment Service** | **Port 8085**<br>MySQL (`payment_db`) | Quản lý phương thức thanh toán (`PaymentMethod`), ghi nhận giao dịch thanh toán (`PaymentTransaction`), xác nhận thanh toán thành công, hoàn tiền. | **Order Service** |
| **6** | **Employee Service** | **Port 8086**<br>SQL Server (`employee_db`) | Quản lý thông tin nhân viên (`Employee`), phân quyền tài khoản quản trị (`Role`, `Permission`) cho các phân hệ backend. | Độc lập / API Gateway |

---

## D./ Mô tả chi tiết 02 Quy trình nghiệp vụ có sự giao tiếp giữa các Microservices

### Quy trình 1: Quy trình Đặt hàng trực tuyến kèm Mã giảm giá Voucher (Checkout Flow)
1. **Bước 1**: Khách hàng nhấn "Đặt hàng" trên Client, gửi yêu cầu tới **Order Service** kèm thông tin người nhận, danh sách sản phẩm và mã voucher (nếu có).
2. **Bước 2**: **Order Service** gọi sang **Product Service** để xác thực các sản phẩm có đang mở bán hay không và lấy chính xác đơn giá hiện tại.
3. **Bước 3**: **Order Service** kiểm tra mã Voucher (nếu có): xác thực hạn dùng, giá trị đơn tối thiểu và số lượt dùng còn lại; tự động tính số tiền giảm giá (`discountAmount`) và số tiền thực thu (`finalAmount`).
4. **Bước 4**: **Order Service** gửi yêu cầu sang **Inventory Service** để kiểm tra lượng tồn kho thực tế:
   - Nếu đủ hàng: **Inventory Service** thực hiện giữ hàng (Hold Stock) tạm thời và trả về kết quả thành công.
   - Nếu không đủ hàng: Báo lỗi và hủy tiến trình đặt hàng.
5. **Bước 5**: **Order Service** lưu đơn hàng với trạng thái `PENDING`, tự động sinh mã đơn hàng duy nhất (`ORD-XXXXXXXX`), đồng thời tự động ghi nhận một dòng nhật ký vào bảng lịch sử hành trình đơn (`OrderStatusHistory`).
6. **Bước 6**: **Order Service** phản hồi thông tin đơn hàng đã tạo thành công về phía Client.

---

### Quy trình 2: Quy trình Hủy đơn hàng, Hoàn trả tồn kho và Hoàn tiền (Order Cancellation Flow)
1. **Bước 1**: Khách hàng hoặc Admin gửi yêu cầu hủy đơn hàng tới **Order Service** qua `PATCH /api/orders/{id}/status?status=CANCELLED&note=Khách hàng đổi ý`.
2. **Bước 2**: **Order Service** kiểm tra điều kiện hủy (chỉ cho phép hủy nếu đơn hàng ở trạng thái `PENDING` hoặc `PROCESSING`, chưa bàn giao bên giao hàng).
3. **Bước 3**: **Order Service** cập nhật trạng thái đơn thành `CANCELLED`, đồng thời ghi một dòng nhật ký chuyển trạng thái vào `OrderStatusHistory`.
4. **Bước 4**: **Order Service** gửi tín hiệu sang **Inventory Service** thông báo danh sách sản phẩm và số lượng cần hoàn lại kho.
5. **Bước 5**: **Inventory Service** tiến hành mở khóa giữ hàng và tăng lại lượng tồn khả dụng cho các sản phẩm liên quan.
6. **Bước 6**: Nếu đơn hàng trước đó đã được thanh toán trực tuyến, **Order Service** gửi yêu cầu sang **Payment Service** để thực hiện lệnh hoàn tiền (Refund) cho khách hàng.
