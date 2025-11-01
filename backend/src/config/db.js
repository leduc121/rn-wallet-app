import {neon} from "@neondatabase/serverless";
import "dotenv/config";


//this create connection with db using DB URL from .env file
export const sql = neon(process.env.DATABASE_URL);

export async function initDB() {
  try {
    await sql`CREATE TABLE IF NOT EXISTS transactions(
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      category VARCHAR(100) NOT NULL,
      created_at DATE NOT NULL DEFAULT CURRENT_DATE
    )`
  }
  catch (error) {
    console.error("Error initializing database: ", error);
    process.exit(1); //stauts code 1 means failure, 0 means success
  }
}