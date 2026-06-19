import {describe, it, expect, beforeEach, vi} from "vitest";
import {ExpenseController} from "../../src/controllers/expenseController.js";
import type {Request, Response} from "express";

const mockReq = {
    params: {},
    body: {}
} as unknown as Request;

const mockRes = {
    status: vi.fn().mockReturnThis(),
    json: vi.fn()
} as unknown as Response;

const mockExpenseService = {
    findAll: vi.fn(),
    findById: vi.fn(),
    delete: vi.fn()
};
describe("ExpenseController", () => {
    let controller: ExpenseController;

    beforeEach(() =>{
       vi.clearAllMocks(); 

    });
    //service returns all expenses
    it("Post Controller findAll returns all expenses", async() =>{
        const expenses = [{id: 1, date: "01-01-2011", description: "New Year Party woo", user: "Santa Claus"}, {id: 2, date: "14-02-2026", description: "Valentine's Day <3", user: "Cupid"}];
        
        mockExpenseService.findAll = vi.fn().mockResolvedValue(expenses);

        const controller = new ExpenseController(mockExpenseService as any);
        await controller.getAll(mockReq, mockRes);

        expect(mockRes.status).toHaveBeenCalledWith(200);
        expect(mockRes.json).toHaveBeenCalledWith(expenses);
    });

    //service throws 500 with message
    it("Post Controller findAll throws 500 with message", async() =>{
        mockExpenseService.findAll = vi.fn().mockRejectedValue(new Error("DB Error ugh"));

        const controller = new ExpenseController(mockExpenseService as any);
        await controller.getAll(mockReq, mockRes);

        expect(mockRes.status).toHaveBeenCalledWith(500);
        expect(mockRes.json).toHaveBeenCalledWith({error: "DB Error ugh"});
    });

    //valid id shows 200
    //valid id expense not found shows 404
    //non numeric id shows 400
    //service throws 500

    //valid id shows 200
    //valid id expense not found shows 404

});