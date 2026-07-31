const fs = require('node:fs');
const path = require('node:path');
const { createId } = require('../../../utils/id');

const activityFilePath = path.join(process.cwd(), 'data', 'activity.json');

function loadActivities() {
  if (!fs.existsSync(activityFilePath)) {
    fs.writeFileSync(activityFilePath, '[]');
  }

  let rawData = fs.readFileSync(activityFilePath, 'utf8');
  if (!rawData) {
    rawData = '[]';
  }

  return JSON.parse(rawData);
}

function getAllActivities() {
  const activities = loadActivities();
  return activities;
}

function createNewActivity(activityData) {
  const activities = loadActivities();
  const newActivity = {
    id: createId(),
    action: activityData.action,
    info: activityData.info,
    when: new Date().toISOString(),
  };

  activities.push(newActivity);
  fs.writeFileSync(activityFilePath, JSON.stringify(activities, null, 2));
  return newActivity;
}

module.exports = {
  getAllActivities,
  createNewActivity,
};


// this is my own review in this code:
// 1. the naming of methods and variables are not clear they are general,
// 2. and that is bad for readability and maintainability.
// 3. load a and load b methods are the same logic it is considered redundant code.
// 4. createNewActivity method does not make use of the util function createId and there using date as an id,
// make the risk of two activities having the same id if they are created in the exact same time.