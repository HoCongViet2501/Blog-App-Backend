import { config } from 'dotenv';
import { z } from 'zod';
config();
const EnvSchema = z.object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().default(3000),
    LOG_LEVEL: z.string().optional(),
});
export const env = EnvSchema.parse(process.env);
