import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import SearchInput from "../../components/search/SearchInput";
import FilterPanel from "../../components/filters/FilterPanel";
import Pagination from "../../components/ui/Pagination";
import vendorService from "../../services/vendorService";

const AdminVendorsPage = () => {
  const [vendors, setVendors] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchVendors();
  }, [keyword, page]);

  const fetchVendors = async () => {
    try {
      const response = await vendorService.getVendors({
        keyword,
        page,
        limit: 10,
      });

      setVendors(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h1 className="text-4xl font-bold text-blue-700 mb-6">
          Vendors
        </h1>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <SearchInput
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <FilterPanel />
        </div>

        <table className="w-full">
          <thead className="bg-blue-100">
            <tr className="text-center">
              <th className="p-4">ID</th>
              <th>Vendor Name</th>
              <th>Business Name</th>
              <th>Mobile Number</th>
              <th>Location</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="border-b text-center">
                <td className="p-4">{vendor.id}</td>
                <td>{vendor.vendor_name}</td>
                <td>{vendor.business_name}</td>
                <td>{vendor.mobile_number}</td>
                <td>{vendor.location}</td>
                <td>{vendor.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6">
          <Pagination
            currentPage={page}
            onPageChange={setPage}
          />
        </div>

      </div>
    </DashboardLayout>
  );
};

export default AdminVendorsPage;