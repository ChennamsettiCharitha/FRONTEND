import React from "react";
import ProductList from "./components/ProductList";
import "./App.css"; // Import the CSS file

export default function App() {
  return (
    <div className="app-container">
      <div className="app-card">
        <h1 className="app-title">🛍️ ProductEase</h1>
        <ProductList />
      </div>
    </div>
  );
}
