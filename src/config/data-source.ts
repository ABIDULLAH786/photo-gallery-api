import { DataSource } from "typeorm";
import { User } from "../entities/User";
import { Photo } from "../entities/Photo";
import dotenv from "dotenv";

dotenv.config();
const dbOption = {
  // type: "postgres",
  // host: process.env.DB_HOST,
  // port: Number(process.env.DB_PORT),
  // username: process.env.DB_USER,
  // password: process.env.DB_PASS,
  // database: process.env.DB_NAME,
  // entities: [User, Photo],
  // synchronize: true, // in production -> false + migrations
  
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",             // 👈 change this to your MySQL username
  password: "root",    // 👈 change this to your MySQL password
  database: "photo_gallery_db", // 👈 your local db name
  synchronize: true,            // Auto-creates tables in dev
  logging: false,
  entities: [User, Photo],      // Add all your entity classes here
  migrations: [],
  subscribers: [],
}

// console.log({ dbOption })
export const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",             // 👈 change this to your MySQL username
  password: "root",    // 👈 change this to your MySQL password
  database: "photo_gallery_db", // 👈 your local db name
  synchronize: true,            // Auto-creates tables in dev
  logging: false,
  entities: [User, Photo],      // Add all your entity classes here
  migrations: [],
  subscribers: [],
});
