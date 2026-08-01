const { z } = require('zod');

const createActivitySchema = z.object({
  action: z.string().trim().min(1, '"action" is required and cannot be empty.'),
  info: z.string().trim().optional(),
}).strict();

module.exports = createActivitySchema;
