import { useState } from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../context/CartContext";

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="card product-card">
      <Link to={`/products/${product.id}`} className="product-img-wrap">
        <img
          src={product.imageUrl || "https://via.placeholder.com/400x300?text=No+Image"}
          alt={product.name}
        />
        {product.isFeatured && <span className="featured-badge">⭐ Nổi bật</span>}
      </Link>

      <div className="product-body">
        <div className="product-meta">
          {product.categoryName || "Sản phẩm"} • {product.brandName || "Chính hãng"}
        </div>

        <Link to={`/products/${product.id}`} className="product-title">
          {product.name}
        </Link>

        <div className="product-price">{formatCurrency(product.price)}</div>

        <div className="product-meta">
          Còn lại: <strong>{product.quantity ?? 0}</strong> | 👁️ {product.viewCount ?? 0}
        </div>

        <div className="qty-row">
          <input
            type="number"
            min="1"
            max={product.quantity || 99}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="qty-input"
            aria-label="Số lượng"
          />
          <button
            type="button"
            className="btn btn-primary"
            style={{ flex: 1 }}
            disabled={product.quantity === 0}
            onClick={() => onAddToCart(product, quantity)}
          >
            {product.quantity === 0 ? "Hết hàng" : "🛒 Thêm vào giỏ"}
          </button>
        </div>
      </div>
    </div>
  );
}
