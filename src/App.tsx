import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import AddExpenseForm from './components/AddExpenseForm';
import TransactionList from './components/TransactionList';
import type { Expense } from './types';

function App() {
  // --- STATE MANAGEMENT ---
  // useState holds our 'expenses' array and provides a function 'setExpenses' to update it.
  // We initialize it using a callback function that reads from localStorage (so data persists on refresh)!
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('expenses');
    // If we have saved data, parse the JSON string back into an array. If not, return an empty array.
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  const [balance] = useState<number>(3000); 

  // Track the active tab ('dashboard' or 'transactions')
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions'>('dashboard'); 

  // --- USE EFFECT (Side Effects) ---
  // useEffect runs every time the 'expenses' array changes.
  // We use it here to save the updated array to localStorage.
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  // --- HANDLERS (Logic) ---
  // This function receives new expense data from the AddExpenseForm component
  const handleAddExpense = (newExpenseData: Omit<Expense, 'id'>) => {
    // We create a complete Expense object by adding a unique ID
    const expense: Expense = {
      ...newExpenseData,
      id: crypto.randomUUID(), // Generates a random unique ID (built-in browser feature)
    };

    // We update the state by spreading the existing expenses and appending the new one
    setExpenses([...expenses, expense]);
  };

  // This function receives an ID from the TransactionList component to delete
  const handleDeleteExpense = (id: string) => {
    // We filter out the expense that matches the ID, returning a new array without it
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Vault</h1>
      
      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          Dashboard
        </button>
        <button 
          className={`tab-btn ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Transactions
        </button>
      </div>
      
      {activeTab === 'dashboard' ? (
        <>
          {/* We pass our state data as 'props' to the Dashboard */}
          <Dashboard expenses={expenses} balance={balance} />
          
          {/* We pass our function handler as 'props' to the form so it can send data back */}
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </>
      ) : (
        /* Transaction list receives the expenses and the delete function */
        <TransactionList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
      )}
    </div>
  );
}

export default App;
