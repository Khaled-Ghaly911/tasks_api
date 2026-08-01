const activityService = require('../services/activity.service');

function listActivities(req, res) {
  const activities = activityService.getAllActivities();
  res.json(activities);
}

function createActivity(req, res) {
  const newActivity = activityService.createNewActivity(req.body);
  res.status(201).json(newActivity);
}

module.exports = {
  listActivities,
  createActivity,
};


// this is my own review in the contoller:
// 1. the name conventions of the methods are generic and unclear and they are not consistent.