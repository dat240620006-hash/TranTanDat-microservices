import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { productService } from "../../services/productService";
import { categoryService } from "../../services/categoryService";
import { voucherService } from "../../services/voucherService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency, useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard";

const CATEGORY_THEMES = [
  { icon: "📱", bg: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)" },
  { icon: "💻", bg: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)" },
  { icon: "🎧", bg: "linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)" },
  { icon: "⌚", bg: "linear-gradient(135deg, #10b981 0%, #059669 100%)" },
  { icon: "🖥️", bg: "linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)" },
  { icon: "🎮", bg: "linear-gradient(135deg, #ec4899 0%, #e11d48 100%)" },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [vouchers, setVouchers] = useState([]);
  const [copiedCode, setCopiedCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    async function loadHomeData() {
      try {
        setLoading(true);
        const [featured, catList, activeVouchers] = await Promise.all([
          productService.getFeatured(),
          categoryService.getAll().catch(() => []),
          voucherService.getActive().catch(() => []),
        ]);
        setFeaturedProducts(featured);
        setCategories(catList);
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

  const spotlight = featuredProducts[0];

  return (
    <div>
      {/* Flagship Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            Hệ thống 4 Microservices • Spring Boot + RabbitMQ
          </div>
          <h1>
            Nâng tầm trải nghiệm <br />
            <span className="hero-gradient-text">Công nghệ chính hãng</span>
          </h1>
          <p>
            Mua sắm điện thoại, laptop &amp; phụ kiện với tốc độ xử lý tức thì: kiểm tra tồn kho
            thời gian thực, tự động khởi tạo thanh toán và theo dõi hành trình đơn hàng minh bạch.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-success btn-lg">
              🛍️ Mua sắm ngay
            </Link>
            <Link to="/orders/track" className="btn btn-hero-ghost btn-lg">
              🔍 Tra cứu đơn hàng
            </Link>
          </div>

          <div className="hero-metrics">
            <div>
              <strong>4 Services</strong>
              <span>Kiến trúc độc lập</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Chính hãng VN/A</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Xử lý RabbitMQ</span>
            </div>
          </div>
        </div>

        {/* Right Spotlight Showcase */}
        <div className="hero-spotlight-wrap">
          {spotlight ? (
            <div className="hero-spotlight-card">
              <div className="spotlight-top">
                <span className="spotlight-badge">⚡ FLASH DEAL HÔM NAY</span>
                <span className="spotlight-stock">Kho: {spotlight.quantity ?? 0}</span>
              </div>
              <Link to={`/products/${spotlight.id}`} className="spotlight-img-box">
                <img
                  src={spotlight.imageUrl || "https://via.placeholder.com/400x300?text=TechStore"}
                  alt={spotlight.name}
                />
              </Link>
              <div className="spotlight-brand">{spotlight.brandName || "Chính hãng"}</div>
              <Link to={`/products/${spotlight.id}`} className="spotlight-title">
                {spotlight.name}
              </Link>
              <div className="spotlight-bottom">
                <div className="spotlight-price">{formatCurrency(spotlight.price)}</div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={!spotlight.quantity}
                  onClick={() => addToCart(spotlight, 1)}
                >
                  🛒 Mua ngay
                </button>
              </div>
            </div>
          ) : (
            <div className="hero-visual">
              <div className="hero-stat-card">
                <div className="hero-stat-icon">📦</div>
                <div className="hero-stat-title">Product Service</div>
                <div className="hero-stat-sub">Port 8081 • Trừ/hoàn kho</div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon">🧾</div>
                <div className="hero-stat-title">Order Service</div>
                <div className="hero-stat-sub">Port 8082 • RestClient</div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon">👥</div>
                <div className="hero-stat-title">Customer Service</div>
                <div className="hero-stat-sub">Port 8083 • Thành viên</div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-icon">💳</div>
                <div className="hero-stat-title">Payment Service</div>
                <div className="hero-stat-sub">Port 8084 • RabbitMQ</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* USP Strip */}
      <section className="usp-grid">
        <div className="usp-card">
          <div className="usp-icon">🛡️</div>
          <div>
            <div className="usp-title">Bảo hành chính hãng</div>
            <div className="usp-desc">Đổi mới 30 ngày lỗi NSX</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">🚀</div>
          <div>
            <div className="usp-title">Giao hỏa tốc 2 giờ</div>
            <div className="usp-desc">Miễn phí nội thành &gt; 500K</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">💳</div>
          <div>
            <div className="usp-title">Thanh toán linh hoạt</div>
            <div className="usp-desc">COD, VNPAY, MoMo, Trả góp 0%</div>
          </div>
        </div>
        <div className="usp-card">
          <div className="usp-icon">🔄</div>
          <div>
            <div className="usp-title">Đồng bộ tức thì</div>
            <div className="usp-desc">Tự động hoàn kho khi hủy đơn</div>
          </div>
        </div>
      </section>

      {error && <div className="error-banner">{error}</div>}

      {/* Visual Categories Grid */}
      {categories.length > 0 && (
        <section style={{ marginBottom: 38 }}>
          <div className="section-header">
            <div>
              <h2 className="section-title">📂 Danh mục nổi bật</h2>
              <p className="section-subtitle">Chọn nhanh nhóm sản phẩm bạn đang tìm kiếm</p>
            </div>
            <Link to="/products" className="btn btn-outline btn-sm">
              Tất cả danh mục →
            </Link>
          </div>
          <div className="category-grid">
            {categories.map((cat, idx) => {
              const theme = CATEGORY_THEMES[idx % CATEGORY_THEMES.length];
              return (
                <Link key={cat.id} to={`/products?category=${cat.id}`} className="category-card">
                  <div className="category-icon-box" style={{ background: theme.bg }}>
                    {theme.icon}
                  </div>
                  <div>
                    <div className="category-name">{cat.name}</div>
                    <div className="category-sub">Khám phá ngay →</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Vouchers */}
      {vouchers.length > 0 && (
        <section>
          <div className="section-header">
            <div>
              <h2 className="section-title">🎟️ Săn mã giảm giá độc quyền</h2>
              <p className="section-subtitle">Sao chép mã ưu đãi và áp dụng ngay tại giỏ hàng</p>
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
                  className={`btn btn-sm ${copiedCode === v.code ? "btn-success" : "btn-primary"}`}
                  onClick={() => handleCopyVoucher(v.code)}
                >
                  {copiedCode === v.code ? "✓ Đã chép" : "Lưu mã"}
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
            <h2 className="section-title">🔥 Sản phẩm bán chạy &amp; Nổi bật</h2>
            <p className="section-subtitle">Giá tốt nhất thị trường — cập nhật tồn kho trực tiếp từ Product Service</p>
          </div>
          <Link to="/products" className="btn btn-primary btn-sm">
            Xem tất cả →
          </Link>
        </div>

        {loading ? (
          <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
            ⏳ Đang tải sản phẩm từ Product Service...
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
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
