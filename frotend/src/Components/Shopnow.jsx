import React, { useState } from "react";
import "./Shopnow.css";
import Cart from "./Cart";

const products = [
  { id: 1, name: "Fresh Orange", price: "₹120/kg", image: "https://cdn.britannica.com/24/174524-050-A851D3F2/Oranges.jpg" },
  { id: 2, name: "Organic Tomatoes", price: "₹90/kg", image: "https://images-prod.healthline.com/hlcmsresource/images/AN_images/tomatoes-1296x728-feature.jpg" },
  { id: 3, name: "Green Spinach", price: "₹60/bundle", image: "https://tse1.mm.bing.net/th/id/OIP.S9SFd_JsGhDlr8pWP6_N_QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, name: "Bananas", price: "₹60/kg", image: "https://parade.com/.image/t_share/MTkyNTIwNTg2NzMwMTUzNTA4/how-to-keep-bananas-fresh.jpg" },
  { id: 5, name: "Carrot", price: "₹50/kg", image: "https://image.freepik.com/free-photo/carrots-fresh-organic-carrots-fresh-garden-carrots-bunch-fresh-organic-carrots-market_1391-238.jpg" },
  { id: 6, name: "Milk", price: "₹50/ltr", image: "https://tse1.mm.bing.net/th/id/OIP.Rg0qHJL6QqAg5O2kbqBzWQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 7, name: "Eggs", price: "₹50/dozen", image: "https://static.freshtohome.com/cdn-cgi/image/width=400/https://static.freshtohome.com/media/catalog/product/9/_/9.jpg" },
  { id: 8, name: "Chilli", price: "₹30/kg", image: "https://tasteofnusa.com/wp-content/uploads/2023/04/curly-green-chili-2.jpg" },
  { id: 9, name: "Onion", price: "₹90/kg", image: "https://th.bing.com/th/id/R.e6937d249dc95920921994163e4dab69?rik=eG381G2GHhRwvA&riu=http%3a%2f%2f4.bp.blogspot.com%2f-ZgO8JEjCGPg%2fUCiKLMyzA4I%2fAAAAAAAADCA%2friL5eSPL8bs%2fs1600%2ffile0001628903495.jpg&ehk=GDPe2o3NHiKpOm7wc668vQHIGwgWqXTXdcJ0%2fPpn8kY%3d&risl=&pid=ImgRaw&r=0" },
  { id: 10, name: "Fresh Chicken", price: "₹190/kg", image: "https://tse1.explicit.bing.net/th/id/OIP.3B4SQMFF7BST2jz2UCjrxgHaFu?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 11, name: "Cabage", price: "₹40/kg", image: "https://tse1.mm.bing.net/th/id/OIP.5nzXsxYo6k6ae19uR3LkrAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 12, name: "Apple", price: "₹100/kg", image: "https://th.bing.com/th/id/OIP.FBaBaFt89fL-n-A_my1eSQHaE8?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 13, name: "Cucumber", price: "₹70/kg", image: "https://tse2.mm.bing.net/th/id/OIP.qbRVMJDspnzsOYtIPMi-cwHaD4?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 14, name: "Salt", price: "₹20/kg", image: "https://tse2.mm.bing.net/th/id/OIP.2FMG9e7a9b4pcb5G8m3d8wHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 15, name: "Coconut oil", price: "₹120/ltr", image: "https://img.lazcdn.com/g/p/f3d5c243dba47f4280bf70fd72c86b0e.jpg_720x720q80.jpg" },
];

const Shopnow = () => {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    const exist = cartItems.find((item) => item.id === product.id);
    if (exist) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <div className="main1">
      <div className="shop-header">
        <h2>Fresh & Organic Products</h2>
        <button className="cart-toggle" onClick={() => setShowCart(!showCart)}>
          View Cart ({cartItems.length})
        </button>


      </div>

      {showCart ? (
        <Cart cartItems={cartItems} onRemoveItem={removeItem} />
      ) : (
        <div className="product-grid">
          {products.map((item) => (
            <div className="product-card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.price}</p>
              <button onClick={() => addToCart(item)}>Add to Cart</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shopnow;
