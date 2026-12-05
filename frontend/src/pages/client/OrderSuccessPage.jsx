import { Link, useLocation } from "react-router-dom";
import { formatCurrency } from "../../context/CartContext";

export default function OrderSuccessPage() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <div className="card" style={{ maxWidth: 650, margin: "24px auto", padding: 32, textAlign: "center" }}>
      <div style={{ fontSize: "3.5rem", marginBottom: 10 }}>🎉</div>
      <h1 style={{ color: "var(--accent)", marginBottom: 8 }}>Đặt hàng thành công!</h1>
      <p style={{ color: "var(--muted)", marginBottom: 24 }}>
        Đơn hàng của bạn đã được Order Service xác nhận giá từ Product Service và lưu vào hệ thống.
      </p>

      {order ? (
        <div style={{ textAlign: "left", background: "#f9fafb", padding: 18, borderRadius: 10, marginBottom: 24 }}>
          <p><strong>Mã đơn hàng:</strong> {order.orderCode} (ID: #{order.id})</p>
          <p><strong>Khách hàng:</strong> {order.customerName} — {order.customerPhone}</p>
          <p><strong>Địa chỉ giao hàng:</strong> {order.shippingAddress}</p>
          <p><strong>Tổng tiền hàng:</strong> {formatCurrency(order.totalAmount)}</p>
          {Number(order.discountAmount) > 0 && (
            <p style={{ color: "var(--accent)" }}>
              <strong>Giảm giá ({order.voucherCode}):</strong> -{formatCurrency(order.discountAmount)}
            </p>
          )}
          <p style={{ fontSize: "1.1rem", marginTop: 6 }}>
            <strong>Thành tiền thanh toán:</strong>{" "}
            <span style={{ color: "var(--danger)", fontWeight: 700 }}>
              {formatCurrency(order.finalAmount ?? order.totalAmount)}
            </span>
          </p>

          {order.items?.length > 0 && (
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
              <strong>Chi tiết sản phẩm:</strong>
              <ul style={{ marginTop: 6, paddingLeft: 20 }}>
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.productName} × {item.quantity} = {formatCurrency(item.totalPrice)}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p style={{ marginBottom: 20 }}>Cảm ơn bạn đã mua hàng tại ShopOnline.</p>
      )}

      <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
        <Link to="/products" className="btn btn-primary">
          Tiếp tục mua sắm
        </Link>
        <Link to="/orders/track" className="btn btn-outline">
          Theo dõi đơn hàng
        </Link>
      </div>
    </div>
  );
}
