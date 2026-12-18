import { useState } from "react";
import { formatCurrency } from "../context/CartContext";
import { voucherService } from "../services/voucherService";
import { extractErrorMessage } from "../services/api";
import { getCurrentUser } from "../services/authService";

export default function Cart({
  items,
  totalAmount,
  onUpdateQty,
  onRemove,
  onCreateOrder,
  loading,
  errorMessage,
}) {
  const mockUser = getCurrentUser();
  const [customerName, setCustomerName] = useState(mockUser?.fullName || "");
  const [customerPhone, setCustomerPhone] = useState(mockUser?.phone || "");
  const [customerEmail, setCustomerEmail] = useState(mockUser?.email || "");
  const [shippingAddress, setShippingAddress] = useState(mockUser?.address || "");
  const [voucherCode, setVoucherCode] = useState("");
  const [voucherInfo, setVoucherInfo] = useState(null);
  const [voucherError, setVoucherError] = useState("");

  const handleApplyVoucher = async () => {
    setVoucherError("");
    setVoucherInfo(null);
    if (!voucherCode.trim()) return;
    try {
      const res = await voucherService.apply(voucherCode.trim(), totalAmount);
      if (res.valid) {
        setVoucherInfo(res);
      } else {
        setVoucherError(res.message || "Mã giảm giá không hợp lệ");
      }
    } catch (err) {
      setVoucherError(extractErrorMessage(err, "Không thể kiểm tra mã giảm giá"));
    }
  };

  const finalTotal = voucherInfo ? Number(voucherInfo.finalAmount) : totalAmount;

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreateOrder({
      customerName,
      customerPhone,
      customerEmail,
      shippingAddress,
      voucherCode: voucherInfo ? voucherInfo.code : voucherCode.trim() || null,
    });
  };

  return (
    <div className="card cart-panel">
      <h3 style={{ marginBottom: 12 }}>🛒 Giỏ hàng ({items.reduce((s, i) => s + i.quantity, 0)})</h3>

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      {items.length === 0 ? (
        <p style={{ color: "var(--muted)", padding: "16px 0" }}>
          Chưa có sản phẩm nào trong giỏ hàng.
        </p>
      ) : (
        <>
          <div style={{ maxHeight: 280, overflowY: "auto", marginBottom: 14 }}>
            {items.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.imageUrl || "https://via.placeholder.com/80?text=SP"}
                  alt={item.name}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</div>
                  <div style={{ color: "var(--danger)", fontWeight: 700, fontSize: "0.86rem" }}>
                    {formatCurrency(item.price)}
                  </div>
                  <div className="cart-qty-controls">
                    <button type="button" onClick={() => onUpdateQty(item.id, item.quantity - 1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onUpdateQty(item.id, item.quantity + 1)}>
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onRemove(item.id)}
                  title="Xóa"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span>Tạm tính:</span>
              <strong>{formatCurrency(totalAmount)}</strong>
            </div>

            <div style={{ display: "flex", gap: 6, margin: "8px 0" }}>
              <input
                type="text"
                placeholder="Mã Voucher (VD: GIAM100K)"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                className="form-control"
                style={{ flex: 1, padding: "6px 10px" }}
              />
              <button type="button" className="btn btn-outline btn-sm" onClick={handleApplyVoucher}>
                Áp dụng
              </button>
            </div>

            {voucherError && (
              <div style={{ color: "var(--danger)", fontSize: "0.82rem", marginBottom: 6 }}>
                {voucherError}
              </div>
            )}
            {voucherInfo && (
              <div style={{ color: "var(--accent)", fontSize: "0.85rem", marginBottom: 6 }}>
                ✅ Giảm {formatCurrency(voucherInfo.discountAmount)} ({voucherInfo.code})
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.1rem", marginTop: 8 }}>
              <strong>Tổng thanh toán:</strong>
              <strong style={{ color: "var(--danger)" }}>{formatCurrency(finalTotal)}</strong>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Họ tên người nhận</label>
              <input
                type="text"
                className="form-control"
                placeholder="VD: Trần Tấn Đạt"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Số điện thoại</label>
              <input
                type="text"
                className="form-control"
                placeholder="VD: 0987654321"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Email (tuỳ chọn)</label>
              <input
                type="email"
                className="form-control"
                placeholder="email@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>Địa chỉ giao hàng</label>
              <input
                type="text"
                className="form-control"
                placeholder="Số nhà, đường, quận/huyện, TP"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success"
              style={{ width: "100%", padding: "11px" }}
              disabled={loading}
            >
              {loading ? "⏳ Đang xử lý..." : "✅ Đặt hàng ngay"}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
