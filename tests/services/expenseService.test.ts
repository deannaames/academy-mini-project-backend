import {describe, it, expect, beforeEach} from "vitest";
import {ExpenseService} from "../../src/services/expenseService.js";

describe("ExpenseService", () => {
    let service: ExpenseService;

    beforeEach(() => {
        service = new ExpenseService();
    });

    //make sure findall gives any array
    it("should return an array", async() => {
        const result = await service.findAll();
        expect(result).toBeInstanceOf(Array);
    });

    //make sure the array actually has all expenses
    it("should return all seeded expenses", async() => {
        const result = await service.findAll();
        expect(result).toHaveLength(3);
    });

    //make sure findbyid gives the right expense
    it("returns expense by id", async() => {
        const result = await service.findById(1);
        expect(result).toEqual({id: 1, date: "20-10-2026", description: "Pizza Party yay", user: "Olivia Rodrigo"});
    });
    //make sure undefined if id is not found
    it("returns undefined if id does not exist", async() => {
        const result = await service.findById(100);
        expect(result).toBeUndefined();
    });

    //make sure delete returns true if deleted
    it("return true if deleted", async() => {
        const result = await service.delete(1);
        expect(result).toBe(true);
    });
    //make sure returns false if id is not found
    it("returns false if id does not exist", async() => {
        const result = await service.delete(1000);
        expect(result).toBe(false);
    });
});