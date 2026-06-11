import CategoryFilter from "./CategoryFilter";
import StatusFilter from "./StatusFilter";

const FilterPanel = ({
  category,
  setCategory,
  status,
  setStatus
}) => {
  const categories = [
    "Fruits",
    "Vegetables",
    "Rice",
    "Spices"
  ];

  const statuses = [
    "Active",
    "Inactive",
    "Pending"
  ];

  return (
    <div
      className="
      bg-gradient-to-r
      from-blue-500/20
      via-purple-500/20
      to-pink-500/20
      backdrop-blur-xl
      border border-white/30
      shadow-2xl
      rounded-3xl
      p-6"
    >

      <h2
        className="
        text-2xl
        font-bold
        mb-6
        text-indigo-700"
      >
        Filters
      </h2>

      <div className="grid md:grid-cols-2 gap-5">

        <CategoryFilter
          categories={categories}
          value={category}
          onChange={setCategory}
        />

        <StatusFilter
          statuses={statuses}
          value={status}
          onChange={setStatus}
        />

      </div>

    </div>
  );
};

export default FilterPanel;