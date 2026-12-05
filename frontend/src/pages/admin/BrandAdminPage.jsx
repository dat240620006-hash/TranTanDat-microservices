import { useEffect, useState } from "react";
import { brandService } from "../../services/brandService";
import { extractErrorMessage } from "../../services/api";

export default function BrandAdminPage() {
  const [brands, setBrands] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadBrands();
  }, []);

  async function loadBrands() {
    try {
      setBrands(await brandService.getAll());
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      if (editingId) {
        await brandService.update(editingId, { name, description });
        setSuccess("Cập nhật thương hiệu thành công!");
      } else {
        await brandService.create({ name, description });
        setSuccess("Thêm thương hiệu mới thành công!");
      }
      resetForm();
      loadBrands();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function handleEdit(b) {
    setEditingId(b.id);
    setName(b.name);
    setDescription(b.description || "");
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa thương hiệu này?")) return;
    try {
      await brandService.delete(id);
      setSuccess("Đã xóa thương hiệu!");
      loadBrands();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function resetForm() {
    setEditingId(null);
    setName("");
    setDescription("");
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>🏷️ Quản lý Thương hiệu</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>{editingId ? "Cập nhật thương hiệu" : "Thêm thương hiệu mới"}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 14 }}>
            <div className="form-group">
              <label>Tên thương hiệu (*)</label>
              <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Mô tả</label>
              <input type="text" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button type="submit" className="btn btn-primary">
              {editingId ? "Lưu cập nhật" : "Thêm mới"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={resetForm}>
                Hủy sửa
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên thương hiệu</th>
              <th>Mô tả</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td><strong>{b.name}</strong></td>
                <td>{b.description}</td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEdit(b)}>Sửa</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(b.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
