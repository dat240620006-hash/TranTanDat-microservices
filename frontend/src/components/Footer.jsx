import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ color: "#fff", marginBottom: 10 }}>
              <span className="brand-icon">⚡</span>
              <span>TechStore</span>
            </div>
            <p style={{ maxWidth: 360, lineHeight: 1.6 }}>
              Hệ thống thương mại điện tử xây dựng theo kiến trúc 4 Microservices độc lập với Spring Boot 3,
              RestClient, RabbitMQ và ReactJS.
            </p>
          </div>

          <div>
            <h4>Mua sắm nhanh</h4>
            <div className="footer-links">
              <Link to="/">Trang chủ</Link>
              <Link to="/products">Tất cả sản phẩm</Link>
              <Link to="/cart">Giỏ hàng của tôi</Link>
              <Link to="/orders/track">Tra cứu đơn hàng</Link>
            </div>
          </div>

          <div>
            <h4>Kiến trúc Microservices</h4>
            <div className="footer-links">
              <span>• Product Service (Port 8081)</span>
              <span>• Order Service (Port 8082)</span>
              <span>• Customer Service (Port 8083)</span>
              <span>• Payment Service (Port 8084)</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TechStore Microservices — Trần Tấn Đạt (MSSV: 2124110127)</span>
          <span>Spring Boot + RabbitMQ + ReactJS</span>
        </div>
      </div>
    </footer>
  );
}
