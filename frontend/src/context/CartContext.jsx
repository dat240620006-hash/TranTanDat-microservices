import { createContext, useContext, useRef, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const showToast = (message) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  };

  const addToCart = (product, quantity = 1) => {
    const qty = Math.max(1, Number(quantity) || 1);
    setSelectedProducts((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + qty } : p
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
    showToast(`Đã thêm ${qty} × "${product.name}" vào giỏ hàng`);
  };

  const updateQuantity = (productId, newQuantity) => {
    const qty = Number(newQuantity);
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setSelectedProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, quantity: qty } : p))
    );
  };

  const removeFromCart = (productId) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const clearCart = () => setSelectedProducts([]);

  const totalItems = selectedProducts.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = selectedProducts.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        selectedProducts,
        setSelectedProducts,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
      {toast && (
        <div className="cart-toast" role="status">
          <span className="cart-toast-icon">✓</span>
          <span>{toast}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}

export function formatCurrency(value) {
  return Number(value || 0).toLocaleString("vi-VN") + " đ";
}
