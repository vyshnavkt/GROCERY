import React from "react";
import "./Cart.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const Cart = ({ cartItems, onRemoveItem }) => {
  const totalPrice = cartItems.reduce((acc, item) => {
    const price = parseInt(item.price.replace(/₹|\/.*/g, ""));
    return acc + price * (item.quantity || 1);
  }, 0);

  // ✅ Send cart data to Django backend when user checks out
const navigate = useNavigate();

const handleCheckout = async () => {
  if (cartItems.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  try {
    for (let item of cartItems) {
      await axios.post("http://127.0.0.1:8000/cart/checkout/", {
      // await axios.post("http://127.0.0.1:8000/api/cart/add/", {

        user: 1,
        product_name: item.name,
        price: parseInt(item.price.replace(/₹|\/.*/g, "")),
        quantity: item.quantity,
        image: item.image,
      });
    }

    alert("✅ Checkout successful!");
    navigate("/thank-you"); // ✅ redirect after success
  } catch (error) {
    console.error("Error during checkout:", error);
    alert("❌ Failed to send cart to server.");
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
