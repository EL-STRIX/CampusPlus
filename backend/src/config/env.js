require('dotenv').config();

const DEFAULT_DEV_JWT_SECRET = 'campusplus_dev_secret_key';
const nodeEnv = process.env.NODE_ENV || 'development';
const configuredJwtSecret = process.env.JWT_SECRET ? process.env.JWT_SECRET.trim() : '';

if (nodeEnv === 'production' && (!configuredJwtSecret || configuredJwtSecret === DEFAULT_DEV_JWT_SECRET)) {
  throw new Error('FATAL: JWT_SECRET must be set to a strong unique secret in production.');
}

const env = {
  NODE_ENV: nodeEnv,
  PORT: parseInt(process.env.PORT || '5000', 10),
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: configuredJwtSecret || DEFAULT_DEV_JWT_SECRET,
  JWT_EXPIRY: process.env.JWT_EXPIRY || '8h',
  UPLOAD_DIR: process.env.UPLOAD_DIR || './uploads',
  MAX_UPLOAD_SIZE_MB: parseInt(process.env.MAX_UPLOAD_SIZE_MB || '5', 10),
  RATE_LIMIT_WINDOW_MINUTES: parseInt(process.env.RATE_LIMIT_WINDOW_MINUTES || '60', 10),
  RATE_LIMIT_MAX_REQUESTS: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '10', 10),
  CORS_ALLOWED_ORIGINS: (process.env.CORS_ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:5174')
    .split(',')
    .map((origin) => origin.trim()),
  CAMPUS_TIMEZONE: process.env.CAMPUS_TIMEZONE || 'Asia/Kolkata',
};

module.exports = env;
