import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import supplierService from "../../services/supplierService";

const AdminSuppliersPage = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchSuppliers();
  }, [keyword, page]);

  const fetchSuppliers = async () => {
    try {
      const response = await supplierService.getSuppliers({
        keyword,
        page,
        limit: 10,
      });

      setSuppliers(response.data);
    } catch (error) {
      console.error("Error fetching suppliers:", error);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">

        {/* Header */}
        <div className="flex justify-between items-center">

          <div>
            <h1 className="text-4xl font-bold text-blue-700">
              Suppliers
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all suppliers
            </p>
          </div>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl shadow-lg">
            + Add Supplier
          </button>

        </div>

        {/* Search + Filters */}
        <div className="bg-white rounded-3xl shadow-lg p-6">

          <div className="grid md:grid-cols-2 gap-4 mb-6">

            <SearchInput
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search supplier..."
            />

            <FilterPanel />

          </div>

          {/* Table */}
          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-blue-100">

                <tr className="text-center">
                  <th className="p-4">ID</th>
                  <th>Supplier Name</th>
                  <th>Business Name</th>
                  <th>Mobile Number</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>

              </thead>

              <tbody>

                {suppliers.map((supplier) => (

                  <tr
                    key={supplier.id}
                    className="border-b text-center hover:bg-gray-50"
                  >

                    <td className="p-4">
                      {supplier.id}
                    </td>

                    <td>
                      {supplier.supplier_name}
                    </td>

                    <td>
                      {supplier.business_name}
                    </td>

                    <td>
                      {supplier.mobile_number}
                    </td>

                    <td>
                      {supplier.location}
                    </td>

                    <td>

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium
                        ${
                          supplier.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {supplier.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* Pagination */}
          <div className="mt-6">

            <Pagination
              currentPage={page}
              onPageChange={setPage}
            />

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminSuppliersPage;

