import { useEffect, useState } from "react";
import { getBudgets, addBudget, updateBudget } from "../api/api";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Budgets() {
  const { token } = useAuth();
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({
    category_id: 1,
    limit: "",
    month: new Date().toISOString().slice(0, 7),
  });
  const [editingId, setEditingId] = useState(null);
  const [editLimit, setEditLimit] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      fetchBudgets();
    }
  }, [token]);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const res = await getBudgets(token);
      setBudgets(res.data);
    } catch (err) {
      console.error("Error fetching budgets:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.limit || isNaN(form.limit)) return;

    try {
      const budgetData = {
        category_id: parseInt(form.category_id, 10),
        limit: parseFloat(form.limit),
        month: form.month,
      };

      await addBudget(budgetData, token);

      setForm({
        category_id: 1,
        limit: "",
        month: new Date().toISOString().slice(0, 7),
      });
      fetchBudgets();
    } catch (err) {
      console.error("Error adding budget:", err);
    }
  };

  const handleUpdate = async (budget) => {
    if (!editLimit || isNaN(editLimit)) return;

    try {
      const budgetData = {
        category_id: budget.category_id,
        limit: parseFloat(editLimit),
        month: budget.month,
      };

      await updateBudget(budget.id, budgetData, token);
      setEditingId(null);
      setEditLimit("");
      fetchBudgets();
    } catch (err) {
      console.error("Error updating budget:", err);
    }
  };

  const categoryNames = {
    1: "Food",
    2: "Transportation",
    3: "Entertainment",
    4: "Utilities",
    5: "Other",
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="mb-6 text-3xl font-bold">🎯 Budget Management</h1>

        {/* Create Form */}
        <form onSubmit={handleSubmit} className="mb-6 rounded bg-white p-6 shadow">
          <div className="space-y-4">
            <select
              value={form.category_id}
              onChange={(e) => setForm({ ...form, category_id: parseInt(e.target.value, 10) })}
              className="w-full rounded border p-2"
            >
              <option value={1}>🍔 Food</option>
              <option value={2}>🚗 Transportation</option>
              <option value={3}>🎬 Entertainment</option>
              <option value={4}>💡 Utilities</option>
              <option value={5}>📦 Other</option>
            </select>

            <input
              type="number"
              step="0.01"
              placeholder="Monthly Limit ($)"
              value={form.limit}
              onChange={(e) => setForm({ ...form, limit: e.target.value })}
              className="w-full rounded border p-2"
              required
            />

            <input
              type="month"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
              className="w-full rounded border p-2"
              required
            />

            <button
              type="submit"
              className="rounded bg-purple-500 px-4 py-2 text-white hover:bg-purple-600 transition"
            >
              Create Budget
            </button>
          </div>
        </form>

        {/* List / Cards */}
        {loading ? (
          <p className="text-gray-500">⏳ Loading budgets...</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {budgets.length === 0 ? (
              <p className="text-gray-500">No budgets yet. Create one to get started!</p>
            ) : (
              budgets.map((budget) => (
                <div key={budget.id} className="rounded bg-white p-4 shadow flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-bold text-lg">
                        {categoryNames[budget.category_id] || `Category #${budget.category_id}`}
                      </h3>
                      <span className="rounded bg-purple-100 px-2 py-1 text-xs font-semibold text-purple-700">
                        {budget.month}
                      </span>
                    </div>

                    {editingId === budget.id ? (
                      <div className="my-2 space-y-2">
                        <input
                          type="number"
                          step="0.01"
                          value={editLimit}
                          onChange={(e) => setEditLimit(e.target.value)}
                          className="w-full rounded border p-1"
                          placeholder="New limit"
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleUpdate(budget)}
                            className="rounded bg-green-500 px-3 py-1 text-xs text-white hover:bg-green-600"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="rounded bg-gray-300 px-3 py-1 text-xs text-gray-700 hover:bg-gray-400"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="mb-4 text-2xl font-bold text-purple-600">
                        ${parseFloat(budget.limit || 0).toFixed(2)}
                      </p>
                    )}
                  </div>

                  {editingId !== budget.id && (
                    <button
                      className="mt-4 rounded bg-blue-500 px-3 py-1 text-white hover:bg-blue-600 w-fit"
                      onClick={() => {
                        setEditingId(budget.id);
                        setEditLimit(budget.limit);
                      }}
                    >
                      Update
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}