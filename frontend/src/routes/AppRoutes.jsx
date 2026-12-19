import { BrowserRouter, Routes, Route } from "react-router-dom";
import ClientLayout from "../layouts/ClientLayout";
import AdminLayout from "../layouts/AdminLayout";
import HomePage from "../pages/client/HomePage";
import ProductListPage from "../pages/client/ProductListPage";
import ProductDetailPage from "../pages/client/ProductDetailPage";
import CartPage from "../pages/client/CartPage";
import OrderSuccessPage from "../pages/client/OrderSuccessPage";
import OrderTrackingPage from "../pages/client/OrderTrackingPage";
import DashboardPage from "../pages/admin/DashboardPage";
import CategoryAdminPage from "../pages/admin/CategoryAdminPage";
import BrandAdminPage from "../pages/admin/BrandAdminPage";
import ProductAdminPage from "../pages/admin/ProductAdminPage";
import OrderAdminPage from "../pages/admin/OrderAdminPage";
import CustomerAdminPage from "../pages/admin/CustomerAdminPage";
import PaymentAdminPage from "../pages/admin/PaymentAdminPage";
import VoucherAdminPage from "../pages/admin/VoucherAdminPage";
import ReviewAdminPage from "../pages/admin/ReviewAdminPage";

export default function AppRoutes() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Client Routes */}
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<HomePage />} />
          <Route path="products" element={<ProductListPage />} />
          <Route path="products/:id" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="order-success" element={<OrderSuccessPage />} />
          <Route path="orders/track" element={<OrderTrackingPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="categories" element={<CategoryAdminPage />} />
          <Route path="brands" element={<BrandAdminPage />} />
          <Route path="products" element={<ProductAdminPage />} />
          <Route path="orders" element={<OrderAdminPage />} />
          <Route path="customers" element={<CustomerAdminPage />} />
          <Route path="payments" element={<PaymentAdminPage />} />
          <Route path="vouchers" element={<VoucherAdminPage />} />
          <Route path="reviews" element={<ReviewAdminPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
