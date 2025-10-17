import { useState, useEffect } from "react";

export default function ProductForm({ onSave, editProduct, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
  });

  useEffect(() => {
    if (editProduct) {
      setFormData({
        name: editProduct.name || "",
        description: editProduct.description || "",
        price: editProduct.price || "",
        quantity: editProduct.quantity || "",
      });
    } else {
      setFormData({ name: "", description: "", price: "", quantity: "" });
    }
  }, [editProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const product = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    };

    onSave(product);
    setFormData({ name: "", description: "", price: "", quantity: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "2rem" }}>
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
        required
        min={0}
      />
      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={formData.quantity}
        onChange={handleChange}
        required
        min={0}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />
      <button type="submit">{editProduct ? "Update" : "Add"}</button>
      {editProduct && (
        <button type="button" onClick={onCancel} style={{ marginLeft: "0.5rem" }}>
          Cancel
        </button>
      )}
    </form>
  );
}
