import React, { useState } from "react";
import { Link } from "react-router-dom";

const Cart = () => {
  const [cartItems, setCartItems] = useState(
    JSON.parse(localStorage.getItem("cart"))?.map((item) => ({
      ...item,
      quantity: 1,
    })) || []
  );

  const updateQuantity = (index, delta) => {
    const updated = [...cartItems];
    updated[index].quantity = Math.max(1, updated[index].quantity + delta);
    setCartItems(updated);
  };

  const handleDelete = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8"style={{padding:'14px',margin:'10px'}}>
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-10"style={{margin:'10px'}}>
          Your Cart
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-slate-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row justify-between items-center border border-slate-200 rounded-xl p-5"
              style={{margin:'10px'}}>
                <div className="flex items-center gap-5 w-full sm:w-auto"style={{margin:'10px'}}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-28 h-28 object-cover rounded-lg"style={{margin:'10px'}}
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800"style={{margin:'10px'}}>
                      {item.name}
                    </h3>
                    <p className="text-slate-500 text-sm mb-2"style={{margin:'10px'}}>₹{item.price}</p>

                  
                    <div className="flex items-center gap-3 mb-4"style={{margin:'10px'}}>
                      <button
                        onClick={() => updateQuantity(index, -1)}
                        className="bg-slate-200 rounded-md px-2 py-1 text-slate-700"
                      style={{margin:'10px'}}>
                        <i className="fa-solid fa-minus"></i>
                      </button>
                      <span className="text-slate-800 font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(index, 1)}
                        className="bg-slate-200 rounded-md px-2 py-1 text-slate-700"
                      >
                        <i className="fa-solid fa-plus"style={{margin:'10px'}}></i>
                      </button>
                    </div>

                  
                    <Link to={`/checkout?productId=${item.productId}`}>
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold shadow-md transition"style={{margin:'10px'}}>
                        Buy Now
                      </button>
                    </Link>
                  </div>
                </div>

             
                <button
                  onClick={() => handleDelete(index)}
                  className="text-red-500 text-lg mt-4 sm:mt-0"
                >
                  <i className="fa-solid fa-trash"></i>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
