import { useEffect, useState } from "react";
import { productService } from "../../services/productService";
import { categoryService } from "../../services/categoryService";
import { brandService } from "../../services/brandService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency } from "../../context/CartContext";

const EMPTY_FORM = {
  name: "",
  description: "",
  price: "",
  quantity: "",
  imageUrl: "",
  isFeatured: false,
  categoryId: "",
  brandId: "",
};

export default function ProductAdminPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    try {
      const [p, c, b] = await Promise.all([
        productService.getAll(),
        categoryService.getAll().catch(() => []),
        brandService.getAll().catch(() => []),
      ]);
      setProducts(p);
      setCategories(c);
      setBrands(b);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const payload = {
      name: form.name,
      description: form.description,
      price: form.price === "" ? null : Number(form.price),
      quantity: form.quantity === "" ? null : Number(form.quantity),
      imageUrl: form.imageUrl,
      isFeatured: Boolean(form.isFeatured),
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      brandId: form.brandId ? Number(form.brandId) : null,
    };

    try {
      if (editingId) {
        await productService.update(editingId, payload);
        setSuccess("Cập nhật sản phẩm thành công!");
      } else {
        await productService.create(payload);
        setSuccess("Thêm sản phẩm mới thành công!");
      }
      resetForm();
      loadAll();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function handleEdit(p) {
    setEditingId(p.id);
    setForm({
      name: p.name || "",
      description: p.description || "",
      price: p.price ?? "",
      quantity: p.quantity ?? "",
      imageUrl: p.imageUrl || "",
      isFeatured: Boolean(p.isFeatured),
      categoryId: p.categoryId || "",
      brandId: p.brandId || "",
    });
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    try {
      await productService.delete(id);
      setSuccess("Đã xóa sản phẩm!");
      loadAll();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  function resetForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>📦 Quản lý Sản phẩm</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <h3 style={{ marginBottom: 14 }}>{editingId ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div className="form-group">
              <label>Tên sản phẩm (*)</label>
              <input
                type="text"
                className="form-control"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Giá bán (VNĐ) (*)</label>
              <input
                type="number"
                className="form-control"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Số lượng tồn (*)</label>
              <input
                type="number"
                className="form-control"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.5fr", gap: 14 }}>
            <div className="form-group">
              <label>Danh mục</label>
              <select
                className="form-control"
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              >
                <option value="">-- Chọn danh mục --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Thương hiệu</label>
              <select
                className="form-control"
                value={form.brandId}
                onChange={(e) => setForm({ ...form, brandId: e.target.value })}
              >
                <option value="">-- Chọn thương hiệu --</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>URL Hình ảnh</label>
              <input
                type="text"
                className="form-control"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>

          <div className="form-group">
            <label>Mô tả sản phẩm</label>
            <textarea
              rows="2"
              className="form-control"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 8 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.92rem" }}>
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              Sản phẩm nổi bật (Featured)
            </label>

            <button type="submit" className="btn btn-primary">
              {editingId ? "Lưu cập nhật" : "Thêm sản phẩm"}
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
              <th>Sản phẩm</th>
              <th>Danh mục / Hãng</th>
              <th>Giá bán</th>
              <th>Kho</th>
              <th>Nổi bật</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <img
                      src={p.imageUrl || "https://via.placeholder.com/48"}
                      alt={p.name}
                      style={{ width: 42, height: 42, borderRadius: 6, objectFit: "cover" }}
                    />
                    <strong>{p.name}</strong>
                  </div>
                </td>
                <td>{p.categoryName || "-"} / {p.brandName || "-"}</td>
                <td style={{ color: "var(--danger)", fontWeight: 700 }}>{formatCurrency(p.price)}</td>
                <td>{p.quantity}</td>
                <td>{p.isFeatured ? "⭐ Có" : "Không"}</td>
                <td>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => handleEdit(p)}>Sửa</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
