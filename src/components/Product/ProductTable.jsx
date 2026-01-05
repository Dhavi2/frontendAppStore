import React from "react";
import { mobileProducts } from "../../data/product";
const ProductTable = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Product List (Table View)</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px"
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f5f5f5" }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Product Name</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Color</th>
          </tr>
        </thead>

        <tbody>
          { mobileProducts.map((product) => (
            <tr key={product.id}>
              <td style={tdStyle}>{product.id}</td>
              <td style={tdStyle}>{product.name}</td>
              <td style={tdStyle}>₹{product.price.toLocaleString()}</td>
              <td style={tdStyle}>{product.color}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const thStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  textAlign: "left"
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "10px"
};

export default ProductTable;
