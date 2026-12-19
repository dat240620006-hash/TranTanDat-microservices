import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../context/CartContext";

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const stock = product.quantity ?? 0;
  const stockClass = stock === 0 ? "stock-out" : stock <= 5 ? "stock-low" : "stock-ok";
  const stockLabel = stock === 0 ? "Hết hàng" : stock <= 5 ? `Còn ${stock}` : `Còn hàng (${stock})`;

  function handleAdd() {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1100);
  }

  return (
    <div className="card product-card">
      <Link to={`/products/${product.id}`} className="product-img-wrap">
        <img
          src={product.imageUrl || "https://via.placeholder.com/400x300?text=TechStore"}
          alt={product.name}
        />
        {product.isFeatured && <span className="featured-badge">🔥 HOT</span>}
        <span className={`stock-badge ${stockClass}`}>{stockLabel}</span>
        <div className="product-hover-overlay">
          <span>Xem chi tiết →</span>
        </div>
      </Link>

      <div className="product-body">
        <div className="product-tags">
          <span className="product-cat-tag">
            {product.brandName || product.categoryName || "Chính hãng"}
          </span>
          <span className="product-views">⭐ 5.0 • 👁️ {product.viewCount ?? 0}</span>
        </div>

        <Link to={`/products/${product.id}`} className="product-title" title={product.name}>
          {product.name}
        </Link>

        <div className="product-price-row">
          <div className="product-price">{formatCurrency(product.price)}</div>
          {product.isFeatured && (
            <span className="price-tag-pill">Trả góp 0%</span>
          )}
        </div>

        <div className="qty-row">
          <div className="qty-stepper" aria-label="Chọn số lượng">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={stock === 0 || quantity <= 1}
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(stock || 99, q + 1))}
              disabled={stock === 0 || quantity >= (stock || 99)}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className={`btn ${added ? "btn-success" : "btn-primary"}`}
            style={{ flex: 1, padding: "9px 12px", fontSize: "0.84rem" }}
            disabled={stock === 0}
            onClick={handleAdd}
          >
            {stock === 0 ? "Hết hàng" : added ? "✓ Đã thêm" : "🛒 Thêm giỏ"}
          </button>
        </div>
      </div>
    </div>
  );
}
