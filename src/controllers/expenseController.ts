import {Request, Response} from 'express';
import {ExpenseResponseDto} from "../dtos/expenseDtos.js";
import {ExpenseService} from "../services/expenseService.js";

export class ExpenseController {
    constructor(private readonly service: ExpenseService){};

    getById = async (req: Request, res: Response) => {
        const id = Number(req.params.id);

        const expense = await this.service.findById(Number(req.params.id));
        if (!expense) {
            res.status(404).json({error: "Expense not found"});
            return;
        }
        const dto: ExpenseResponseDto = 
        {id: expense.id, date: expense.date, description: expense.description, user: expense.user}; 
        res.status(200).json(dto);
    }

    getAll = async (req: Request, res: Response) => {
        const expenses = await this.service.findAll();
        const dto: ExpenseResponseDto[] = expenses.map(expense => ({
            id: expense.id,
            date: expense.date,
            description: expense.description,
            user: expense.user
        }));
        
        res.status(200).json(dto);
    }

   //update = async (req:Request, res:Response) => {
       // const id = Number(req.params.id);

        //if (isNaN(id)) {res.status(400).json({ error: "ID must be a number" }); 
       // return;}

       // const {date,description,user} = req.body;
       // const updatedExpense = await this.service.update(id, date, description, user);
        //if (!updatedExpense) {
            //res.status(404).json({error: "Expense not found"});
            //return;
       // }
       // const dto: ExpenseResponseDto = 
       // {id: updatedExpense.id, date: updatedExpense.date, description: updatedExpense.description, user: updatedExpense.user}; 
       // res.status(200).json(dto);
   // }

    delete = async (req:Request, res:Response) => {
        const id = Number(req.params.id);

        const deletedExpense = await this.service.delete(id);
        if (!deletedExpense) {
            res.status(404).json({error: "Expense not found"});
            return;
        }
        res.status(204).send();
    };
}