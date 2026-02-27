import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useTheme } from "../../context/ThemeContext.jsx";

const Navbar = () => {
  const { user, logout, watchlistCount } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-darkbg">
      <div className="container-max mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/dashboard" className="text-xl font-bold text-primary">
          StockDash
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/user">User Panel</Link>
              <Link
                to="/admin"
                className={user.role === "admin" ? "" : "opacity-60"}
                title={user.role === "admin" ? "" : "Admin access required"}
              >
                Admin Panel
              </Link>
              <span className="text-slate-500 dark:text-slate-400">
                {user.name} · Watchlist {watchlistCount}
              </span>
              <button
                onClick={toggleTheme}
                className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800"
              >
                {theme === "dark" ? "Light" : "Dark"}
              </button>
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded bg-primary text-white"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/signup" className="px-3 py-1 rounded bg-primary text-white">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
