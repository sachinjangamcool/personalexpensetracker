import type { Expense, ExpenseResult } from "../types/expense";

const API_URL = "http://localhost:8080/v1/expense";

export async function addExpense(expense: Expense): Promise<ExpenseResult>{
    const resp = await fetch(API_URL, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(expense),
    });
    if(!resp.ok){
        return {success: false, message: "Network Error"};
    }
    return resp.json();

}