import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const {
  MY_SQL_DB_HOST,
  MY_SQL_DB_USER,
  MY_SQL_DB_PASSWORD,
  MY_SQL_DB_PORT,
  MY_SQL_DB_DATABASE,
  MY_SQL_DB_CONNECTION_LIMIT
} = process.env;

if (!MY_SQL_DB_HOST || !MY_SQL_DB_USER || !MY_SQL_DB_DATABASE) {
  throw new Error("MySQL environment variables are not fully defined in .env");
}

const pool = mysql.createPool({
  host: MY_SQL_DB_HOST,
  user: MY_SQL_DB_USER,
  password: MY_SQL_DB_PASSWORD,
  port: Number(MY_SQL_DB_PORT) || 3306,
  database: MY_SQL_DB_DATABASE,
  connectionLimit: Number(MY_SQL_DB_CONNECTION_LIMIT) || 10
});

export default pool;