const activityService = require('../services/activity.service');

async function listActivities(req, res) {
  const activities = await activityService.getAllActivities();
  res.json(activities);
}

async function createActivity(req, res) {
  const newActivity = await activityService.createNewActivity(req.body);
  res.status(201).json(newActivity);
}

module.exports = {
  listActivities,
  createActivity,
};


// this is my own review in the contoller:
// 1. the name conventions of the methods are generic and unclear and they are not consistent.