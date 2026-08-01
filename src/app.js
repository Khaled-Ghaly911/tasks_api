const express = require('express');
const path = require('node:path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const tasksRouter = require('./modules/tasks/routes/tasks.routes');
const activityRouter = require('./modules/activity/routes/activity.routes');
const reportsRouter = require('./modules/reports/routes/reports.routes');
const errorHandler = require('./middleware/errorHandler');
const HttpError = require('./utils/httpError');

const app = express();

app.use(express.json());

app.use('/tasks', tasksRouter);
app.use('/activity', activityRouter);
app.use('/reports', reportsRouter);

const swaggerDocument = YAML.load(path.join(__dirname, 'docs', 'swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use((req, res, next) => {
  next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
});

app.use(errorHandler);

module.exports = app;
