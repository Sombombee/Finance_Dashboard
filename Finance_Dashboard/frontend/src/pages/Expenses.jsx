import { useEffect, useState } from "react";
import { addExpense, getExpenses, deleteExpense, updateExpense } from "../api/api";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Expenses() {
  const { token } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    category_id: 1,
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchExpenses();
  }, [token]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const res = await getExpenses(token);
      setExpenses(res.data);
    } catch (err) {
      console.error("Error fetching expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Prepare expense data with amount converted from string to number
      const expenseData = {
        category_id: form.category_id,
        amount: parseFloat(form.amount), // Convert string to number
        description: form.description,
        date: form.date,
      };

      // Send the converted data to the API
      await addExpense(expenseData, token);

      setForm({
        category_id: 1,
        amount: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });
      fetchExpenses();
    } catch (err) {
      console.error("Error adding expense:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id, token);
      fetchExpenses();
    } catch (err) {
      console.error("Error deleting expense:", err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="mb-6 text-3xl font-bold">💸 Expense Management</h1>

        <form onSubmit={handleSubmit} className="mb-6 rounded bg-white p-6 shadow">
          <div className="space-y-4">
            <input
              type="number"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="mb-4 w-full rounded border p-2"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mb-4 w-full rounded border p-2"
            />
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="mb-4 w-full rounded border p-2"
            />
            <button
              type="submit"
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Add Expense
            </button>
          </div>
        </form>

        {loading ? (
          <p className="text-gray-500">⏳ Loading expenses...</p>
        ) : (
          <div className="space-y-4">
            {expenses.length === 0 ? (
              <p className="text-gray-500">No expenses yet. Add one to get started!</p>
            ) : (
              expenses.map((exp) => (
                <div key={exp.id} className="rounded bg-white p-4 shadow">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold">${exp.amount}</p>
                      <p className="text-gray-600">{exp.description}</p>
                      <p className="text-gray-400 text-sm">{exp.date}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}