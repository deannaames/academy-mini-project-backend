const expenses = [
    {
        "id": 1,
        "date": "20-10-2026",
        "description": "Pizza Party yay",
        "user": "Olivia Rodrigo"
    },
    {
        "id":2,
        "date": "23-07-2026",
        "description": "Birthday cake",
        "user": "Deanna Ames"
    },
    {
        "id":3,
        "date": "15-12-2026",
        "description": "Christmas Tree",
        "user": "Sabrina Carpenter"
    }
  ];

  export class ExpenseService {
    async findAll(): Promise<any> {
        return expenses;
    }

    async findById(id: number): Promise<any> {
        return expenses.find(p => p.id === id);
    }

}
