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

  if (!product) return <p>⏳ Đang tải thông tin sản phẩm...</p>;

  return (
    <div>
      <Link to="/products" className="btn btn-outline btn-sm" style={{ marginBottom: 16 }}>
        ← Quay lại danh sách
      </Link>

      <div className="card" style={{ padding: 24, display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 28, marginBottom: 28 }}>
        <img
          src={product.imageUrl || "https://via.placeholder.com/500x400"}
          alt={product.name}
          style={{ width: "100%", borderRadius: 12, maxHeight: 380, objectFit: "cover" }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
            {product.categoryName || "Sản phẩm"} / {product.brandName || "Thương hiệu"}
          </div>
          <h1>{product.name}</h1>
          <div style={{ display: "flex", gap: 16, fontSize: "0.92rem", color: "#4b5563" }}>
            <span>⭐ {summary.averageRating} / 5 ({summary.totalReviews} đánh giá)</span>
            <span>👁️ {product.viewCount ?? 0} lượt xem</span>
            <span>📦 Kho: {product.quantity}</span>
          </div>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--danger)" }}>
            {formatCurrency(product.price)}
          </div>
          <p style={{ color: "#374151" }}>{product.description || "Chưa có mô tả chi tiết."}</p>

          <div style={{ display: "flex", gap: 10, marginTop: "auto", paddingTop: 12 }}>
            <input
              type="number"
              min="1"
              max={product.quantity || 99}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
              className="qty-input"
            />
            <button
              type="button"
              className="btn btn-primary"
              disabled={product.quantity === 0}
              onClick={() => addToCart(product, qty)}
            >
              🛒 Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 24 }}>
        <h2 style={{ marginBottom: 16 }}>⭐ Đánh giá &amp; Nhận xét ({summary.totalReviews})</h2>
        {reviewMsg && <div className="success-banner">{reviewMsg}</div>}
        {error && <div className="error-banner">{error}</div>}

        <form onSubmit={handleReviewSubmit} style={{ marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 160px", gap: 12 }}>
            <div className="form-group">
              <label>Tên của bạn</label>
              <input
                type="text"
                className="form-control"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label>Số sao</label>
              <select className="form-control" value={rating} onChange={(e) => setRating(e.target.value)}>
                <option value="5">5 ⭐ - Tuyệt vời</option>
                <option value="4">4 ⭐ - Tốt</option>
                <option value="3">3 ⭐ - Bình thường</option>
                <option value="2">2 ⭐ - Kém</option>
                <option value="1">1 ⭐ - Rất tệ</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Nhận xét</label>
            <textarea
              rows="2"
              className="form-control"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Chia sẻ trải nghiệm của bạn..."
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Gửi đánh giá
          </button>
        </form>

        {reviews.length === 0 ? (
          <p style={{ color: "var(--muted)" }}>Chưa có đánh giá nào cho sản phẩm này.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {reviews.map((r) => (
              <div key={r.id} style={{ padding: 12, background: "#f9fafb", borderRadius: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <strong>{r.customerName}</strong>
                  <span>{"⭐".repeat(r.rating)}</span>
                </div>
                <p style={{ fontSize: "0.92rem", color: "#374151" }}>{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
