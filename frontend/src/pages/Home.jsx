import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid
} from "recharts";

function Home() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [form, setForm] = useState({
    type: "expense",
    description: "",
    amount: "",
    date: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [chartType, setChartType] = useState("line");

  /* ================= FETCH ================= */
  const fetchTransactions = async () => {
    const res = await api.get("/transactions", {
      params: { page, limit: 10 }
    });

    setTransactions(res.data.transactions || []);
    setTotalPages(res.data.totalPages || 1);
  };

  useEffect(() => {
    fetchTransactions();
  }, [page]);

  /* ================= ADD ================= */
  const addTransaction = async () => {
    if (!form.amount || !form.date) return;

    await api.post("/transactions", {
      ...form,
      amount: Number(form.amount)
    });

    setForm({
      type: "expense",
      description: "",
      amount: "",
      date: ""
    });

    fetchTransactions();
  };

  /* ================= EDIT ================= */
  const startEdit = (t) => {
    setEditingId(t._id);
    setEditForm({
      description: t.description,
      amount: t.amount
    });
  };

  const saveEdit = async (id) => {
    await api.put(`/transactions/${id}`, {
      ...editForm,
      amount: Number(editForm.amount)
    });

    setEditingId(null);
    fetchTransactions();
  };

  /* ================= DELETE ================= */
  const deleteTransaction = async (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    await api.delete(`/transactions/${id}`);
    fetchTransactions();
  };

  /* ================= SUMMARY ================= */
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = totalIncome - totalExpense;

  /* ================= CHART DATA ================= */
  const chartData = transactions.reduce((acc, t) => {
    const date = new Date(t.date).toLocaleDateString();
    const row = acc.find((i) => i.date === date);

    if (row) {
      row[t.type] += t.amount;
    } else {
      acc.push({
        date,
        income: t.type === "income" ? t.amount : 0,
        expense: t.type === "expense" ? t.amount : 0
      });
    }
    return acc;
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/signin");
  };

  return (
    <div className="container">
      {/* HEADER */}
      <div className="navbar">
        <h2>Finance Tracker</h2>
        <div>
          <button className="secondary" onClick={() => navigate("/profile")}>
            Profile
          </button>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="card">
        <div className="summary-grid">
          <div className="summary-card income">
            <h4>Total Income</h4>
            <p>₹{totalIncome}</p>
          </div>

          <div className="summary-card expense">
            <h4>Total Expense</h4>
            <p>₹{totalExpense}</p>
          </div>

          <div className="summary-card balance">
            <h4>Balance</h4>
            <p>₹{balance}</p>
          </div>

          <div className="summary-card">
            <h4>This Month</h4>
            <p>₹{totalExpense}</p>
          </div>
        </div>
      </div>

      {/* ADD */}
      <div className="card">
        <h3>Add Transaction</h3>

        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button onClick={addTransaction}>Add</button>
      </div>

      {/* LIST */}
      <div className="card">
        <h3>Transactions</h3>

        {transactions.map((t) => (
          <div key={t._id} className={`transaction ${t.type}`}>
            <span>{t.description || "-"}</span>
            <span>₹{t.amount}</span>
            <span>{new Date(t.date).toDateString()}</span>

            <div className="tx-actions">
              {editingId === t._id ? (
                <button onClick={() => saveEdit(t._id)}>Save</button>
              ) : (
                <>
                  <button
                    className="secondary"
                    onClick={() => startEdit(t)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteTransaction(t._id)}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        <div className="pagination">
          <button disabled={page === 1} onClick={() => setPage(page - 1)}>
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      {/* CHART */}
      <div className="card chart-card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>Income vs Expense</h3>
          <button
            className="secondary"
            onClick={() =>
              setChartType(chartType === "line" ? "bar" : "line")
            }
          >
            Toggle {chartType === "line" ? "Bar" : "Line"}
          </button>
        </div>

        <ResponsiveContainer width="100%" height={320}>
          {chartType === "line" ? (
            <LineChart data={chartData} margin={{ top: 20, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="income"
                stroke="#16a34a"
                strokeWidth={2}
                dot={false}
              />
              <Line
                type="monotone"
                dataKey="expense"
                stroke="#dc2626"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          ) : (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#16a34a" />
              <Bar dataKey="expense" fill="#dc2626" />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Home;
