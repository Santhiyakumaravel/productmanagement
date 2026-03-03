import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

const API = "http://localhost:5000/products";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [editId, setEditId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await fetch(API);
    const data = await res.json();
    if (Array.isArray(data)) setProducts(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
    };

    if (editId) {
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setEditId(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setForm({ name: "", price: "", stock: "" });
    fetchProducts();
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Delete this product?")) {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      fetchProducts();
    }
  };

  const handleEdit = (p: Product) => {
    setForm({
      name: p.name,
      price: p.price.toString(),
      stock: p.stock.toString(),
    });
    setEditId(p.id);
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      {/* 🔹 DASHBOARD CONTAINER */}
      <div className="card shadow mb-4">
        <div className="card-body text-center">
          <h4 className="mb-3">Dashboard Summary</h4>
          <div className="row">
            <div className="col-md-6">
              <div className="bg-primary text-white p-3 rounded">
                Total Products: {products.length}
              </div>
            </div>
            <div className="col-md-6">
              <div className="bg-success text-white p-3 rounded">
                Total Stock: {products.reduce((sum, p) => sum + p.stock, 0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔹 FORM CONTAINER */}
      <div className="card shadow mb-4">
        <div className="card-body">
          <h4 className="mb-3">
            {editId ? "Edit Product" : "Add Product"}
          </h4>

          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Product Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Price"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Stock"
                value={form.stock}
                onChange={(e) =>
                  setForm({ ...form, stock: e.target.value })
                }
                required
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 🔹 PRODUCT LIST CONTAINER */}
      <div className="card shadow">
        <div className="card-body">
          <h4 className="mb-3">Product List</h4>

          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search product..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <table className="table table-bordered table-hover text-center">
            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.stock}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default App;