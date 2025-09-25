import express from 'express';
import { createTask, deleteTask, getAlltasks, updateTask } from '../controller/taskController.js';

const taskRouter=express.Router()
taskRouter.get("/read-task", getAlltasks)
taskRouter.post("/create-task",createTask)
taskRouter.put("/update-task/:id",updateTask)
taskRouter.delete("/delete-task/:id",deleteTask)
export default taskRouter