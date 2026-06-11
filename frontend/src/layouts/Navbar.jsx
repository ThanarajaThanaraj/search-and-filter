import GlobalSearchBar from "../components/search/GlobalSearchBar";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">

      <h2 className="text-2xl font-bold text-blue-800">
        Dashboard
      </h2>

      <GlobalSearchBar />

    </div>
  );
};

export default Navbar;