import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");

    try {
      if (savedTransactions) {
        return JSON.parse(savedTransactions);
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
    }

    return [
      { id: 1, name: "Salary", type: "Income", amount: 35000 },
      { id: 2, name: "Shopping", type: "Expense", amount: 3500 },
      { id: 3, name: "Food", type: "Expense", amount: 1500 }
    ];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const [type, setType] = useState("Expense");

  const [name, setName] = useState("");

  const [amount, setAmount] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");

  const [filterType, setFilterType] = useState("All");

  const [error, setError] = useState("");

  const filteredTransactions = transactions.filter((transaction) => {
    return (
      (filterType === "All" || transaction.type === filterType) &&
      transaction.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const totalIncome = transactions
    .filter((transaction) => transaction.type === "Income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "Expense")
    .reduce((total, transaction) => total + transaction.amount, 0);

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") {
      setError("Please enter transaction name.");
      return;
    }
    if (amount.trim() === "" || isNaN(amount) || parseFloat(amount) <= 0) {
      setError("Please enter a valid transaction amount.");
      return;
    }

    setError("");

    if (editingId === null) {
      setTransactions([
        ...transactions, {
          id: Date.now(),
          name: name,
          type: type,
          amount: parseFloat(amount)
        }
      ])
      setName("");
      setAmount("");
    } else {
      setTransactions(transactions.map((transaction) => {
        if (transaction.id === editingId) {
          return {
            ...transaction,
            name: name,
            type: type,
            amount: parseFloat(amount)
          };
        }
        return transaction;
      }));
      setEditingId(null);
      setName("");
      setAmount("");
    }
  }


  function handleDelete(id) {
    setTransactions(transactions.filter((transaction) => transaction.id !== id));
  }

  return (
    <div className="dashboard">
      <h1>Finance Dashboard</h1>
      <p>Welcome back!</p>

      <div className="summary-cards">

        <div className="card">
          <h2>Total Balance</h2>
          <p>{(totalIncome - totalExpenses).toLocaleString()}</p>
        </div>

        <div className="card">
          <h2>Income</h2>
          <p>{totalIncome.toLocaleString()}</p>
        </div>

        <div className="card">
          <h2>Expenses</h2>
          <p>{totalExpenses.toLocaleString()}</p>
        </div>

      </div>
      <div className="transactions">
        <h2>Recent Transactions</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter transaction name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
          />

          <button type="submit">
            {editingId === null ? "Add Transaction" : "Save Changes"}
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setName("");
              setAmount("");
              setError("");
            }}
          >
            Cancel
          </button>
        )}

        <div className="search-filter">
          <input
            type="text"
            placeholder="Search transaction..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="All">All Transactions</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>

        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <div className="transaction" key={transaction.id}>

              <div className="nameType">
                <h3>{transaction.name}</h3>
                <p className={transaction.type === "Income" ? "income" : "expense"}>{transaction.type}</p>
              </div>

              <p className="amount">{transaction.amount.toLocaleString()}</p>

              <button className="delete-btn" type="button" onClick={() => handleDelete(transaction.id)}>
                Delete
              </button>

              <button
                className="edit-btn"
                type="button"
                onClick={() => {
                  setEditingId(transaction.id);
                  setName(transaction.name);
                  setType(transaction.type);
                  setAmount(transaction.amount);
                  setError("");
                }}
              >
                Edit
              </button>
            </div>

          ))
        ) : <div className="empty-state">
          <h3>No transactions found</h3>
          <p>Try adding a new transaction or changing your search.</p>
        </div>}


      </div>
    </div>

  );
}

export default App;