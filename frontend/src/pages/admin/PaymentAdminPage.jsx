import { useEffect, useState } from "react";
import { paymentService } from "../../services/paymentService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency } from "../../context/CartContext";

const STATUS_BADGE = {
  PENDING: "⏳ PENDING",
  PAID: "✅ PAID",
  FAILED: "❌ FAILED",
  CANCELLED: "🚫 CANCELLED",
  REFUNDED: "↩️ REFUNDED",
};

export default function PaymentAdminPage() {
  const [payments, setPayments] = useState([]);
  const [orderId, setOrderId] = useState("");
  const [orderCode, setOrderCode] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("COD");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadPayments();
  }, []);

  async function loadPayments() {
    try {
      setPayments(await paymentService.getAll());
    } catch (err) {
      setError(extractErrorMessage(err, "Không thể tải danh sách thanh toán (Port 8084)."));
    }
  }

  async function handleCreate(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await paymentService.create({
        orderId: Number(orderId),
        orderCode: orderCode.trim() || null,
        amount: Number(amount),
        method,
        note: note.trim() || null,
      });
      setOrderId("");
      setOrderCode("");
      setAmount("");
      setNote("");
      setSuccess("Tạo giao dịch thanh toán thành công!");
      loadPayments();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleStatusChange(id, newStatus) {
    setError("");
    setSuccess("");
    try {
      await paymentService.updateStatus(id, newStatus, `Admin cập nhật sang ${newStatus}`);
      setSuccess(`Đã cập nhật trạng thái thanh toán #${id} sang ${newStatus}!`);
      loadPayments();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>💳 Quản lý Thanh toán (Payment Service - 8084)</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>Tạo giao dịch thanh toán thủ công</h3>
        <p style={{ fontSize: "0.9rem", color: "#6b7280", marginBottom: 14 }}>
          💡 Khi khách đặt hàng trên Order Service (8082), giao dịch thanh toán sẽ tự động được tạo qua RabbitMQ (<code>order.created</code>). Bạn cũng có thể tạo thủ công tại đây.
        </p>
        <form onSubmit={handleCreate}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 14 }}>
            <div className="form-group">
              <label>Mã đơn hàng (orderId *)</label>
              <input
                type="number"
                className="form-control"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="VD: 1"
              />
            </div>
            <div className="form-group">
              <label>Order Code</label>
              <input
                type="text"
                className="form-control"
                value={orderCode}
                onChange={(e) => setOrderCode(e.target.value)}
                placeholder="VD: ORD-12345678"
              />
            </div>
            <div className="form-group">
              <label>Số tiền (VNĐ *)</label>
              <input
                type="number"
                className="form-control"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="VD: 500000"
              />
            </div>
            <div className="form-group">
              <label>Phương thức</label>
              <select className="form-control" value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="COD">COD (Tiền mặt)</option>
                <option value="BANK_TRANSFER">BANK_TRANSFER</option>
                <option value="VNPAY">VNPAY</option>
                <option value="MOMO">MOMO</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Ghi chú</label>
            <input
              type="text"
              className="form-control"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ghi chú giao dịch..."
            />
          </div>

          <button type="submit" className="btn btn-primary">Tạo thanh toán</button>
        </form>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Mã giao dịch</th>
              <th>Order ID / Code</th>
              <th>Số tiền</th>
              <th>Phương thức</th>
              <th>Trạng thái</th>
              <th>Ghi chú</th>
              <th>Cập nhật trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td><code>{p.transactionCode}</code></td>
                <td>
                  #{p.orderId} {p.orderCode ? `(${p.orderCode})` : ""}
                </td>
                <td><strong>{formatCurrency(p.amount)}</strong></td>
                <td>{p.method}</td>
                <td>{STATUS_BADGE[p.status] || p.status}</td>
                <td>{p.note || "-"}</td>
                <td style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {p.status === "PENDING" && (
                    <>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => handleStatusChange(p.id, "PAID")}
                      >
                        Xác nhận PAID
                      </button>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => handleStatusChange(p.id, "CANCELLED")}
                      >
                        Hủy
                      </button>
                    </>
                  )}
                  {p.status === "PAID" && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => handleStatusChange(p.id, "REFUNDED")}
                    >
                      Hoàn tiền (REFUNDED)
                    </button>
                  )}
                  {p.status !== "PENDING" && p.status !== "PAID" && (
                    <span style={{ color: "#9ca3af", fontSize: "0.85rem" }}>Đã chốt</span>
                  )}
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: 20 }}>
                  Chưa có giao dịch thanh toán nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
