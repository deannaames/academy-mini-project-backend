import express from 'express';
import {Router} from 'express';
import {ExpenseController} from "../controllers/expenseController.js";

const router = express.Router();
const controller = new ExpenseController();

router.get("/", (req, res) => controller.getAll(req, res));
router.get("/:id", (req, res) => controller.getById(req, res));

export default router;
