const { z } = require('zod');

const updateTaskSchema = z
  .object({
    title: z.string().trim().min(1, '"title" cannot be empty.').optional(),
    completed: z.boolean().optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: 'Provide at least one updatable field.' }
  );

module.exports = updateTaskSchema;
