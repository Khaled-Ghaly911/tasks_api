const { z } = require('zod');

const createTaskSchema = z.object({
  title: z.string().trim().min(1, '"title" cannot be empty.'),
  completed: z.boolean().default(false),
}).strict();

module.exports = createTaskSchema;
