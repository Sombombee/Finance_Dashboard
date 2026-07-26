import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { 
  FiHome, 
  FiTrendingUp, 
  FiTrendingDown, 
  FiPieChart, 
  FiLogOut, 
  FiSearch, 
  FiUser 
} from "react-icons/fi";

export default function Navbar() {
  const { logout, user } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-dark-nav border-b border-dark-border text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5">
          <FiPieChart size={28} className="text-brand-blue" />
          <h1 className="text-xl font-bold text-white tracking-wide">
            Finance<span className="text-brand-blue">Hub</span>
          </h1>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-[#1A202C] text-gray-400 px-4 py-2 rounded-lg border border-transparent focus-within:border-brand-blue/50 w-72 transition">
          <FiSearch size={18} className="mr-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="bg-transparent border-none outline-none text-sm text-gray-200 placeholder-gray-500 w-full"
          />
          <kbd className="text-[10px] bg-dark-bg px-1.5 py-0.5 rounded text-gray-500 font-mono">⌘K</kbd>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 text-sm font-medium">
          <Link
            to="/dashboard"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md transition ${
              isActive("/dashboard")
                ? "bg-dark-hover text-white font-semibold"
                : "hover:text-white hover:bg-dark-hover/50"
            }`}
          >
            <FiHome size={18} /> Dashboard
          </Link>

          <Link
            to="/income"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md transition ${
              isActive("/income")
                ? "bg-dark-hover text-white font-semibold"
                : "hover:text-white hover:bg-dark-hover/50"
            }`}
          >
            <FiTrendingUp size={18} /> Income
          </Link>

          <Link
            to="/expenses"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md transition ${
              isActive("/expenses")
                ? "bg-dark-hover text-white font-semibold"
                : "hover:text-white hover:bg-dark-hover/50"
            }`}
          >
            <FiTrendingDown size={18} /> Expenses
          </Link>

          <Link
            to="/budgets"
            className={`flex items-center gap-2 px-3.5 py-2 rounded-md transition ${
              isActive("/budgets")
                ? "bg-dark-hover text-white font-semibold"
                : "hover:text-white hover:bg-dark-hover/50"
            }`}
          >
            <FiPieChart size={18} /> Budgets
          </Link>
        </div>

        {/* User Info & Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-dark-card px-3 py-1.5 rounded-md border border-dark-border text-xs text-gray-300">
            <FiUser size={14} className="text-brand-blue" />
            <span>{user?.username || "Account"}</span>
          </div>

          <button
            onClick={logout}
            className="flex items-center gap-1.5 bg-brand-blue hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg font-medium text-sm transition shadow-lg shadow-brand-blue/20"
          >
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}