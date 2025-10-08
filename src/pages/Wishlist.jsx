import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const navigate = useNavigate();
  const [wishlistItems, setWishlistItems] = useState(
    JSON.parse(localStorage.getItem("wishlist")) || []
  );

  const handleAddToCart = (item) => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    
    const alreadyInCart = cart.some((p) => p.productId === item.productId);
    if (!alreadyInCart) {
      localStorage.setItem("cart", JSON.stringify([...cart, item]));
    }

   
    const updatedWishlist = wishlistItems.filter(
      (p) => p.productId !== item.productId
    );
    setWishlistItems(updatedWishlist);
    localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-slate-100 px-5 py-20">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl mx-auto p-8" style={{ padding: "10px" }}>
        <h2 className="text-3xl font-bold text-center text-slate-800 mb-8" style={{ margin: "10px" }}>
          Your Wishlist
        </h2>

        {wishlistItems.length === 0 ? (
          <p className="text-center text-slate-500">Your wishlist is empty.</p>
        ) : (
          wishlistItems.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border border-slate-200 rounded-xl p-5 mb-8"
            >
              <div className="flex items-center gap-5" style={{ margin: "10px" }}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-lg"
                />
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {item.name}
                  </h3>
                  <p className="text-slate-500 text-sm mb-1">
                    Category: {item.category}
                  </p>
                  <p className="text-blue-600 font-bold">₹{item.price}</p>
                </div>
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                className="bg-green-500 text-white px-3 py-2 rounded font-medium hover:bg-green-600 transition"
                style={{ padding: "10px" }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Wishlist;
