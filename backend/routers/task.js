
import express from 'express';

import {
    createTask,
    getAllTasks,
    getTaskById,
    updateTaskById,
    deleteTaskById
} from '../controllers/task.js';

const router = express.Router();

// Create a new task
router.post('/create', createTask);

// Get all tasks
router.get('/gettasks', getAllTasks);

// Get a single task by id
router.get('/gettask/:id', getTaskById);

// Update a task by id
router.put('/updatetask/:id', updateTaskById);

// Delete a task by id
router.delete('/deletetask/:id', deleteTaskById);

export default router;
