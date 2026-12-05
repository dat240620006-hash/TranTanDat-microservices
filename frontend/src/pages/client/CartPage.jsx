import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { orderService } from "../../services/orderService";
import { extractErrorMessage } from "../../services/api";
import Cart from "../../components/Cart";

export default function CartPage() {
  const { selectedProducts, setSelectedProducts, updateQuantity, removeFromCart, totalAmount } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleCreateOrder(customerForm) {
    if (selectedProducts.length === 0) {
      setError("Vui lòng chọn sản phẩm!");
      return;
    }

    const orderData = {
      customerName: customerForm.customerName,
      customerPhone: customerForm.customerPhone,
      customerEmail: customerForm.customerEmail || null,
      shippingAddress: customerForm.shippingAddress,
      voucherCode: customerForm.voucherCode || null,
      items: selectedProducts.map((p) => ({
        productId: p.id,
        quantity: Number(p.quantity),
      })),
    };

    try {
      setError("");
      setLoading(true);
      const result = await orderService.create(orderData);
      setSelectedProducts([]);
      navigate("/order-success", { state: { order: result } });
    } catch (err) {
      setError(extractErrorMessage(err, "Không thể đặt hàng!"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h1>Giỏ hàng của bạn</h1>
        <Link to="/products" className="btn btn-outline btn-sm">
          ← Tiếp tục mua sắm
        </Link>
      </div>

      <Cart
        items={selectedProducts}
        totalAmount={totalAmount}
        onUpdateQty={updateQuantity}
        onRemove={removeFromCart}
        onCreateOrder={handleCreateOrder}
        loading={loading}
        errorMessage={error}
      />
    </div>
  );
}
