import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { getDashboardStats } from "../api/api";
import { FiTrendingUp, FiTrendingDown, FiDollarSign } from "react-icons/fi";
import { HiOutlineBuildingLibrary } from "react-icons/hi2";

export default function Dashboard() {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    total_income: 0,
    total_expenses: 0,
    balance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [token]);

  const fetchStats = async () => {
    try {
      const res = await getDashboardStats(token);
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 font-sans">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Title Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Overview
          </h1>
          <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mt-1">
            Real-Time Financial Stats
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-500">
            <p className="animate-pulse">Loading dashboard statistics...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Total Income Card */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-emerald-500/40 transition group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  Income
                </span>
                <FiTrendingUp className="text-emerald-400 group-hover:scale-110 transition" size={22} />
              </div>
              <p className="text-xs text-gray-400 font-medium">Total Income</p>
              <p className="text-3xl font-bold text-white mt-1">
                ${stats.total_income?.toFixed(2)}
              </p>
            </div>

            {/* Total Expenses Card */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-rose-500/40 transition group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 px-2.5 py-1 rounded-full border border-rose-500/20">
                  Expenses
                </span>
                <FiTrendingDown className="text-rose-400 group-hover:scale-110 transition" size={22} />
              </div>
              <p className="text-xs text-gray-400 font-medium">Total Expenses</p>
              <p className="text-3xl font-bold text-white mt-1">
                ${stats.total_expenses?.toFixed(2)}
              </p>
            </div>

            {/* Net Balance Card */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-brand-blue/40 transition group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-brand-blue/10 text-brand-blue px-2.5 py-1 rounded-full border border-brand-blue/20">
                  Net Status
                </span>
                <HiOutlineBuildingLibrary className="text-brand-blue group-hover:scale-110 transition" size={22} />
              </div>
              <p className="text-xs text-gray-400 font-medium">Total Balance</p>
              <p className={`text-3xl font-bold mt-1 ${stats.balance >= 0 ? "text-white" : "text-rose-400"}`}>
                ${stats.balance?.toFixed(2)}
              </p>
            </div>

            {/* Savings Rate Card */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-purple-500/40 transition group">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider bg-purple-500/10 text-purple-400 px-2.5 py-1 rounded-full border border-purple-500/20">
                  Efficiency
                </span>
                <FiDollarSign className="text-purple-400 group-hover:scale-110 transition" size={22} />
              </div>
              <p className="text-xs text-gray-400 font-medium">Savings Rate</p>
              <p className="text-3xl font-bold text-white mt-1">
                {stats.total_income > 0
                  ? ((stats.balance / stats.total_income) * 100).toFixed(1)
                  : 0}
                %
              </p>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}