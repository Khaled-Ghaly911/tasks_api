const path = require('node:path');

const { createId } = require('../../../utils/id');
const { readJsonArray, writeJsonArray } = require('../../../utils/jsonStore');
const HttpError = require('../../../utils/httpError');

const tasksFilePath = path.join(process.cwd(), 'data', 'tasks.json');

function buildTaskRecord(taskData) {
  const now = new Date().toISOString();

  return {
    id: createId(),
    title: taskData.title,
    completed: taskData.completed,
    createdAt: now,
    updatedAt: now,
  };
}

async function getAllTasks() {
  return readJsonArray(tasksFilePath);
}

async function getTaskById(taskId) {
  const tasks = await readJsonArray(tasksFilePath);
  const task = tasks.find((item) => item.id === taskId);

  if (!task) {
    throw new HttpError(404, 'Task not found.');
  }

  return task;
}

async function createTask(taskData) {
  const tasks = await readJsonArray(tasksFilePath);
  const newTask = buildTaskRecord(taskData);

  tasks.push(newTask);
  await writeJsonArray(tasksFilePath, tasks);

  return newTask;
}

async function updateTask(taskId, updates) {
  const tasks = await readJsonArray(tasksFilePath);
  const taskIndex = tasks.findIndex((item) => item.id === taskId);

  if (taskIndex === -1) {
    throw new HttpError(404, 'Task not found.');
  }

  const existingTask = tasks[taskIndex];
  const updatedTask = {
    ...existingTask,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  tasks[taskIndex] = updatedTask;
  await writeJsonArray(tasksFilePath, tasks);

  return updatedTask;
}

async function deleteTask(taskId) {
  const tasks = await readJsonArray(tasksFilePath);
  const taskIndex = tasks.findIndex((item) => item.id === taskId);

  if (taskIndex === -1) {
    throw new HttpError(404, 'Task not found.');
  }

  const [removedTask] = tasks.splice(taskIndex, 1);
  await writeJsonArray(tasksFilePath, tasks);

  return removedTask;
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};


// my review on this service:
// 1. they are handling the validation logic in the service which is not good, 
// it will be better practice to handle this using middlewares 
// becasue the main mission of the service is to get the data from the database and handle the business logic
// and return it to the controller.
// 
// 2. the variable name of the file is in uppercase which is not good practice for the consistency of name conventions.
// 3. the name convention of payload is not clear enough, 
// it will be better to use a more descriptive name. 
