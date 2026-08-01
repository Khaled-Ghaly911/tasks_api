const express = require('express');

const asyncHandler = require('../../../middleware/asyncHandler');
const validate = require('../../../middleware/validate');
const tasksController = require('../controllers/tasks.controller');
const createTaskSchema = require('../schemas/createTask.schema');
const updateTaskSchema = require('../schemas/updateTask.schema');

const tasksRouter = express.Router();

tasksRouter.get('/', asyncHandler(tasksController.listTasks));
tasksRouter.get('/:id', asyncHandler(tasksController.getTask));
tasksRouter.post('/', validate(createTaskSchema), asyncHandler(tasksController.createTask));
tasksRouter.patch('/:id', validate(updateTaskSchema), asyncHandler(tasksController.patchTask));
tasksRouter.delete('/:id', asyncHandler(tasksController.removeTask));

module.exports = tasksRouter; 


// my review on this router:
// 1. we have create validation middlewares and we did not use it before the routes hitting controllers.