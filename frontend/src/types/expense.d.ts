export interface Expense{
    id?: number;
    description: string;
    amount: number;
    category: string;
    date: string; // YYYY-MM-DD
}

export interface ExpenseResult{
    success: boolean;
    message: string;    
}