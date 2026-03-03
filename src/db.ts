import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",          // your mysql username
  password: "test123",  // your mysql password
  database: "productdb",
  waitForConnections: true,
  connectionLimit: 10,
});