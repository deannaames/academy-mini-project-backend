import express from 'express';
import {Router} from 'express';
import {ExpenseService} from "../services/expenseService.js";
import {ExpenseController} from "../controllers/expenseController.js";
import {validateParams, validateBody} from "../middleware/validate.js";
import {IdParamSchema, CreateExpenseSchema} from "../dtos/expenseDtos.js";

const router = express.Router();
const service = new ExpenseService();
const controller = new ExpenseController(service);

router.get("/", (req, res) => controller.getAll(req, res));
router.get("/:id", validateParams(IdParamSchema), controller.getById.bind(controller));
//router.put("/:id", validateParams(IdParamSchema), validateBody(CreateExpenseSchema), controller.update.bind(controller));
router.delete("/:id", validateParams(IdParamSchema), controller.delete.bind(controller));

export default router;
