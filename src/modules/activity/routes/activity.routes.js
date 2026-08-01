const express = require('express');

const validate = require('../../../middleware/validate');
const activityController = require('../controllers/activity.controller');
const createActivitySchema = require('../schemas/createActivity.schema');

const activityRouter = express.Router();

activityRouter.get('/', activityController.listActivities);
activityRouter.post('/', validate(createActivitySchema), activityController.createActivity);

module.exports = activityRouter;


// my review on this code:
// 1. there is no validation for the input,
//  before hitting the controllers which makes the controllers vulnerable to invalid inputs.