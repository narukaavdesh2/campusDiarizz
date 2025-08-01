export default function PostFeed({ posts }) {
  if (!posts.length) return <p className="p-4">No posts found.</p>;

  return (
    <div className="flex-1 p-4 space-y-4">
      {posts.map((post) => (
        <div key={post._id} className="border p-4 rounded-lg shadow-sm">
          <h2 className="text-xl font-bold">{post.category}</h2>
          <p className="text-gray-600">{post.description}</p>
          <div className="text-sm text-gray-500 mt-2">
            <span>By: {post.createdBy?.username}</span> | <span>Category: {post.category}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
