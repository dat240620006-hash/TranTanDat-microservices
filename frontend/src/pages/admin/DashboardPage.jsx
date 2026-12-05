import { useEffect, useState } from "react";
import { productService } from "../../services/productService";
import { categoryService } from "../../services/categoryService";
import { brandService } from "../../services/brandService";
import { orderService } from "../../services/orderService";
import { formatCurrency } from "../../context/CartContext";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    brands: 0,
    orders: 0,
    revenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    async function loadStats() {
      try {
        const [products, categories, brands, orders] = await Promise.all([
          productService.getAll().catch(() => []),
          categoryService.getAll().catch(() => []),
          brandService.getAll().catch(() => []),
          orderService.getAll().catch(() => []),
        ]);
        const revenue = orders
          .filter((o) => o.status !== "CANCELLED")
          .reduce((sum, o) => sum + Number(o.finalAmount ?? o.totalAmount ?? 0), 0);

        setStats({
          products: products.length,
          categories: categories.length,
          brands: brands.length,
          orders: orders.length,
          revenue,
        });
        setRecentOrders(orders.slice(0, 6));
      } catch {
        // handled by individual catches
      }
    }
    loadStats();
  }, []);

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>📊 Tổng quan hệ thống (Admin Dashboard)</h1>

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-label">Tổng sản phẩm</div>
          <div className="stat-value" style={{ color: "var(--primary)" }}>{stats.products}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Danh mục / Thương hiệu</div>
          <div className="stat-value">{stats.categories} / {stats.brands}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Tổng đơn hàng</div>
          <div className="stat-value" style={{ color: "var(--warning)" }}>{stats.orders}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Doanh thu (không tính hủy)</div>
          <div className="stat-value" style={{ color: "var(--accent)", fontSize: "1.35rem" }}>
            {formatCurrency(stats.revenue)}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        <h2 style={{ marginBottom: 14 }}>🧾 Đơn hàng gần đây</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ textAlign: "center", color: "var(--muted)" }}>
                    Chưa có đơn hàng nào.
                  </td>
                </tr>
              ) : (
                recentOrders.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.orderCode}</strong></td>
                    <td>{o.customerName} ({o.customerPhone})</td>
                    <td style={{ color: "var(--danger)", fontWeight: 700 }}>
                      {formatCurrency(o.finalAmount ?? o.totalAmount)}
                    </td>
                    <td><span className={`status-pill status-${o.status}`}>{o.status}</span></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
