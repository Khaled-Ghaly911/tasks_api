const tasksService = require('../services/tasks.service');

async function listTasks(req, res) {
  const tasks = await tasksService.getAllTasks();
  res.status(200).json({ data: tasks });
}

async function getTask(req, res) {
  const task = await tasksService.getTaskById(req.params.id);
  res.status(200).json({ data: task });
}

async function createTask(req, res) {
  const task = await tasksService.createTask(req.body);
  res.status(201).json({ data: task });
}

async function patchTask(req, res) {
  const task = await tasksService.updateTask(req.params.id, req.body);
  res.status(200).json({ data: task });
}

async function removeTask(req, res) {
  await tasksService.deleteTask(req.params.id);
  res.status(204).send();
}

module.exports = {
  listTasks,
  getTask,
  createTask,
  patchTask,
  removeTask,
};


// my review on this code:
// 1. they handle the validation of the request it will be best practice to use middlewares 
// to use them on the routers
// becasue the main mission of the controller to exreact the data and send it to the service 
// and get the response and return it back to the router and finally to the client 
// if there is no more further middlewares after the router