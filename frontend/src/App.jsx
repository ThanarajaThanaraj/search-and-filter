import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Admin Pages
import AdminProductsPage from "./pages/admin/AdminProductsPage";
import AdminSuppliersPage from "./pages/admin/AdminSuppliersPage";
import AdminVendorsPage from "./pages/admin/AdminVendorsPage";
import AdminOrdersPage from "./pages/admin/AdminOrdersPage";
import AdminInvoicesPage from "./pages/admin/AdminInvoicesPage";

// Supplier Pages
import SupplierStockPage from "./pages/supplier/SupplierStockPage";
import SupplierRequestsPage from "./pages/supplier/SupplierRequestsPage";

// Vendor Pages
import VendorBrowseProductsPage from "./pages/vendor/VendorBrowseProductsPage";
import VendorMyOrdersPage from "./pages/vendor/VendorMyOrdersPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to="/admin/products" />}
        />

        {/* Admin */}
        <Route
          path="/admin/products"
          element={<AdminProductsPage />}
        />

        <Route
          path="/admin/suppliers"
          element={<AdminSuppliersPage />}
        />

        <Route
          path="/admin/vendors"
          element={<AdminVendorsPage />}
        />

        <Route
          path="/admin/orders"
          element={<AdminOrdersPage />}
        />

        <Route
          path="/admin/invoices"
          element={<AdminInvoicesPage />}
        />

        {/* Supplier */}
        <Route
          path="/supplier/stock"
          element={<SupplierStockPage />}
        />

        <Route
          path="/supplier/requests"
          element={<SupplierRequestsPage />}
        />

        {/* Vendor */}
        <Route
          path="/vendor/products"
          element={<VendorBrowseProductsPage />}
        />

        <Route
          path="/vendor/orders"
          element={<VendorMyOrdersPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;