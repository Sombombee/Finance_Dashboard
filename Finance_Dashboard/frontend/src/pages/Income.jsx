import { useEffect, useState } from "react";
import { addIncome, getIncomes, deleteIncome, updateIncome } from "../api/api";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function Income() {
  const { token } = useAuth();
  const [incomes, setIncomes] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchIncomes();
  }, [token]);

  const fetchIncomes = async () => {
    try {
      setLoading(true);
      const res = await getIncomes(token);
      setIncomes(res.data);
    } catch (err) {
      console.error("Error fetching incomes:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Add this before the API call:
      const incomeData = {
        amount: parseFloat(form.amount), // Convert string to number
        description: form.description,
        date: form.date,
      };

      // Then send it:
      await addIncome(incomeData, token);

      setForm({
        amount: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });
      fetchIncomes();
    } catch (err) {
      console.error("Error adding income:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteIncome(id, token);
      fetchIncomes();
    } catch (err) {
      console.error("Error deleting income:", err);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="mb-6 text-3xl font-bold">💰 Income Management</h1>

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
              placeholder="Description (e.g., Salary, Bonus)"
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
              className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600"
            >
              Add Income
            </button>
          </div>
        </form>

        {loading ? (
          <p className="text-gray-500">⏳ Loading incomes...</p>
        ) : (
          <div className="space-y-4">
            {incomes.length === 0 ? (
              <p className="text-gray-500">No income records yet. Add one to get started!</p>
            ) : (
              incomes.map((inc) => (
                <div key={inc.id} className="rounded bg-white p-4 shadow">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-bold text-green-600">${inc.amount}</p>
                      <p className="text-gray-600">{inc.description}</p>
                      <p className="text-gray-400 text-sm">{inc.date}</p>
                    </div>
                    <button
                      onClick={() => handleDelete(inc.id)}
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