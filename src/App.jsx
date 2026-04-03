import { transactions } from "./data/data";
import SummaryCard from "./components/SummaryCard";
import Transactions from "./components/Transactions";
import { useState } from "react";
import Chart from "./components/Chart";

function App() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [role, setRole] = useState("viewer");

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expenses;

  const filteredTransactions = transactions.filter((t) => {
    return (
      (filter === "all" || t.type === filter) &&
      t.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div style={{ padding: "20px" }}>

      {/* ✅ STEP 26: Role Dropdown */}
      <div style={{ marginBottom: "20px" }}>
        <label>Select Role: </label>

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <h1>Finance Dashboard</h1>

      {/* Cards */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ border: "1px solid black", padding: "10px" }}>
          <SummaryCard title="Balance" value={balance} />
        </div>

        <div style={{ border: "1px solid black", padding: "10px" }}>
          <SummaryCard title="Income" value={income} />
        </div>

        <div style={{ border: "1px solid black", padding: "10px" }}>
          <SummaryCard title="Expenses" value={expenses} />
        </div>
      </div>

      {/* ✅ STEP 27: Admin Button */}
      {role === "admin" && (
        <button style={{ marginTop: "20px" }}>
          Add Transaction
        </button>
      )}

      {/* Search + Filter */}
      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Search by category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {/* Table */}
      <Transactions data={filteredTransactions} />
      <Chart data={transactions} />
      <div style={{ marginTop: "20px" }}>
  <h2>Insights</h2>

  <p>
    Highest spending category:{" "}
    {
      Object.entries(
        transactions
          .filter(t => t.type === "expense")
          .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
          }, {})
      ).sort((a, b) => b[1] - a[1])[0]?.[0]
    }
  </p>
</div>
    </div>
  );
}

export default App;