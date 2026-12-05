import { useEffect, useState } from "react";
import { voucherService } from "../../services/voucherService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency } from "../../context/CartContext";

export default function VoucherAdminPage() {
  const [vouchers, setVouchers] = useState([]);
  const [code, setCode] = useState("");
  const [description, setDescription] = useState("");
  const [discountPercent, setDiscountPercent] = useState("");
  const [discountAmount, setDiscountAmount] = useState("");
  const [minOrderAmount, setMinOrderAmount] = useState("0");
  const [usageLimit, setUsageLimit] = useState("100");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadVouchers();
  }, []);

  async function loadVouchers() {
    try {
      setVouchers(await voucherService.getAll());
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await voucherService.create({
        code,
        description,
        discountPercent: discountPercent ? Number(discountPercent) : null,
        discountAmount: discountAmount ? Number(discountAmount) : null,
        minOrderAmount: minOrderAmount ? Number(minOrderAmount) : 0,
        usageLimit: usageLimit ? Number(usageLimit) : 100,
        isActive: true,
      });
      setCode("");
      setDescription("");
      setDiscountPercent("");
      setDiscountAmount("");
      setSuccess("Tạo Voucher mới thành công!");
      loadVouchers();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!confirm("Xóa Voucher này?")) return;
    try {
      await voucherService.delete(id);
      setSuccess("Đã xóa Voucher!");
      loadVouchers();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>🎟️ Quản lý Mã giảm giá (Voucher)</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>Tạo Voucher mới</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div className="form-group">
              <label>Mã Code (*)</label>
              <input type="text" className="form-control" value={code} onChange={(e) => setCode(e.target.value)} placeholder="VD: SUMMER20" />
            </div>
            <div className="form-group">
              <label>Giảm theo % (nếu có)</label>
              <input type="number" className="form-control" value={discountPercent} onChange={(e) => setDiscountPercent(e.target.value)} placeholder="VD: 10" />
            </div>
            <div className="form-group">
              <label>Hoặc giảm tiền cố định (VNĐ)</label>
              <input type="number" className="form-control" value={discountAmount} onChange={(e) => setDiscountAmount(e.target.value)} placeholder="VD: 100000" />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 2fr", gap: 14 }}>
            <div className="form-group">
              <label>Đơn tối thiểu</label>
              <input type="number" className="form-control" value={minOrderAmount} onChange={(e) => setMinOrderAmount(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Giới hạn lượt dùng</label>
              <input type="number" className="form-control" value={usageLimit} onChange={(e) => setUsageLimit(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Mô tả</label>
              <input type="text" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </div>

          <button type="submit" className="btn btn-primary">Tạo Voucher</button>
        </form>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Mô tả</th>
              <th>Mức giảm</th>
              <th>Đơn tối thiểu</th>
              <th>Đã dùng / Giới hạn</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {vouchers.map((v) => (
              <tr key={v.id}>
                <td><strong>{v.code}</strong></td>
                <td>{v.description}</td>
                <td>{v.discountPercent ? `${v.discountPercent}%` : formatCurrency(v.discountAmount)}</td>
                <td>{formatCurrency(v.minOrderAmount)}</td>
                <td>{v.usedCount} / {v.usageLimit}</td>
                <td>{v.isActive ? "✅ Hoạt động" : "❌ Ngưng"}</td>
                <td>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(v.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
