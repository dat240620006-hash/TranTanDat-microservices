import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCurrentUser, switchMockUser } from "../services/authService";

export default function Header() {
  const { totalItems } = useCart();
  const [user, setUser] = useState(() => getCurrentUser());
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleRoleChange = (e) => {
    const updated = switchMockUser(e.target.value);
    setUser(updated);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
  };

  return (
    <>
      <div className="promo-bar">
        <div className="container promo-bar-inner">
          <span>🔥 Miễn phí giao nhanh toàn quốc cho đơn từ 500.000đ</span>
          <span className="promo-dot">•</span>
          <span>🎟️ Nhập mã <strong>GIAM100K</strong> giảm ngay 100.000đ</span>
          <span className="promo-dot">•</span>
          <span>⚡ Hệ thống 4 Microservices hoạt động 24/7</span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo">
            <span className="brand-icon">⚡</span>
            <span>
              Tech<span style={{ color: "#60a5fa" }}>Store</span>
            </span>
          </Link>

          <form onSubmit={handleSearch} className="nav-search">
            <span className="nav-search-icon">🔍</span>
            <input
              type="text"
              placeholder="Tìm điện thoại, laptop, phụ kiện..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <nav className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Trang chủ
            </NavLink>
            <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Cửa hàng
            </NavLink>
            <NavLink to="/orders/track" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Tra cứu đơn
            </NavLink>
            <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
              Quản trị
            </NavLink>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <select
              aria-label="Tài khoản giả lập (Mock Auth)"
              value={user.role === "Admin" ? "admin" : "customer"}
              onChange={handleRoleChange}
              className="role-select"
            >
              <option value="customer" style={{ color: "#0f172a" }}>👤 Khách hàng</option>
              <option value="admin" style={{ color: "#0f172a" }}>🛡️ Quản trị viên</option>
            </select>

            <Link to="/cart" className="cart-btn">
              <span>🛍️</span>
              <span className="cart-btn-label">Giỏ hàng</span>
              <span className="badge-count">{totalItems}</span>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
