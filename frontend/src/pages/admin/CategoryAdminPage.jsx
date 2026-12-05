import { useEffect, useState } from "react";
import { categoryService } from "../../services/categoryService";
import { extractErrorMessage } from "../../services/api";

export default function CategoryAdminPage() {
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      setCategories(await categoryService.getAll());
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
        await categoryService.update(editingId, { name, description });
        setSuccess("Cập nhật danh mục thành công!");
      } else {
        await categoryService.create({ name, description });
        setSuccess("Thêm danh mục mới thành công!");
      }
      resetForm();
      loadCategories();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function handleEdit(cat) {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || "");
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;
    try {
      await categoryService.delete(id);
      setSuccess("Đã xóa danh mục!");
      loadCategories();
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
      <h1 style={{ marginBottom: 18 }}>📁 Quản lý Loại sản phẩm</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>{editingId ? "Cập nhật danh mục" : "Thêm danh mục mới"}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 14 }}>
            <div className="form-group">
              <label>Tên danh mục (*)</label>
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
              <th>Tên danh mục</th>
              <th>Mô tả</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td><strong>{cat.name}</strong></td>
                <td>{cat.description}</td>
                <td style={{ display: "flex", gap: 8 }}>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEdit(cat)}>Sửa</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(cat.id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
