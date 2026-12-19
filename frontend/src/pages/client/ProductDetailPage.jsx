import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { productService } from "../../services/productService";
import { reviewService } from "../../services/reviewService";
import { extractErrorMessage } from "../../services/api";
import { formatCurrency, useCart } from "../../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [summary, setSummary] = useState({ totalReviews: 0, averageRating: 0 });
  const [qty, setQty] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [reviewMsg, setReviewMsg] = useState("");
  const { addToCart } = useCart();

  useEffect(() => {
    loadDetail();
  }, [id]);

  async function loadDetail() {
    try {
      setError("");
      const data = await productService.incrementView(id).catch(() => productService.getById(id));
      setProduct(data);
      const [revList, revSummary] = await Promise.all([
        reviewService.getByProduct(id),
        reviewService.getSummary(id),
      ]);
      setReviews(revList);
      setSummary(revSummary);
    } catch (err) {
      setError(extractErrorMessage(err, "Không thể tải chi tiết sản phẩm!"));
    }
  }

  async function handleReviewSubmit(e) {
    e.preventDefault();
    setReviewMsg("");
    try {
      await reviewService.create({
        customerName,
        rating: Number(rating),
        comment,
        productId: Number(id),
      });
      setCustomerName("");
      setComment("");
      setRating(5);
      setReviewMsg("Cảm ơn bạn đã gửi đánh giá!");
      const [revList, revSummary] = await Promise.all([
        reviewService.getByProduct(id),
        reviewService.getSummary(id),
      ]);
      setReviews(revList);
      setSummary(revSummary);
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  if (error && !product) {
    return (
      <div className="error-banner">
        {error} — <Link to="/products">Quay lại danh sách</Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="card" style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>
        ⏳ Đang tải thông tin sản phẩm...
      </div>
    );
  }

  const stock = product.quantity ?? 0;

  return (
    <div>
      <Link to="/products" className="btn btn-outline btn-sm" style={{ marginBottom: 18 }}>
        ← Quay lại cửa hàng
      </Link>

      <div className="card detail-grid">
        <div className="detail-img-stage">
          <img
            src={product.imageUrl || "https://via.placeholder.com/500x400?text=TechStore"}
            alt={product.name}
          />
          {product.isFeatured && <span className="featured-badge">🔥 Sản phẩm nổi bật</span>}
        </div>

        <div className="detail-info">
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span className="product-cat-tag">{product.categoryName || "Công nghệ"}</span>
            <span className="badge" style={{ background: "#f1f5f9", color: "#334155" }}>
              {product.brandName || "Chính hãng"}
            </span>
          </div>

          <h1 className="detail-title">{product.name}</h1>

          <div className="detail-stats">
            <span>⭐ <strong>{summary.averageRating || 5}</strong> / 5 ({summary.totalReviews} đánh giá)</span>
            <span>👁️ {product.viewCount ?? 0} lượt xem</span>
            <span>
              📦 Tồn kho:{" "}
              <strong style={{ color: stock > 0 ? "var(--accent-dark)" : "var(--danger)" }}>
                {stock > 0 ? `${stock} sản phẩm` : "Hết hàng"}
              </strong>
            </span>
          </div>

          <div className="detail-price-box">
            <div className="detail-price">{formatCurrency(product.price)}</div>
            <div className="detail-price-note">Đã bao gồm VAT • Hỗ trợ trả góp 0%</div>
          </div>

          <p className="detail-desc">
            {product.description || "Sản phẩm chính hãng nguyên seal, đầy đủ phụ kiện và bảo hành toàn quốc."}
          </p>

          <div className="detail-perks">
            <div>✅ Bảo hành chính hãng 12 tháng</div>
            <div>🚚 Giao nhanh 2h miễn phí nội thành</div>
            <div>🔄 Lỗi 1 đổi 1 trong 30 ngày đầu</div>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: "auto", paddingTop: 14 }}>
            <div className="qty-stepper" style={{ height: 44 }}>
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={stock === 0 || qty <= 1}
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(stock || 99, q + 1))}
                disabled={stock === 0 || qty >= (stock || 99)}
              >
                +
              </button>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              style={{ flex: 1 }}
              disabled={stock === 0}
              onClick={() => addToCart(product, qty)}
            >
              {stock === 0 ? "Tạm hết hàng" : "🛒 Thêm vào giỏ hàng"}
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="card" style={{ padding: 28 }}>
        <h2 className="section-title" style={{ marginBottom: 18 }}>
          ⭐ Đánh giá &amp; Nhận xét ({summary.totalReviews})
        </h2>
        {reviewMsg && <div className="success-banner">{reviewMsg}</div>}
        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleReviewSubmit} style={{ marginBottom: 26, paddingBottom: 22, borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 190px", gap: 12 }}>
            <div className="form-group">
              <label>Tên của bạn</label>
              <input
                type="text"
                className="form-control"
                placeholder="VD: Trần Tấn Đạt"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Đánh giá</label>
              <select className="form-control" value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">5 ⭐ - Tuyệt vời</option>
                <option value="4">4 ⭐ - Rất tốt</option>
                <option value="3">3 ⭐ - Bình thường</option>
                <option value="2">2 ⭐ - Kém</option>
                <option value="1">1 ⭐ - Rất tệ</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Nhận xét chi tiết</label>
            <textarea
              rows="2"
              className="form-control"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ trải nghiệm thực tế của bạn về sản phẩm..."
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Gửi đánh giá
          </button>
        </form>

        {reviews.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Chưa có đánh giá nào. Hãy là người đầu tiên nhận xét sản phẩm này!</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {reviews.map((r) => (
              <div key={r.id} className="review-item">
                <div className="review-avatar">
                  {(r.customerName || "K").trim().charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <strong>{r.customerName}</strong>
                    <span>{"⭐".repeat(r.rating)}</span>
                  </div>
                  <p style={{ fontSize: "0.92rem", color: "#334155" }}>{r.comment}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
