import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCurrentUser, switchMockUser } from "../services/authService";

export default function Header() {
  const { totalItems } = useCart();
  const [user, setUser] = useState(() => getCurrentUser());

  const handleRoleChange = (e) => {
    const updated = switchMockUser(e.target.value);
    setUser(updated);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <span>🛒</span>
          <span>ShopOnline</span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Trang chủ
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Sản phẩm
          </NavLink>
          <NavLink to="/orders/track" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Tra cứu đơn
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Quản trị (Admin)
          </NavLink>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <select
            aria-label="Tài khoản giả lập (Mock Auth)"
            value={user.role === "Admin" ? "admin" : "customer"}
            onChange={handleRoleChange}
            style={{
              background: "rgba(255,255,255,0.14)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.28)",
              borderRadius: 8,
              padding: "6px 10px",
              fontSize: "0.84rem",
              cursor: "pointer",
            }}
          >
            <option value="customer" style={{ color: "#111" }}>👤 Trần Tấn Đạt (Customer)</option>
            <option value="admin" style={{ color: "#111" }}>🛡️ Quản trị viên (Admin)</option>
          </select>

          <Link to="/cart" className="cart-btn">
            <span>🛍️ Giỏ hàng</span>
            <span className="badge-count">{totalItems}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
