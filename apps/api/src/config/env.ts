import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  API_PORT: z.coerce.number().default(3001),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_SECRET: z.string().min(16),
  JWT_EXPIRES_IN: z.string().default('7d'),
  FRONTEND_URL: z.string().url().default('http://localhost:5173'),
  ML_ENGINE_URL: z.string().url().default('http://localhost:8001'),
  ML_ENGINE_API_KEY: z.string().default('dev_key'),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  PAYMENT_ADAPTER: z.enum(['mock', 'razorpay']).default('mock'),
  LOGISTICS_ADAPTER: z.enum(['mock', 'delhivery', 'porter']).default('mock'),
  NOTIFICATION_ADAPTER: z.enum(['mock', 'whatsapp']).default('mock'),
  RAZORPAY_KEY_ID: z.string().optional(),
  RAZORPAY_KEY_SECRET: z.string().optional(),
  DELHIVERY_API_KEY: z.string().optional(),
  PORTER_API_KEY: z.string().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().optional(),
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
