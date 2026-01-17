import { registerAs } from "@nestjs/config";

export default registerAs('database', () => ({
  name: process.env.DB_NAME,
  host: process.env.DB_HOST,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 3306
}));