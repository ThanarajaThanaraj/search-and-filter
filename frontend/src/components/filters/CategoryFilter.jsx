const CategoryFilter = ({
  categories,
  value,
  onChange
}) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
      w-full
      px-4 py-3
      rounded-2xl
      bg-white/20
      backdrop-blur-lg
      border border-white/30
      text-gray-700
      shadow-lg
      focus:outline-none
      focus:ring-2
      focus:ring-blue-500"
    >
      <option value="">All Categories</option>

      {categories.map((category) => (
        <option
          key={category}
          value={category}
        >
          {category}
        </option>
      ))}
    </select>
  );
};

export default CategoryFilter;