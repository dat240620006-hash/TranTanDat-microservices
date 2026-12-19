import { paymentApi } from "./api";

export const paymentService = {
  getAll: () => paymentApi.get("/payments").then((res) => res.data),
  getById: (id) => paymentApi.get(`/payments/${id}`).then((res) => res.data),
  getByOrderId: (orderId) => paymentApi.get(`/payments/order/${orderId}`).then((res) => res.data),
  create: (payload) => paymentApi.post("/payments", payload).then((res) => res.data),
  updateStatus: (id, status, note) =>
    paymentApi
      .patch(`/payments/${id}/status`, null, { params: { status, note } })
      .then((res) => res.data),
};
