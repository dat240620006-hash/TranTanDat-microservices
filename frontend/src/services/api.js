import axios from "axios";

// Kết nối Product Service (Port 8081)
export const productApi = axios.create({
  baseURL: import.meta.env.VITE_PRODUCT_API_URL || "http://localhost:8081/api",
  timeout: 10000,
});

// Kết nối Order Service (Port 8082)
export const orderApi = axios.create({
  baseURL: import.meta.env.VITE_ORDER_API_URL || "http://localhost:8082/api",
  timeout: 10000,
});

// Kết nối Customer Service (Port 8083)
export const customerApi = axios.create({
  baseURL: import.meta.env.VITE_CUSTOMER_API_URL || "http://localhost:8083/api",
  timeout: 10000,
});

// Kết nối Payment Service (Port 8084)
export const paymentApi = axios.create({
  baseURL: import.meta.env.VITE_PAYMENT_API_URL || "http://localhost:8084/api",
  timeout: 10000,
});

export function extractErrorMessage(error, fallback = "Đã xảy ra lỗi khi kết nối máy chủ!") {
  const data = error?.response?.data;
  if (!data) return fallback;
  if (data.errors && typeof data.errors === "object") {
    const details = Object.values(data.errors).join("; ");
    return `${data.message || "Dữ liệu không hợp lệ"}: ${details}`;
  }
  return data.message || fallback;
}
