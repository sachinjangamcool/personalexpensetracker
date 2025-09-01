import { useState } from "react";
import type { Expense, ExpenseResult } from "../types/expense";
import { addExpense } from "../api/expenseApi";

export function useAddExpense(){
    const [loading, setLoading] = useState(false);
    const [result,setResult] = useState<ExpenseResult | null>(null);

    async function submitExpense(expense:Expense) {
        setLoading(true);
        const res = await addExpense(expense);
        setResult(res);
        setLoading(false);
        return res;
    }

    return {
        submitExpense, loading, result
    };
}