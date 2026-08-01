const path = require('node:path');
const { readJsonArray } = require('../../../utils/jsonStore');

const tasksFilePath    = path.join(process.cwd(), 'data', 'tasks.json');
const activityFilePath = path.join(process.cwd(), 'data', 'activity.json');

function deriveStatus(task) {
  if (task.completed) return 'done';
  if (task.updatedAt > task.createdAt) return 'in-progress';
  return 'todo';
}

async function getTasksSummary() {
  const [tasks, activities] = await Promise.all([
    readJsonArray(tasksFilePath),
    readJsonArray(activityFilePath),
  ]);

  const total = tasks.length;

  const byStatus = { todo: 0, 'in-progress': 0, done: 0 };
  for (const task of tasks) {
    byStatus[deriveStatus(task)] += 1;
  }

  // Count activities logged in the last 7 days
  const cutoff = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const recentActivityCount = activities.filter(
    (a) => new Date(a.when) >= cutoff
  ).length;

  return { total, byStatus, recentActivityCount };
}

module.exports = { getTasksSummary };
