import { useState, useEffect } from "react";
import ProductForm from "./ProductForm";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [editProduct, setEditProduct] = useState(null);

  const BASE_URL = "http://localhost:2006/products";

  // Load all products
  const loadProducts = async () => {
    try {
      const res = await fetch(`${BASE_URL}/view`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to load products:", err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Save (Add or Update)
  const handleSave = async (product) => {
    try {
      if (editProduct) {
        await fetch(`${BASE_URL}/${editProduct.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
        setEditProduct(null);
      } else {
        await fetch(BASE_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(product),
        });
      }
      loadProducts();
    } catch (err) {
      console.error("Failed to save product:", err);
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
      loadProducts();
    } catch (err) {
      console.error("Failed to delete product:", err);
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto" }}>
      <h2 style={{ textAlign: "center" }}>Product Management</h2>

      <ProductForm
        onSave={handleSave}
        editProduct={editProduct}
        onCancel={() => setEditProduct(null)}
      />

      {products.length === 0 ? (
        <p style={{ textAlign: "center", opacity: 0.7 }}>No products found.</p>
      ) : (
        <div>
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid gray",
                margin: "0.5rem 0",
                padding: "0.5rem",
                borderRadius: "8px",
              }}
            >
              <h3>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Quantity: {p.quantity}</p>
              <p>{p.description}</p>

              <div style={{ marginTop: "0.5rem" }}>
                <button
                  onClick={() => setEditProduct(p)}
                  style={{
                    marginRight: "0.5rem",
                    padding: "0.3rem 0.6rem",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(p.id)}
                  style={{
                    padding: "0.3rem 0.6rem",
                    backgroundColor: "#f44336",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
