import React from 'react';
import type { Expense } from '../types';

interface TransactionListProps {
  expenses: Expense[];
  // A function passed from parent to delete an expense by its ID
  onDeleteExpense: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ expenses, onDeleteExpense }) => {
  return (
    <div className="transaction-list glass-panel">
      <h2>Recent Transactions</h2>
      
      {/* Conditional rendering: If the array is empty, show a fallback message */}
      {expenses.length === 0 ? (
        <p className="empty-state">No transactions yet. Add some expenses to see them here!</p>
      ) : (
        <ul className="expense-items">
          {/* We use .map() to loop over the expenses array and return a list item (li) for each expense */}
          {expenses.map((expense) => (
            // Every element inside an array needs a unique 'key' prop for React to track them efficiently!
            <li key={expense.id} className="expense-item">
              <div className="expense-details">
                <span className="expense-title">{expense.title}</span>
                <div className="expense-meta">
                  <span className="expense-date">{expense.date}</span>
                  <span className="expense-category tag">{expense.category}</span>
                </div>
              </div>
              <div className="expense-actions">
                <span className="expense-amount">-${expense.amount.toFixed(2)}</span>
                <button 
                  className="delete-btn" 
                  onClick={() => onDeleteExpense(expense.id)}
                  title="Delete Expense"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
