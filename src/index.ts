import express from "express";
import cors from "cors";
import { pool } from "./db";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/products", productRoutes);

app.listen(5000, async () => {
  console.log("Server running at http://localhost:5000");

  try {
    const [rows] = await pool.query("SELECT 1");
    console.log("Database connected successfully ✅");
  } catch (error) {
    console.error("Database connection failed ❌", error);
  }
});