import React from "react";

const SearchDropdown = ({ results }) => {
  if (!results || results.length === 0) return null;

  return (
    <div className="absolute top-12 left-0 w-full bg-white rounded-lg shadow-lg border z-50">
      {results.map((item, index) => (
        <div
          key={index}
          className="px-4 py-3 hover:bg-gray-100 cursor-pointer"
        >
          {item.name}
        </div>
      ))}
    </div>
  );
};

export default SearchDropdown;