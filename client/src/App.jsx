import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/expenses';
const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: '', amount: '', category: 'Food' });
  const [error, setError] = useState('');

  const loadExpenses = async () => {
    try {
      const res = await fetch(API);
      if (!res.ok) throw new Error('Could not load expenses');
      setExpenses(await res.json());
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError('Please enter a title and an amount greater than 0');
      return;
    }

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, amount: Number(form.amount) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setForm({ title: '', amount: '', category: 'Food' });
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Could not delete expense');
      loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="card total">
        <p>Total spent</p>
        <h2>₹{total.toFixed(2)}</h2>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="form">
          <input
            placeholder="What did you spend on?"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="number"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary">Add Expense</button>
        </form>
      </div>

      <div className="card">
        {error && <p className="error">{error}</p>}

        {expenses.length === 0 ? (
          <p className="empty">No expenses yet.</p>
        ) : (
          <ul className="expense-list">
            {expenses.map((exp) => (
              <li key={exp._id} className="expense-item">
                <div className="expense-info">
                  <span className="expense-title">{exp.title}</span>
                  <span className={`badge badge-${exp.category.toLowerCase()}`}>
                    {exp.category}
                  </span>
                </div>
                <span className="expense-amount">₹{exp.amount}</span>
                <button className="btn-delete" onClick={() => handleDelete(exp._id)}>
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}