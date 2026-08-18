import React from "react";
import API from "../api";

const ProductCard = ({ product }) => {

  const addToCart = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      const response = await API.post(
        "/cart",
        {
          productId: product._id,
          quantity: 1
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      alert("Product added to cart!");

      console.log("Cart:", response.data);

    } catch (error) {
      console.error("Add to cart error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to add product to cart"
      );
    }
  };

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <h2>{product.name}</h2>

      <p>{product.description}</p>

      <h3>₹{product.price}</h3>

      <p>Category: {product.category}</p>

      <p>Stock: {product.stock}</p>

      <button onClick={addToCart}>
        Add to Cart
      </button>

    </div>
  );
};

export default ProductCard;