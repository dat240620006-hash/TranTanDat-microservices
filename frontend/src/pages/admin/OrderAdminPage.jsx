import { useEffect, useState } from "react";
import { orderService } from "../../services/orderService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency } from "../../context/CartContext";

const STATUSES = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function OrderAdminPage() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  async function loadOrders() {
    try {
      setOrders(await orderService.getAll());
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleStatusChange(orderId, newStatus) {
    setError("");
    setSuccess("");
    try {
      await orderService.updateStatus(orderId, newStatus, `Admin chuyển trạng thái sang ${newStatus}`);
      setSuccess(`Đã cập nhật đơn #${orderId} sang trạng thái ${newStatus}`);
      loadOrders();
      if (selectedOrder?.id === orderId) {
        viewDetail(orderId);
      }
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function viewDetail(orderId) {
    try {
      const [detail, hist] = await Promise.all([
        orderService.getById(orderId),
        orderService.getHistory(orderId),
      ]);
      setSelectedOrder(detail);
      setHistory(hist);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa đơn hàng này?")) return;
    try {
      await orderService.delete(id);
      setSuccess("Đã xóa đơn hàng!");
      if (selectedOrder?.id === id) setSelectedOrder(null);
      loadOrders();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>🧾 Quản lý Đơn hàng</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card table-wrap" style={{ marginBottom: 24 }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Mã đơn</th>
              <th>Khách hàng</th>
              <th>Tổng thanh toán</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "var(--muted)" }}>
                  Chưa có đơn hàng nào.
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td><strong>{o.orderCode}</strong></td>
                  <td>
                    <div>{o.customerName}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--muted)" }}>{o.customerPhone}</div>
                  </td>
                  <td style={{ color: "var(--danger)", fontWeight: 700 }}>
                    {formatCurrency(o.finalAmount ?? o.totalAmount)}
                  </td>
                  <td>
                    <select
                      className="form-control"
                      style={{ padding: "4px 8px", fontSize: "0.84rem" }}
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    >
                      {STATUSES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => viewDetail(o.id)}>
                        Chi tiết
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(o.id)}>
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 10 }}>
            Chi tiết đơn hàng {selectedOrder.orderCode} ({selectedOrder.status})
          </h3>
          <p><strong>Người nhận:</strong> {selectedOrder.customerName} — {selectedOrder.customerPhone}</p>
          <p><strong>Địa chỉ:</strong> {selectedOrder.shippingAddress}</p>
          <p style={{ marginBottom: 12 }}>
            <strong>Tổng tiền hàng:</strong> {formatCurrency(selectedOrder.totalAmount)} |{" "}
            <strong>Giảm giá:</strong> {formatCurrency(selectedOrder.discountAmount)} |{" "}
            <strong>Thực thu:</strong>{" "}
            <span style={{ color: "var(--danger)", fontWeight: 700 }}>
              {formatCurrency(selectedOrder.finalAmount ?? selectedOrder.totalAmount)}
            </span>
          </p>

          <h4 style={{ marginBottom: 8 }}>Danh sách sản phẩm:</h4>
          <ul style={{ paddingLeft: 20, marginBottom: 16 }}>
            {selectedOrder.items?.map((item) => (
              <li key={item.id}>
                {item.productName} — SL: {item.quantity} × {formatCurrency(item.unitPrice)} ={" "}
                <strong>{formatCurrency(item.totalPrice)}</strong>
              </li>
            ))}
          </ul>

          <h4 style={{ marginBottom: 8 }}>Lịch sử trạng thái:</h4>
          {history.map((h) => (
            <div key={h.id} style={{ fontSize: "0.88rem", padding: "6px 0", borderBottom: "1px dashed var(--border)" }}>
              <strong>{h.previousStatus ? `${h.previousStatus} → ${h.newStatus}` : h.newStatus}</strong>: {h.note}{" "}
              <span style={{ color: "var(--muted)" }}>
                ({new Date(h.updatedAt).toLocaleString("vi-VN")})
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
