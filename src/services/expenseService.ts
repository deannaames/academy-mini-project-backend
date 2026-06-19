import { Expense } from "../models/expense.js";

const expenses: Expense[] = [
    new Expense(1, "20-10-2026", "Pizza Party yay", "Olivia Rodrigo"),
    new Expense(2, "23-07-2026", "Birthday cake", "Deanna Ames"),
    new Expense(3, "15-12-2026", "Christmas Tree", "Sabrina Carpenter")
  ];

  export class ExpenseService {
    async findAll(): Promise<Expense[]> {
        return expenses;
    }

    async findById(id: number): Promise<Expense | undefined> {
        return expenses.find(p => p.id === id);
    }
    
    //async update(id: number, date: string, description: string, user: string): Promise<Expense | undefined> {
        //const index = expenses.findIndex(p => p.id === id); 

        //const updatedExpense = new Expense(id, date, description, user);
       // expenses[index] = updatedExpense;
       // return expenses[index];
        //}
        
    async delete(id:number): Promise<boolean> {
        const index = expenses.findIndex(p => p.id === id);
        if (index === -1) {
            return false;
        };

       expenses.splice(index, 1);
        return true;

    }
}
