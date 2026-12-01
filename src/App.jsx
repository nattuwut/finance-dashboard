import './App.css';
import { useState } from 'react';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, name: "Salary", type: "Income", amount: 35000 },
    { id: 2, name: "Shopping", type: "Expense", amount: 3500 },
    { id: 3, name: "Food", type: "Expense", amount: 1500 }
  ]);

  const [type, setType] = useState("Expense");

  const [name, setName] = useState("");

  const [amount, setAmount] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    if (amount.trim() === "" || isNaN(amount) || parseFloat(amount) <= 0) return;
    setTransactions([
      ...transactions, {
        id: transactions.length + 1,
        name: name,
        type: type,
        amount: parseFloat(amount)
      }
    ])
    setName("");
    setAmount("");
  }

  return (
    <div className="dashboard">
      <h1>Finance Dashboard</h1>
      <p>Welcome back!</p>

      <div className="summary-cards">

        <div className="card">
          <h2>Total Balance</h2>
          <p>25,000</p>
        </div>

        <div className="card">
          <h2>Income</h2>
          <p>35,000</p>
        </div>

        <div className="card">
          <h2>Expenses</h2>
          <p>10,000</p>
        </div>

      </div>
      <div className="transactions">
        <h2>Recent Transactions</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter transaction name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button type="submit">
            Add Test Transaction
          </button>
        </form>




        {transactions.map((transaction) => (
          <div className="transaction" key={transaction.id}>
            <div className="nameType">
              <h3>{transaction.name}</h3>
              <p className={transaction.type === "Income" ? "income" : "expense"}>{transaction.type}</p>
            </div>
            <p className="amount">{transaction.amount}</p>
          </div>
        ))}
      </div>
    </div>

  );
}

export default App;