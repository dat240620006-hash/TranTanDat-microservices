import { useState } from "react";
import { orderService } from "../../services/orderService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency } from "../../context/CartContext";

export default function OrderTrackingPage() {
  const [orderCode, setOrderCode] = useState("");
  const [order, setOrder] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleTrack(e) {
    e.preventDefault();
    if (!orderCode.trim()) return;
    try {
      setLoading(true);
      setError("");
      setOrder(null);
      setHistory([]);
      const found = await orderService.getByCode(orderCode.trim());
      setOrder(found);
      const hist = await orderService.getHistory(found.id);
      setHistory(hist);
    } catch (err) {
      setError(extractErrorMessage(err, "Không tìm thấy đơn hàng!"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 780, margin: "0 auto" }}>
      <h1 style={{ marginBottom: 16 }}>🔍 Tra cứu hành trình đơn hàng</h1>

      <form onSubmit={handleTrack} className="filter-bar">
        <input
          type="text"
          className="form-control"
          style={{ flex: 1 }}
          placeholder="Nhập mã đơn hàng (VD: ORD-A1B2C3D4)"
          value={orderCode}
          onChange={(e) => setOrderCode(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Đang tìm..." : "Tra cứu"}
        </button>
      </form>

      {error && <div className="error-banner">{error}</div>}

      {order && (
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div>
              <h2>Đơn hàng {order.orderCode}</h2>
              <div style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                Khách hàng: {order.customerName} ({order.customerPhone}) — {order.shippingAddress}
              </div>
            </div>
            <span className={`status-pill status-${order.status}`}>{order.status}</span>
          </div>

          <p style={{ marginBottom: 16 }}>
            Tổng thanh toán:{" "}
            <strong style={{ color: "var(--danger)", fontSize: "1.1rem" }}>
              {formatCurrency(order.finalAmount ?? order.totalAmount)}
            </strong>
          </p>

          <h3 style={{ marginBottom: 10 }}>📜 Lịch sử trạng thái (Order Timeline)</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {history.map((h) => (
              <div key={h.id} style={{ padding: 12, background: "#f9fafb", borderRadius: 8, borderLeft: "4px solid var(--primary)" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>{h.previousStatus ? `${h.previousStatus} → ${h.newStatus}` : h.newStatus}</strong>
                  <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>
                    {new Date(h.updatedAt).toLocaleString("vi-VN")}
                  </span>
                </div>
                <div style={{ fontSize: "0.9rem", color: "#374151" }}>{h.note}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
