const express = require('express');

const activityController = require('../controllers/activity.controller');

const activityRouter = express.Router();

activityRouter.get('/', activityController.getActivities);
activityRouter.post('/', activityController.addActivity);

module.exports = activityRouter;


// my review on this code:
// 1. there is no validation for the input,
//  before hitting the controllers which makes the controllers vulnerable to invalid inputs.