// This file exports the types used across our application.
// Using explicit types (Interfaces) in TypeScript helps the editor catch bugs early!

export interface Expense {
  id: string;          // A unique identifier for the expense
  title: string;       // Short description
  amount: number;      // The cost
  date: string;        // The date (stored as YYYY-MM-DD)
  category: string;    // E.g., Food, Travel, Leisure
}
