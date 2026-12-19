import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { productService } from "../../services/productService";
import { categoryService } from "../../services/categoryService";
import { orderService } from "../../services/orderService";
import { extractErrorMessage } from "../../services/api";
import { useCart } from "../../context/CartContext";
import ProductCard from "../../components/ProductCard";
import Cart from "../../components/Cart";

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [orderError, setOrderError] = useState("");

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    selectedProducts,
    setSelectedProducts,
    addToCart,
    updateQuantity,
    removeFromCart,
    totalAmount,
  } = useCart();

  useEffect(() => {
    const qParam = searchParams.get("q") || "";
    const catParam = searchParams.get("category") || "";
    setKeyword(qParam);
    setSelectedCategory(catParam);
    loadInitialData(qParam, catParam);
  }, [searchParams]);

  async function loadInitialData(qParam = "", catParam = "") {
    try {
      setLoadingProducts(true);
      setErrorMessage("");
      const [prodList, catList] = await Promise.all([
        qParam
          ? productService.search(qParam)
          : catParam
          ? productService.getByCategory(catParam)
          : productService.getAll(),
        categoryService.getAll().catch(() => []),
      ]);
      setProducts(prodList);
      setCategories(catList);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err, "Không thể tải danh sách sản phẩm!"));
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    try {
      setLoadingProducts(true);
      setErrorMessage("");
      const list = keyword.trim()
        ? await productService.search(keyword.trim())
        : await productService.getAll();
      setProducts(list);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err));
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleCategoryChange(catId) {
    setSelectedCategory(catId);
    try {
      setLoadingProducts(true);
      const list = catId
        ? await productService.getByCategory(catId)
        : await productService.getAll();
      setProducts(list);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err));
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleFilterPrice() {
    if (!minPrice && !maxPrice) {
      loadInitialData();
      return;
    }
    try {
      setLoadingProducts(true);
      const list = await productService.filterByPrice(
        minPrice || 0,
        maxPrice || 999999999
      );
      setProducts(list);
    } catch (err) {
      setErrorMessage(extractErrorMessage(err));
    } finally {
      setLoadingProducts(false);
    }
  }

  async function handleCreateOrder(customerForm) {
    if (selectedProducts.length === 0) {
      setOrderError("Vui lòng chọn sản phẩm!");
      return;
    }

    const orderData = {
      customerName: customerForm.customerName,
      customerPhone: customerForm.customerPhone,
      customerEmail: customerForm.customerEmail || null,
      shippingAddress: customerForm.shippingAddress,
      voucherCode: customerForm.voucherCode || null,
      items: selectedProducts.map((product) => ({
        productId: product.id,
        quantity: Number(product.quantity),
      })),
    };

    try {
      setOrderError("");
      setOrderLoading(true);
      const result = await orderService.create(orderData);
      setSelectedProducts([]);
      navigate("/order-success", { state: { order: result } });
    } catch (error) {
      setOrderError(extractErrorMessage(error, "Không thể đặt hàng!"));
    } finally {
      setOrderLoading(false);
    }
  }

  return (
    <div>
      <div className="section-header">
        <div>
          <h1 className="section-title">🛍️ Cửa hàng sản phẩm</h1>
          <p className="section-subtitle">
            Tìm kiếm, lọc theo danh mục &amp; mức giá — đặt hàng trực tiếp ngay bên phải
          </p>
        </div>
      </div>

      {categories.length > 0 && (
        <div className="cat-pills">
          <button
            type="button"
            className={`cat-pill ${selectedCategory === "" ? "active" : ""}`}
            onClick={() => handleCategoryChange("")}
          >
            Tất cả
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`cat-pill ${String(selectedCategory) === String(c.id) ? "active" : ""}`}
              onClick={() => handleCategoryChange(String(c.id))}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      <div className="filter-bar">
        <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, flex: 1, minWidth: 240 }}>
          <input
            type="text"
            className="form-control"
            style={{ flex: 1 }}
            placeholder="Tìm kiếm theo tên sản phẩm..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            🔍 Tìm
          </button>
        </form>

        <select
          className="form-control"
          value={selectedCategory}
          onChange={(e) => handleCategoryChange(e.target.value)}
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="form-control"
          style={{ width: 130 }}
          placeholder="Giá từ..."
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          className="form-control"
          style={{ width: 130 }}
          placeholder="Đến..."
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button type="button" className="btn btn-outline" onClick={handleFilterPrice}>
          Lọc giá
        </button>
      </div>

      {errorMessage && <div className="error-banner">{errorMessage}</div>}

      <div className="shop-layout">
        <div>
          {loadingProducts ? (
            <p>⏳ Đang tải sản phẩm...</p>
          ) : products.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: "center", color: "var(--muted)" }}>
              Không tìm thấy sản phẩm nào phù hợp.
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          )}
        </div>

        <Cart
          items={selectedProducts}
          totalAmount={totalAmount}
          onUpdateQty={updateQuantity}
          onRemove={removeFromCart}
          onCreateOrder={handleCreateOrder}
          loading={orderLoading}
          errorMessage={orderError}
        />
      </div>
    </div>
  );
}
