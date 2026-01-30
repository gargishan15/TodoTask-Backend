import express from 'express';
console.log("TODO ROUTES FILE LOADED");

import auth from '../middleware/auth.js';
import { createTodo, getTodos,getTodoById, updateTodo, deleteTodo } from '../controller/todo.js';

const router = express.Router();

router.post("/", auth, createTodo);
router.get("/", auth, getTodos);
router.get("/:id", auth, getTodoById);
router.put("/:id", auth, updateTodo);
router.delete("/:id", auth, deleteTodo);


export default router;

