import { useLocation, useNavigate } from "react-router-dom";

const Filter = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleFilter = (value: string) => {
    const params = new URLSearchParams(location.search);

    params.set("sort", value);

    navigate(`${location.pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-end gap-2 text-sm text-gray-500 my-6">
      <span>Sort by:</span>

      <select
        className="ring-1 ring-gray-200 shadow-md p-1 rounded-sm"
        onChange={(e) => handleFilter(e.target.value)}
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="asc">Price: Low to High</option>
        <option value="desc">Price: High to Low</option>
      </select>
    </div>
  );
};

export default Filter;