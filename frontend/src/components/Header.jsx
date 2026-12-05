import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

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

        <Link to="/cart" className="cart-btn">
          <span>🛍️ Giỏ hàng</span>
          <span className="badge-count">{totalItems}</span>
        </Link>
      </div>
    </header>
  );
}
