import express from "express";
import expenseRouter from "./routes/expenseRouter.js";

export const app = express();
app.use(express.json());
app.use("/api/expenses", expenseRouter);