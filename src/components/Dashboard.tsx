import React from 'react';
// We import the Expense type we created so TypeScript knows what an 'Expense' is!
import type { Expense } from '../types';

// The Props interface tells TypeScript what data this component expects to receive from its parent.
interface DashboardProps {
  expenses: Expense[];
  balance: number;
}

// This is a functional React component. It takes 'props' (short for properties) as an argument.
const Dashboard: React.FC<DashboardProps> = ({ expenses, balance }) => {
  // We can calculate the total spent by reducing the expenses array.
  // The 'reduce' function is a standard JavaScript array method.
  const totalSpent = expenses.reduce((acc, expense) => acc + expense.amount, 0);

  return (
    <div className="dashboard glass-panel">
      
      {/* Header section of the dashboard */}
      <div className="dashboard-header">
        <p className="subtitle">Total Balance</p>
        <h1 className="balance">${balance.toFixed(2)}</h1>
      </div>

      {/* A small decorative divider */}
      <div className="divider"></div>

      {/* Footer section showing the total outgoing (expenses) */}
      <div className="dashboard-footer">
        <div className="stat">
          <div className="stat-label">
            {/* Using a simple inline SVG for an icon */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{color: 'var(--danger)', marginRight: '4px'}}>
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline>
              <polyline points="17 18 23 18 23 12"></polyline>
            </svg>
            Total Spent
          </div>
          <p className="stat-value error">${totalSpent.toFixed(2)}</p>
        </div>
        
        <div className="stat">
           <div className="stat-label">
             Transactions
           </div>
           <p className="stat-value">{expenses.length}</p>
        </div>
      </div>
    </div>
  );
};

// Exporting the component so it can be imported and used in App.tsx
export default Dashboard;
