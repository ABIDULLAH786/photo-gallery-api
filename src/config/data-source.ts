import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Photo } from "../entities/Photo";
import dotenv from "dotenv";

dotenv.config();
const dbOption = {
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [User, Photo],
  synchronize: true, // in production -> false + migrations
}

console.log({ dbOption })
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [User, Photo],
  synchronize: true, // in production -> false + migrations
});
