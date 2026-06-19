export class Expense {
    constructor(
        public readonly id: number,
        public readonly date: string,
        public readonly description: string,
        public readonly user: string
    ) { 
        if (id <= 0) throw new Error("ID must be a positive number");
        if (!date) throw new Error("Date is required");
        if (!description) throw new Error("Description is required");
        if (!user) throw new Error("User is required");
    }
}
