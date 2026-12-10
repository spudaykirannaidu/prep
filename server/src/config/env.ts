import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL ?? '',
  jwtSecret: process.env.JWT_SECRET || 'prepai_dev_secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
