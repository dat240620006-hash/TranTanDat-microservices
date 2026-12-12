import { useEffect, useState } from "react";
import { reviewService } from "../../services/reviewService";
import { extractErrorMessage } from "../../services/api";

export default function ReviewAdminPage() {
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadReviews();
  }, []);

  async function loadReviews() {
    try {
      setReviews(await reviewService.getAll());
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    if (!confirm("Bạn có chắc muốn xóa đánh giá này?")) return;
    setError("");
    setSuccess("");
    try {
      await reviewService.delete(id);
      setSuccess("Đã xóa đánh giá!");
      loadReviews();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <div>
      <h1 style={{ marginBottom: 18 }}>⭐ Quản lý Đánh giá &amp; Bình luận</h1>

      {error && <div className="error-banner">{error}</div>}
      {success && <div className="success-banner">{success}</div>}

      <div className="card table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Mã SP</th>
              <th>Khách hàng</th>
              <th>Số sao</th>
              <th>Bình luận</th>
              <th>Ngày gửi</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {reviews.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", color: "var(--muted)" }}>
                  Chưa có đánh giá nào.
                </td>
              </tr>
            ) : (
              reviews.map((r) => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>#{r.productId}</td>
                  <td><strong>{r.customerName}</strong></td>
                  <td>{"⭐".repeat(r.rating)} ({r.rating}/5)</td>
                  <td>{r.comment}</td>
                  <td>{r.createdAt ? new Date(r.createdAt).toLocaleString("vi-VN") : "-"}</td>
                  <td>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(r.id)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
