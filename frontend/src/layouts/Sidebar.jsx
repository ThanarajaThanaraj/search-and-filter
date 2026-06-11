import { NavLink } from "react-router-dom";
import {
  FaBox,
  FaUsers,
  FaTruck,
  FaShoppingCart,
  FaFileInvoiceDollar
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-72 bg-[#0A192F] text-white min-h-screen shadow-2xl">

      <h1 className="text-3xl font-bold p-6 text-center">
        Search ERP
      </h1>

      <div className="space-y-3 p-4">

        <NavLink
          to="/admin/products"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700"
        >
          <FaBox />
          Products
        </NavLink>

        <NavLink
          to="/admin/suppliers"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700"
        >
          <FaTruck />
          Suppliers
        </NavLink>

        <NavLink
          to="/admin/vendors"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700"
        >
          <FaUsers />
          Vendors
        </NavLink>

        <NavLink
          to="/admin/orders"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700"
        >
          <FaShoppingCart />
          Orders
        </NavLink>

        <NavLink
          to="/admin/invoices"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-700"
        >
          <FaFileInvoiceDollar />
          Invoices
        </NavLink>

      </div>

    </div>
  );
};

export default Sidebar;