import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../context/CartContext";

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const stock = product.quantity ?? 0;
  const stockClass = stock === 0 ? "stock-out" : stock <= 5 ? "stock-low" : "stock-ok";
  const stockLabel = stock === 0 ? "Hết hàng" : stock <= 5 ? `Còn ${stock}` : `Kho: ${stock}`;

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
        {product.isFeatured && <span className="featured-badge">⭐ Nổi bật</span>}
        <span className={`stock-badge ${stockClass}`}>{stockLabel}</span>
      </Link>

      <div className="product-body">
        <div className="product-tags">
          <span className="product-cat-tag">
            {product.brandName || product.categoryName || "Chính hãng"}
          </span>
          <span className="product-views">👁️ {product.viewCount ?? 0}</span>
        </div>

        <Link to={`/products/${product.id}`} className="product-title" title={product.name}>
          {product.name}
        </Link>

        <div className="product-price">{formatCurrency(product.price)}</div>

        <div className="qty-row">
          <input
            type="number"
            min="1"
            max={stock || 99}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="qty-input"
            aria-label="Số lượng"
          />
          <button
            type="button"
            className={`btn ${added ? "btn-success" : "btn-primary"}`}
            style={{ flex: 1, padding: "9px 12px", fontSize: "0.85rem" }}
            disabled={stock === 0}
            onClick={handleAdd}
          >
            {stock === 0 ? "Hết hàng" : added ? "✓ Đã thêm!" : "🛒 Thêm giỏ"}
          </button>
        </div>
      </div>
    </div>
  );
}
