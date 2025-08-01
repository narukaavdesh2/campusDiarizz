import { useEffect, useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import UserCard from "../components/UserCard";

export default function AllProfiles() {
  const [filters, setFilters] = useState({ year: "", branch: "" });
  const [users, setUsers] = useState([]);

  const fetchFilteredUsers = async (filters) => {
    const query = new URLSearchParams();
    if (filters.year) query.append("year", filters.year);
    if (filters.branch) query.append("branch", filters.branch);

    try {
      const res = await fetch(`https://campusdiarizz-2.onrender.com/api/filter/profiles?${query.toString()}`);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
    }
  };

  return (
    <div className="flex min-h-screen">
      <FilterSidebar onFilterApply={fetchFilteredUsers} showCategory={false} />
      <div className="flex-1 p-6 space-y-4">
        {users.map((user) => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>
    </div>
  );
}
