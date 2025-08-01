import { useState, useEffect } from "react";

const categories = [
  "career advice",
  "industry insight",
  "networking",
  "mentorship",
  "general",
];

export default function FilterSidebar({ onFilterApply, showCategory = true }) {
  const [years, setYears] = useState([]);
  const [branches, setBranches] = useState([]);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/filter/unique-passout-years`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Years fetched from API:", data);
        setYears(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching years:", err);
        setYears([]);
      });

    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/filter/unique-branches`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Branches fetched from API:", data);
        setBranches(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        console.error("Error fetching branches:", err);
        setBranches([]);
      });
  }, []);

  const handleApply = () => {
    const filter = {
      year: selectedYear,
      branch: selectedBranch,
    };

    if (showCategory) {
      filter.category = selectedCategory;
    }

    onFilterApply(filter);
  };

  return (
    <div className="w-1/4 p-4 border-r space-y-4">
      <div>
        <label>Passout Year:</label>
        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="border p-2 w-full rounded"
        >
          <option value="">All</option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Branch:</label>
        <select
          value={selectedBranch}
          onChange={(e) => setSelectedBranch(e.target.value)}
          className="border p-2 w-full rounded"
        >
          <option value="">All</option>
          {branches.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Conditionally show category */}
      {showCategory && (
        <div>
          <label>Category:</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border p-2 w-full rounded"
          >
            <option value="">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        onClick={handleApply}
        className="bg-blue-600 text-white py-2 px-4 rounded hover:opacity-90"
      >
        Apply Filters
      </button>
    </div>
  );
}
