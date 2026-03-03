import { Router } from "express";
import { pool } from "../db";

const router = Router();

/* GET ALL PRODUCTS */
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM products");
    res.json(rows);
  } catch (err) {
    console.error("GET ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

/* ADD PRODUCT */
router.post("/", async (req, res) => {
  try {
    const { name, price, stock } = req.body;

    await pool.query(
      "INSERT INTO products (name, price, stock) VALUES (?, ?, ?)",
      [name, price, stock]
    );

    res.json({ message: "Product Added" });
  } catch (err) {
    console.error("POST ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

/* UPDATE PRODUCT */
router.put("/:id", async (req, res) => {
  try {
    const { name, price, stock } = req.body;
    const { id } = req.params;

    await pool.query(
      "UPDATE products SET name=?, price=?, stock=? WHERE id=?",
      [name, price, stock, id]
    );

    res.json({ message: "Product Updated" });
  } catch (err) {
    console.error("PUT ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

/* DELETE PRODUCT */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query("DELETE FROM products WHERE id=?", [id]);

    res.json({ message: "Product Deleted" });
  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;