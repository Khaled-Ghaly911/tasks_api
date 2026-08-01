const express = require('express');

const validate = require('../../../middleware/validate');
const asyncHandler = require('../../../middleware/asyncHandler');
const activityController = require('../controllers/activity.controller');
const createActivitySchema = require('../schemas/createActivity.schema');

const activityRouter = express.Router();

activityRouter.get('/', asyncHandler(activityController.listActivities));
activityRouter.post('/', validate(createActivitySchema), asyncHandler(activityController.createActivity));

module.exports = activityRouter;


// my review on this code:
// 1. there is no validation for the input,
//  before hitting the controllers which makes the controllers vulnerable to invalid inputs.