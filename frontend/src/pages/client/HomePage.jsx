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
  const [copiedCode, setCopiedCode] = useState("");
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

  function handleCopyVoucher(code) {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(""), 1500);
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero">
        <div>
          <div className="hero-eyebrow">⚡ 4 Microservices • Spring Boot + RabbitMQ</div>
          <h1>
            Công nghệ chính hãng <br />
            <span className="hero-gradient-text">Mua sắm siêu tốc</span>
          </h1>
          <p>
            Trải nghiệm mua sắm hiện đại với kiến trúc Microservices đồng bộ &amp; bất đồng bộ:
            kiểm tra tồn kho tức thì, tự động tạo thanh toán và cập nhật trạng thái đơn theo thời gian thực.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-success">
              🛍️ Khám phá sản phẩm
            </Link>
            <Link to="/orders/track" className="btn btn-hero-ghost">
              🔍 Tra cứu đơn hàng
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-stat-card">
            <div className="hero-stat-icon">📦</div>
            <div className="hero-stat-title">Product Service</div>
            <div className="hero-stat-sub">Port 8081 • Tự động trừ/hoàn kho</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-icon">🧾</div>
            <div className="hero-stat-title">Order Service</div>
            <div className="hero-stat-sub">Port 8082 • RestClient + Voucher</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-icon">👥</div>
            <div className="hero-stat-title">Customer Service</div>
            <div className="hero-stat-sub">Port 8083 • Hạng thành viên VIP</div>
          </div>
          <div className="hero-stat-card">
            <div className="hero-stat-icon">💳</div>
            <div className="hero-stat-title">Payment Service</div>
            <div className="hero-stat-sub">Port 8084 • Thanh toán RabbitMQ</div>
          </div>
        </div>
      </section>

      {/* USP Features */}
      <section className="usp-grid">
        <div className="usp-card">
          <div className="usp-icon">✅</div>
          <div>
            <div className="usp-title">Chính hãng 100%</div>
            <div className="usp-desc">Bảo hành đầy đủ toàn quốc</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">🚀</div>
          <div>
            <div className="usp-title">Giao hàng siêu tốc</div>
            <div className="usp-desc">Xử lý đơn tức thì 24/7</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">💳</div>
          <div>
            <div className="usp-title">Thanh toán tự động</div>
            <div className="usp-desc">Đồng bộ qua RabbitMQ</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">🔄</div>
          <div>
            <div className="usp-title">Hủy đơn hoàn kho</div>
            <div className="usp-desc">An toàn dữ liệu Idempotency</div>
          </div>
        </div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      {/* Vouchers */}
      {vouchers.length > 0 && (
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">🎟️ Ưu đãi &amp; Mã giảm giá</h2>
              <p className="section-subtitle">Bấm sao chép mã để áp dụng ngay tại bước giỏ hàng</p>
            </div>
          </div>
          <div className="voucher-grid">
            {vouchers.map((v) => (
              <div key={v.id} className="voucher-ticket">
                <div>
                  <div className="voucher-code">{v.code}</div>
                  <div className="voucher-desc">{v.description}</div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${copiedCode === v.code ? "btn-success" : "btn-outline"}`}
                  onClick={() => handleCopyVoucher(v.code)}
                >
                  {copiedCode === v.code ? "✓ Đã chép" : "Sao chép"}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products */}
      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">⭐ Sản phẩm nổi bật</h2>
            <p className="section-subtitle">Những mẫu công nghệ được quan tâm nhiều nhất tại TechStore</p>
          </div>
          <Link to="/products" className="btn btn-outline btn-sm">
            Xem tất cả →
          </Link>
        </div>

        {loading ? (
          <div className="card" style={{ padding: 36, textAlign: "center", color: "var(--muted)" }}>
            ⏳ Đang tải sản phẩm từ Product Service...
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="card" style={{ padding: 36, textAlign: "center", color: "var(--muted)" }}>
            Chưa có sản phẩm nổi bật.
          </div>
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
