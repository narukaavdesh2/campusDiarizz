import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <div className="flex flex-row items-center bg-white shadow-md rounded-xl overflow-hidden border border-gray-200 p-4 space-x-6">
      {/* Avatar */}
      <img
        src={user.avatar}
        alt={user.username}
        className="w-20 h-20 rounded-full object-cover border-2 border-blue-500"
      />

      {/* Info */}
      <div className="flex flex-col">
        <h2 className="text-lg font-semibold text-gray-800">{user.username}</h2>
        <p className="text-sm text-gray-600"><strong>Email:</strong> {user.email}</p>
        <p className="text-sm text-gray-600"><strong>Branch:</strong> {user.branch}</p>
        <p className="text-sm text-gray-600"><strong>Passout Year:</strong> {user.passoutYear}</p>
        {user.linkedIn && (
          <a
            href={user.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline text-sm mt-1"
          >
            LinkedIn Profile
          </a>
        )}
      </div>
    </div>
  );
}
