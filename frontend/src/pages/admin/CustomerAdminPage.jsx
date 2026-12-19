import { useEffect, useState } from "react";
import { customerService } from "../../services/customerService";
import { extractErrorMessage } from "../../services/api";

const EMPTY_FORM = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  membershipTier: "STANDARD",
  status: "ACTIVE",
};

export default function CustomerAdminPage() {
  const [customers, setCustomers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers(searchKey = "") {
    try {
      const data = searchKey.trim()
        ? await customerService.search(searchKey.trim())
        : await customerService.getAll();
      setCustomers(data);
    } catch (err) {
      setError(extractErrorMessage(err, "Không thể tải danh sách khách hàng (Port 8083)."));
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      if (editingId) {
        await customerService.update(editingId, form);
        setSuccess("Cập nhật khách hàng thành công!");
      } else {
        await customerService.create(form);
        setSuccess("Thêm khách hàng mới thành công!");
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      loadCustomers(keyword);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function handleEdit(c) {
    setEditingId(c.id);
    setForm({
      fullName: c.fullName || "",
      phone: c.phone || "",
      email: c.email || "",
      address: c.address || "",
      membershipTier: c.membershipTier || "STANDARD",
      status: c.status || "ACTIVE",
    });
    setError("");
    setSuccess("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa khách hàng này?")) return;
    setError("");
    setSuccess("");
    try {
      await customerService.delete(id);
      setSuccess("Đã xóa khách hàng!");
      loadCustomers(keyword);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function handleSearch(e) {
    e.preventDefault();
    loadCustomers(keyword);
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>👥 Quản lý Khách hàng (Customer Service - 8083)</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>
          {editingId ? `Cập nhật khách hàng #${editingId}` : "Thêm khách hàng mới"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div className="form-group">
              <label>Họ tên (*)</label>
              <input
                type="text"
                name="fullName"
                className="form-control"
                value={form.fullName}
                onChange={handleChange}
                placeholder="VD: Nguyễn Văn A"
              />
            </div>
            <div className="form-group">
              <label>Số điện thoại (*)</label>
              <input
                type="text"
                name="phone"
                className="form-control"
                value={form.phone}
                onChange={handleChange}
                placeholder="VD: 0909123456"
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={form.email}
                onChange={handleChange}
                placeholder="VD: email@gmail.com"
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 14 }}>
            <div className="form-group">
              <label>Địa chỉ (*)</label>
              <input
                type="text"
                name="address"
                className="form-control"
                value={form.address}
                onChange={handleChange}
                placeholder="VD: 123 Lê Lợi, Q.1, TP.HCM"
              />
            </div>
            <div className="form-group">
              <label>Hạng thành viên</label>
              <select
                name="membershipTier"
                className="form-control"
                value={form.membershipTier}
                onChange={handleChange}
              >
                <option value="STANDARD">STANDARD</option>
                <option value="SILVER">SILVER</option>
                <option value="GOLD">GOLD</option>
                <option value="VIP">VIP</option>
              </select>
            </div>
            <div className="form-group">
              <label>Trạng thái</label>
              <select
                name="status"
                className="form-control"
                value={form.status}
                onChange={handleChange}
              >
                <option value="ACTIVE">ACTIVE</option>
                <option value="INACTIVE">INACTIVE</option>
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? "Lưu cập nhật" : "Thêm khách hàng"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={handleCancelEdit}>
                Hủy
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card" style={{ padding: 16, marginBottom: 16 }}>
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            className="form-control"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm theo họ tên hoặc số điện thoại..."
          />
          <button type="submit" className="btn btn-primary">Tìm kiếm</button>
          {keyword && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setKeyword("");
                loadCustomers("");
              }}
            >
              Xóa lọc
            </button>
          )}
        </form>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Họ tên</th>
              <th>Số điện thoại</th>
              <th>Email</th>
              <th>Địa chỉ</th>
              <th>Hạng</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>#{c.id}</td>
                <td><strong>{c.fullName}</strong></td>
                <td>{c.phone}</td>
                <td>{c.email || "-"}</td>
                <td>{c.address}</td>
                <td>
                  <span className="badge">{c.membershipTier}</span>
                </td>
                <td>{c.status === "ACTIVE" ? "✅ ACTIVE" : "⛔ INACTIVE"}</td>
                <td style={{ display: "flex", gap: 6 }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleEdit(c)}>
                    Sửa
                  </button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id)}>
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: 20 }}>
                  Chưa có khách hàng nào.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
