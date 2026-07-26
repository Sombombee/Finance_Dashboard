import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000",
});

// Authentication endpoints
export const login = (email, password) => {
  return API.post("/api/auth/login", { email, password });
};

export const register = (email, username, password) => {
  return API.post("/api/auth/register", { email, username, password });
};

export const getMe = (token) => {
  return API.get("/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Dashboard endpoints
export const getDashboardStats = (token) => {
  return API.get("/api/dashboard/stats", {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Income endpoints
export const getIncomes = (token) => {
  return API.get("/api/incomes/", {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const addIncome = (income, token) => {
  return API.post("/api/incomes/", income, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateIncome = (incomeId, income, token) => {
  return API.put(`/api/incomes/${incomeId}`, income, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteIncome = (incomeId, token) => {
  return API.delete(`/api/incomes/${incomeId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Expense endpoints
export const getExpenses = (token) => {
  return API.get("/api/expenses/", {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const addExpense = (expense, token) => {
  return API.post("/api/expenses/", expense, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const updateExpense = (expenseId, expense, token) => {
  return API.put(`/api/expenses/${expenseId}`, expense, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteExpense = (expenseId, token) => {
  return API.delete(`/api/expenses/${expenseId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

// Budget endpoints
export const getBudgets = (token) => {
  return API.get("/api/budgets/", {
    params: { token },
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const addBudget = (budget, token) => {
  return API.post("/api/budgets/", budget, {
    headers: {
      Authorization: token.startsWith("Bearer ") ? token : `Bearer ${token}`
    }
  });
};

export const updateBudget = (budgetId, budget, token) => {
  return API.put(`/api/budgets/${budgetId}`, budget, {
    params: { token },
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const deleteBudget = (budgetId, token) => {
  return API.delete(`/api/budgets/${budgetId}`, {
    params: { token },
    headers: { Authorization: `Bearer ${token}` },
  });
};