import type { Expense } from "../types/expense";

export function validateExpense(expense: Expense): string{
    if(!expense.description) return "Description required.";
    if(!expense.category) return "Category required.";
    if(!expense.date) return "Date required.";
    if(isNaN(expense.amount) || expense.amount <= 0) return "Amount must be positive.";

    return "";
}