const path = require('node:path');
const { createId } = require('../../../utils/id');
const { readJsonArray, writeJsonArray } = require('../../../utils/jsonStore');

const activityFilePath = path.join(process.cwd(), 'data', 'activity.json');

async function getAllActivities() {
  return readJsonArray(activityFilePath);
}

async function createNewActivity(activityData) {
  const activities = await readJsonArray(activityFilePath);
  const newActivity = {
    id: createId(),
    action: activityData.action,
    info: activityData.info,
    when: new Date().toISOString(),
  };

  activities.push(newActivity);
  await writeJsonArray(activityFilePath, activities);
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