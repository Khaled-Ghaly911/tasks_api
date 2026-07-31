const activityService = require('../services/activity.service');

function getActivities(req, res) {
  const activities = activityService.getAllActivities();
  res.json(activities);
}

function addActivity(req, res) {
  const bodyData = req.body || {};
  const newActivity = activityService.createNewActivity(bodyData);
  res.status(201).json(newActivity);
}

module.exports = {
  getActivities,
  addActivity,
};


// this is my own review in the contoller:
// 1. the name conventions of the methods are generic and unclear and they are not consistent.