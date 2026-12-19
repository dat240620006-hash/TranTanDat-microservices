import { Link, NavLink, Outlet } from "react-router-dom";
import { getCurrentUser } from "../services/authService";

export default function AdminLayout() {
  const currentUser = getCurrentUser();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-title">
          ⚙️ ShopOnline Admin
          <div style={{ fontSize: "0.78rem", color: "#9ca3af", marginTop: 4, fontWeight: 400 }}>
            👤 {currentUser.fullName} ({currentUser.role})
          </div>
        </div>
        <NavLink to="/admin" end className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          📊 Dashboard
        </NavLink>
        <NavLink to="/admin/categories" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          📁 Loại sản phẩm
        </NavLink>
        <NavLink to="/admin/brands" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          🏷️ Thương hiệu
        </NavLink>
        <NavLink to="/admin/products" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          📦 Quản lý sản phẩm
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          🧾 Quản lý đơn hàng
        </NavLink>
        <NavLink to="/admin/customers" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          👥 Quản lý khách hàng
        </NavLink>
        <NavLink to="/admin/payments" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          💳 Quản lý thanh toán
        </NavLink>
        <NavLink to="/admin/vouchers" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          🎟️ Quản lý Voucher
        </NavLink>
        <NavLink to="/admin/reviews" className={({ isActive }) => `admin-nav-item ${isActive ? "active" : ""}`}>
          ⭐ Quản lý Đánh giá
        </NavLink>

        <div style={{ marginTop: "auto", paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <Link to="/" className="admin-nav-item" style={{ display: "block" }}>
            🏠 Về trang khách hàng
          </Link>
        </div>
      </aside>

      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
