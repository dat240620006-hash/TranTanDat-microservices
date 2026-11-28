# BÁO CÁO PHÂN TÍCH ĐỀ TÀI - LAB 02
## MÔN HỌC: LẬP TRÌNH WEB 3 – SPRING BOOT & MICROSERVICES

---

### THÔNG TIN SINH VIÊN
- **Họ và tên**: Trần Tấn Đạt
- **Mã số sinh viên (MSSV)**: *[Điền MSSV của bạn]*
- **Số thứ tự (STT)**: *[Điền STT của bạn]*
- **Tên file nộp quy định**: `STT_TranTanDat_MSSV.docx`
- **Tên đề tài**: **XÂY DỰNG HỆ THỐNG QUẢN LÝ BÁN HÀNG THEO KIẾN TRÚC MICROSERVICES**

---

## A./ Xác định các chức năng của hệ thống

> *Lưu ý: Admin và Client là hai nhóm giao diện / nhóm đối tượng người dùng, không phải hai Microservices.*

### 1. Admin – Trang quản trị (Dành cho nhân viên quản trị)
*(Tối thiểu 05 nhóm chức năng quản trị)*

| STT | Nhóm chức năng | Chức năng dự kiến |
| :---: | :--- | :--- |
| **1** | **Quản lý sản phẩm** | - Thêm, sửa, xóa, tìm kiếm danh mục (Category) và thương hiệu (Brand).<br>- Quản lý thông tin chi tiết sản phẩm: tên, mô tả, giá niêm yết, số lượng tồn, hình ảnh đại diện và bộ sưu tập ảnh.<br>- Cập nhật trạng thái kinh doanh (đang bán, ngừng kinh doanh, hết hàng). |
| **2** | **Quản lý đơn hàng** | - Xem danh sách đơn hàng toàn hệ thống với bộ lọc theo trạng thái (Chờ xử lý, Đang đóng gói, Đang giao, Đã giao, Đã hủy).<br>- Xem chi tiết sản phẩm trong từng đơn hàng, thông tin khách hàng và địa chỉ giao hàng.<br>- Phê duyệt đơn, chuyển trạng thái xử lý đơn hàng, hủy đơn theo yêu cầu. |
| **3** | **Quản lý khách hàng** | - Xem danh sách tài khoản khách hàng đã đăng ký.<br>- Tra cứu lịch sử mua hàng, tổng chi tiêu của từng khách hàng.<br>- Khóa / mở khóa tài khoản khách hàng khi có vi phạm. |
| **4** | **Quản lý kho hàng (Inventory)** | - Quản lý số lượng tồn kho thực tế của từng mã sản phẩm.<br>- Lập phiếu nhập kho khi nhập hàng mới từ nhà cung cấp.<br>- Theo dõi lịch sử biến động kho (nhập kho, xuất bán, hoàn trả do hủy đơn).<br>- Cảnh báo sản phẩm sắp hết hàng (dưới ngưỡng tối thiểu). |
| **5** | **Quản lý thanh toán & Doanh thu** | - Quản lý các phương thức thanh toán hỗ trợ (COD, Chuyển khoản, Ví điện tử).<br>- Theo dõi trạng thái các giao dịch thanh toán trực tuyến.<br>- Thống kê doanh thu theo ngày, tuần, tháng, quý và năm.<br>- Xử lý hoàn tiền cho các đơn hàng bị hủy đã thanh toán trước. |
| **6** | **Quản lý nhân viên & Phân quyền** | - Quản lý danh sách nhân viên nội bộ.<br>- Phân quyền truy cập các chức năng theo vai trò: Quản trị viên (Super Admin), Nhân viên bán hàng, Thủ kho, Kế toán. |

---

### 2. Client – Trang khách hàng (Dành cho người tiêu dùng)
*(Tối thiểu 03 nhóm chức năng dành cho khách hàng)*

| STT | Nhóm chức năng | Chức năng dự kiến |
| :---: | :--- | :--- |
| **1** | **Trang chủ & Khám phá sản phẩm** | - Hiển thị banner quảng cáo, chương trình khuyến mãi nổi bật.<br>- Danh sách danh mục sản phẩm trực quan.<br>- Hiển thị khối sản phẩm mới nhất, sản phẩm bán chạy nhất, sản phẩm giảm giá. |
| **2** | **Danh sách & Tìm kiếm sản phẩm** | - Xem danh sách sản phẩm theo danh mục hoặc thương hiệu.<br>- Tìm kiếm sản phẩm theo từ khóa tên hoặc mô tả.<br>- Bộ lọc nâng cao: theo khoảng giá, thương hiệu, đánh giá.<br>- Sắp xếp kết quả theo: Giá tăng dần, Giá giảm dần, Mới nhất, Phổ biến nhất. |
| **3** | **Chi tiết sản phẩm** | - Xem chi tiết thông số kỹ thuật, mô tả chi tiết sản phẩm.<br>- Xem thư viện ảnh chất lượng cao.<br>- Xem tình trạng còn hàng và giá bán thực tế.<br>- Chọn số lượng và thêm vào giỏ hàng hoặc mua ngay. |
| **4** | **Quản lý giỏ hàng** | - Thêm sản phẩm vào giỏ hàng cá nhân.<br>- Điều chỉnh số lượng sản phẩm trực tiếp trên giao diện giỏ hàng.<br>- Xóa sản phẩm khỏi giỏ hàng.<br>- Tự động tính toán tổng số tiền tạm tính. |
| **5** | **Đặt hàng & Thanh toán (Checkout)** | - Nhập hoặc lựa chọn địa chỉ giao nhận hàng có sẵn.<br>- Nhập số điện thoại liên hệ và ghi chú giao hàng.<br>- Lựa chọn phương thức thanh toán (Thanh toán khi nhận hàng - COD, Chuyển khoản).<br>- Xác nhận đặt hàng và nhận mã tra cứu đơn hàng duy nhất. |
| **6** | **Tài khoản cá nhân & Theo dõi đơn hàng** | - Đăng ký tài khoản mới, đăng nhập hệ thống.<br>- Cập nhật thông tin cá nhân (họ tên, email, số điện thoại, sổ địa chỉ).<br>- Xem lại lịch sử các đơn hàng đã đặt.<br>- Tra cứu hành trình và trạng thái xử lý đơn hàng theo thời gian thực.<br>- Gửi yêu cầu hủy đơn hàng khi đơn chưa được chuyển sang giao hàng. |

---

## B./ Xác định các quy trình nghiệp vụ chính

| STT | Quy trình nghiệp vụ | Đối tượng thực hiện | Microservices liên quan |
| :---: | :--- | :--- | :--- |
| **1** | Quản lý danh mục và thông tin sản phẩm | Admin | **Product Service** |
| **2** | Tìm kiếm, xem chi tiết sản phẩm | Client | **Product Service** |
| **3** | Thêm sản phẩm vào giỏ hàng | Client | **Order Service**, **Product Service** |
| **4** | Đặt hàng và tạo đơn hàng (Checkout) | Client | **Order Service**, **Product Service**, **Inventory Service**, **Customer Service** |
| **5** | Kiểm tra và tạm giữ tồn kho khi đặt hàng | Hệ thống tự động | **Inventory Service**, **Order Service** |
| **6** | Tiếp nhận, xác nhận và duyệt đơn hàng | Admin | **Order Service**, **Inventory Service** |
| **7** | Thanh toán đơn hàng và xác nhận giao dịch | Client / Cổng thanh toán | **Payment Service**, **Order Service** |
| **8** | Hủy đơn hàng và hoàn lại hàng tồn kho | Admin / Client | **Order Service**, **Inventory Service**, **Payment Service** |
| **9** | Đăng ký tài khoản và cập nhật địa chỉ giao hàng | Client | **Customer Service** |
| **10** | Nhập kho và kiểm kê số lượng sản phẩm | Admin (Thủ kho) | **Inventory Service**, **Product Service** |
| **11** | Thống kê doanh số và báo cáo bán hàng | Admin | **Order Service**, **Payment Service** |

---

## C./ Xác định các Business Microservices sẽ xây dựng
*(Tối thiểu 03 Microservices, khuyến khích 4–6 Services)*

| STT | Tên Service | Cổng (Port) / CSDL | Chức năng phụ trách | Service cần giao tiếp |
| :---: | :--- | :---: | :--- | :--- |
| **1** | **Product Service** *(Đã xây dựng Lab 02)* | **Port 8081**<br>MySQL (`product_db`) | Quản lý danh mục loại sản phẩm (`Category`), thương hiệu (`Brand`), thông tin chi tiết sản phẩm (`Product`), hình ảnh mô tả (`ProductImage`). | **Order Service**, **Inventory Service** |
| **2** | **Order Service** *(Đã xây dựng Lab 02)* | **Port 8082**<br>SQL Server / MySQL (`order_db`) | Quản lý giỏ hàng (`Cart`, `CartItem`), thông tin đơn đặt hàng (`Order`), chi tiết từng món đặt (`OrderItem`), vòng đời trạng thái đơn hàng. | **Product Service**, **Customer Service**, **Inventory Service**, **Payment Service** |
| **3** | **Customer Service** | **Port 8083**<br>MySQL (`customer_db`) | Quản lý hồ sơ khách hàng (`Customer`), danh sách địa chỉ giao nhận (`Address`), thông tin tài khoản và hạng thành viên. | **Order Service** |
| **4** | **Inventory Service** | **Port 8084**<br>MySQL (`inventory_db`) | Quản lý số lượng tồn kho theo sản phẩm (`Stock`), phiếu nhập kho (`StockIn`), khóa giữ hàng khi tạo đơn (`Hold`), hoàn kho khi hủy đơn. | **Product Service**, **Order Service** |
| **5** | **Payment Service** | **Port 8085**<br>MySQL (`payment_db`) | Quản lý phương thức thanh toán (`PaymentMethod`), ghi nhận giao dịch thanh toán (`PaymentTransaction`), xác nhận thanh toán thành công, hoàn tiền. | **Order Service** |
| **6** | **Employee Service** | **Port 8086**<br>SQL Server (`employee_db`) | Quản lý thông tin nhân viên (`Employee`), phân quyền tài khoản quản trị (`Role`, `Permission`) cho các phân hệ backend. | Độc lập / API Gateway |

---

## D./ Mô tả chi tiết 02 Quy trình nghiệp vụ có sự giao tiếp giữa các Microservices

### Quy trình 1: Quy trình Đặt hàng trực tuyến (Checkout Flow)
1. **Bước 1**: Khách hàng nhấn "Đặt hàng" trên giao diện Client, gửi `POST /api/orders` tới **Order Service** kèm thông tin người nhận và danh sách các sản phẩm cần mua.
2. **Bước 2**: **Order Service** gọi sang **Product Service** để xác thực các sản phẩm có đang mở bán hay không và lấy chính xác đơn giá hiện tại.
3. **Bước 3**: **Order Service** gửi yêu cầu sang **Inventory Service** để kiểm tra lượng tồn kho thực tế:
   - Nếu đủ hàng: **Inventory Service** thực hiện giữ hàng (Hold Stock) tạm thời và trả về kết quả thành công.
   - Nếu không đủ hàng: Báo lỗi và hủy tiến trình đặt hàng.
4. **Bước 4**: **Order Service** ghi nhận đơn hàng vào cơ sở dữ liệu (`orders`, `order_items`) với trạng thái ban đầu là `PENDING`, đồng thời tự động sinh mã đơn hàng duy nhất (`ORD-XXXXXXXX`).
5. **Bước 5**: **Order Service** phản hồi thông tin đơn hàng đã tạo thành công về phía Client để khách hàng theo dõi.

---

### Quy trình 2: Quy trình Hủy đơn hàng và Hoàn trả tồn kho (Order Cancellation Flow)
1. **Bước 1**: Khách hàng hoặc Admin gửi yêu cầu hủy đơn hàng tới **Order Service** qua `PATCH /api/orders/{id}/status?status=CANCELLED`.
2. **Bước 2**: **Order Service** kiểm tra điều kiện hủy (chỉ cho phép hủy nếu đơn hàng ở trạng thái `PENDING` hoặc `PROCESSING`, chưa bàn giao bên giao hàng).
3. **Bước 3**: **Order Service** cập nhật trạng thái đơn thành `CANCELLED`.
4. **Bước 4**: **Order Service** gửi tín hiệu sang **Inventory Service** thông báo danh sách sản phẩm và số lượng cần hoàn lại kho.
5. **Bước 5**: **Inventory Service** tiến hành mở khóa giữ hàng và tăng lại lượng tồn khả dụng cho các sản phẩm liên quan.
6. **Bước 6**: Nếu đơn hàng trước đó đã được thanh toán trực tuyến, **Order Service** gửi yêu cầu sang **Payment Service** để thực hiện lệnh hoàn tiền (Refund) cho khách hàng.
