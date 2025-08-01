import { useState } from "react";
import FilterSidebar from "../components/FilterSidebar";
import PostFeed from "../components/PostFeeds";

export default function HomePage() {
  const [filters, setFilters] = useState({ year: "", branch: "", category: "" });
  const [posts, setPosts] = useState([]);

  const fetchFilteredPosts = async (filters) => {
    const query = new URLSearchParams();
    if (filters.year) query.append("year", filters.year);
    if (filters.branch) query.append("branch", filters.branch);
    if (filters.category) query.append("category", filters.category);

    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/filter/post?${query.toString()}`);
      const data = await res.json();
      if(Array.isArray(data)) {
        console.log("Unexpected data format:", data);
        // setPosts([]);
        // return;
      }
      setPosts(data);
    } catch (err) {
      console.error("Failed to fetch posts:", err);
      setPosts([]);
    }
  };

  return (
    <div className="flex min-h-screen">
      <FilterSidebar onFilterApply={fetchFilteredPosts} showCategory={true} />
      <PostFeed posts={posts} />
    </div>
  );
}
