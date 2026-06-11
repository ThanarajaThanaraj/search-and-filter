import api from "../utils/api";

const orderService = {
  getOrders: (params) =>
    api.get("/orders/search", { params }),

  getOrderById: (id) =>
    api.get(`/orders/${id}`),

  createOrder: (data) =>
    api.post("/orders", data),

  updateOrderStatus: (id, data) =>
    api.put(`/orders/${id}`, data),

  deleteOrder: (id) =>
    api.delete(`/orders/${id}`)
};

export default orderService;