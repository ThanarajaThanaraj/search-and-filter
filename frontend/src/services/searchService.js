import api from "../utils/api";

const searchService = {

  globalSearch: (keyword) =>
    api.get("/search/global", {
      params: { keyword }
    }),

  productSearch: (params) =>
    api.get("/products/search", { params }),

  supplierSearch: (params) =>
    api.get("/suppliers/search", { params }),

  vendorSearch: (params) =>
    api.get("/vendors/search", { params }),

  orderSearch: (params) =>
    api.get("/orders/search", { params }),

  invoiceSearch: (params) =>
    api.get("/invoices/search", { params })

};

export default searchService;