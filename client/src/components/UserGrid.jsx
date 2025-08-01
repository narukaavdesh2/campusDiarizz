import UserCard from "./UserCard";

export default function UserGrid({ users }) {
  return (
    <div className="w-3/4 p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
