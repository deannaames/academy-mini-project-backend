import {Request, Response} from 'express';
import {ExpenseService} from "../services/expenseService.js";

export class ExpenseController {
    constructor(private service: ExpenseService = new ExpenseService() ){};

    async getById(req: Request, res: Response): Promise<void> {
        const id = Number(req.params.id);

        if (isNaN(id)) {res.status(400).json({ error: "ID must be a number" }); 
        return;}

        const expense = await this.service.findById(id);
        if (!expense) {
            res.status(404).json({error: "Expense not found"});
            return;
        }
        res.status(200).json(expense);
    }

    async getAll(req: Request, res: Response): Promise<void> {
        const expenses = await this.service.findAll();
        res.status(200).json(expenses);
    }
}