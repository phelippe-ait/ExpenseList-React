import React, { useState } from 'react';
import type { Expense } from '../types';

interface AddExpenseFormProps {
  // This is a function passed from the parent (App.tsx)
  // It takes an Omit<Expense, 'id'>, meaning An expense object WITHOUT an ID,
  // because the parent will generate the unique ID!
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
}

const AddExpenseForm: React.FC<AddExpenseFormProps> = ({ onAddExpense }) => {
  // We use the 'useState' hook to keep track of the input fields in the form.
  // Form state is initialized with default empty values.
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Food'); // Default category

  // This function is called when the user submits the form
  const handleSubmit = (e: React.FormEvent) => {
    // Prevent the default browser behavior of refreshing the page on form submit
    e.preventDefault();

    // Basic validation: make sure the fields aren't empty
    if (!title || !amount || !date || !category) {
      alert('Please fill out all fields.');
      return;
    }

    // Call the parent's function to add the new expense
    onAddExpense({
      title,
      amount: parseFloat(amount), // Convert string to a decimal number
      date,
      category,
    });

    // Clear the form fields after successful submission
    setTitle('');
    setAmount('');
    setDate('');
    setCategory('Food');
  };

  return (
    <form className="add-expense-form glass-panel" onSubmit={handleSubmit}>
      <h2>Add New Expense</h2>

      {/* Input Group: Title */}
      <div className="input-group">
        <label htmlFor="title">Title / Description</label>
        <input 
          type="text" 
          id="title"
          value={title}
          // The onChange event updates the state whenever the user types
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Lunch at Cafe"
        />
      </div>

      {/* Input Group: Amount */}
      <div className="input-group">
        <label htmlFor="amount">Amount ($)</label>
        <input 
          type="number" 
          id="amount"
          value={amount}
          step="0.01" // Allow decimals
          // Update amount state
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
      </div>

      <div className="form-row">
        {/* Input Group: Date */}
        <div className="input-group">
          <label htmlFor="date">Date</label>
          <input 
            type="date" 
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        {/* Input Group: Category */}
        <div className="input-group">
          <label htmlFor="category">Category</label>
          <select 
            id="category" 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Bills">Bills 🧾</option>
            <option value="Food">Food 🍔</option>
            <option value="Health">Health 🏥</option>
            <option value="Income">Income 💰</option>
            <option value="Leisure">Leisure 🎬</option>
            <option value="Shopping">Shopping 🛍️</option>
            <option value="Transport">Transport 🚗</option>
            <option value="Utilities">Utilities 💡</option>
            <option value="Other">Other 📦</option>
            <option value="NewCategory">New Category...</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <button type="submit" className="submit-btn text-bold">
        Add Expense
      </button>
    </form>
  );
};

export default AddExpenseForm;
