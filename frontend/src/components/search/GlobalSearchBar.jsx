import React from "react";
import SearchInput from "./SearchInput";
import SearchDropdown from "./SearchDropdown";
import useGlobalSearch from "../../hooks/useGlobalSearch";

const GlobalSearchBar = () => {
  const { query, setQuery, results } = useGlobalSearch();

  return (
    <div className="relative w-96">
      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Search products, suppliers, vendors..."
      />

      <SearchDropdown results={results} />
    </div>
  );
};

export default GlobalSearchBar;