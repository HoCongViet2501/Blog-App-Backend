import { config } from 'dotenv';
import { z } from 'zod';

config();

const EnvSchema = z.object({
	NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
	PORT: z.coerce.number().default(3000),
	LOG_LEVEL: z.string().optional(),
	JWT_SECRET: z.string().default('your-super-secret-jwt-key-change-this-in-production'),
	JWT_EXPIRES_IN: z.string().default('24h'),
	JWT_REFRESH_SECRET: z.string().default('your-super-secret-refresh-key-change-this-in-production'),
	JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = EnvSchema.parse(process.env);
