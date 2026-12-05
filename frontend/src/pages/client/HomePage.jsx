import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productService } from "../../services/productService";
import { voucherService } from "../../services/voucherService";
import { extractErrorMessage } from "../../services/api";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard";

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadHomeData() {
      try {
        setLoading(true);
        const [featured, activeVouchers] = await Promise.all([
          productService.getFeatured(),
          voucherService.getActive().catch(() => []),
        ]);
        setFeaturedProducts(featured);
        setVouchers(activeVouchers);
      } catch (err) {
        setError(extractErrorMessage(err, "Không thể tải dữ liệu trang chủ. Vui lòng khởi động các Microservices."));
      } finally {
        setLoading(false);
      }
    }
    loadHomeData();
  }, []);

  return (
    <div>
      <section className="hero">
        <div>
          <h1>Công nghệ chính hãng — Mua sắm siêu tốc</h1>
          <p>
            Hệ thống bán hàng kiến trúc Microservices kết nối trực tiếp Product Service (MySQL) &amp;
            Order Service (SQL Server) qua Spring Boot RestClient.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <Link to="/products" className="btn btn-success">
              🛍️ Mua sắm ngay
            </Link>
            <Link to="/orders/track" className="btn btn-outline">
              🔍 Tra cứu đơn hàng
            </Link>
          </div>
        </div>
        <div style={{ fontSize: "4.5rem" }}>💻📱🎧</div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      {vouchers.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ marginBottom: 14 }}>🎟️ Mã giảm giá đang mở</h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {vouchers.map((v) => (
              <div key={v.id} className="card" style={{ padding: "12px 16px", minWidth: 240, borderLeft: "4px solid var(--accent)" }}>
                <div style={{ fontWeight: 700, color: "var(--primary)" }}>{v.code}</div>
                <div style={{ fontSize: "0.86rem", color: "var(--muted)" }}>{v.description}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h2>⭐ Sản phẩm nổi bật</h2>
          <Link to="/products" className="btn btn-outline btn-sm">
            Xem tất cả →
          </Link>
        </div>

        {loading ? (
          <p>⏳ Đang tải sản phẩm...</p>
        ) : featuredProducts.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Chưa có sản phẩm nổi bật.</p>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
