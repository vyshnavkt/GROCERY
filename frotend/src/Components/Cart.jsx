import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = ({ cartItems, onRemoveItem }) => {
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => {
    const price = Number(item.price.replace(/[^0-9]/g, ""));
    return acc + price * (item.quantity || 1);
  }, 0);

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const payload = cartItems.map((item) => ({
        user: 1,
        product_name: item.name,
        price: Number(item.price.replace(/[^0-9]/g, "")),
        quantity: item.quantity,
        image: item.image,
      }));

      await axios.post("http://127.0.0.1:8000/cart/checkout/", payload);

      alert("Checkout successful!");
      navigate("/thank-you");
    } catch (error) {
      console.error("Checkout Error:", error);
      alert("Failed to send cart to server.");
    }
  };

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>

      {cartItems.length === 0 ? (
        <h4>Your cart is empty.</h4>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-details">
                <h3>{item.name}</h3>
                <p>{item.price}</p>
                <p>Qty: {item.quantity}</p>
              </div>
              <button onClick={() => onRemoveItem(item.id)}>Remove</button>
            </div>
          ))}

          <h3 className="total">Total: ₹{totalPrice}</h3>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;

