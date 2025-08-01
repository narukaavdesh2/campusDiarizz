import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <header className="bg-slate-200 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto p-3">
        <Link to="/">
          <h1 className="font-bold text-sm sm:text-xl flex flex-wrap">
            <span className="text-slate-500">campus</span>
            <span className="text-slate-700">Connect</span>
          </h1>
        </Link>
        <ul className="flex gap-4 items-center">
          <Link to="/">
            <li className="hidden sm:inline text-slate-700 hover:underline">
              Home
            </li>
          </Link>
    
          <Link to="/AllProfiles" className="hover:underline">
            View All Profiles
          </Link>

          {currentUser ? (
            <Link to="/profile">
              <img
                className="rounded-full h-7 w-7 object-cover"
                src={
                  currentUser.avatar ||
                  "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"
                }
                alt="profile"
              />
            </Link>
          ) : (
            <>
              <Link to="/sign-in-as-alumini">
                <li className="text-slate-700 hover:underline">Sign In</li>
              </Link>
              <Link to="/sign-up-as-alumini">
                <li className="text-slate-700 hover:underline">Sign Up</li>
              </Link>
            </>
          )}
        </ul>
      </div>
    </header>
  );
}
