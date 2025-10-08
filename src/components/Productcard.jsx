import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { deleteProductAPI } from "../services/allAPI";

const Productcard = ({ role, productId, name, price, category, image, onDelete }) => {
  const [showAdminActions, setShowAdminActions] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const navigate = useNavigate();

const handleAddToCart = () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

  const item = { productId, name, price, category, image };

 
  const alreadyInCart = cart.some((p) => p.productId === productId);
  if (!alreadyInCart) {
    localStorage.setItem("cart", JSON.stringify([...cart, item]));
  }

  const updatedWishlist = wishlist.filter((p) => p.productId !== productId);
  localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

  setWishlisted(false);
  navigate("/cart");
};


 const handleAddToWishlist = () => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const exists = wishlist.some((item) => item.productId === productId);

  if (!exists) {
    const item = { productId, name, price, category, image };
    localStorage.setItem("wishlist", JSON.stringify([...wishlist, item]));
    setWishlisted(true);
  }

  navigate("/wishlist");
};


  const handleDelete = async () => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'This product will be permanently deleted.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
    });

    if (confirm.isConfirmed) {
      const result = await deleteProductAPI(productId);
      if (result.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Product has been removed.',
        });
        onDelete();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Delete Failed',
          text: 'Could not delete product.',
        });
      }
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${productId}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden w-full max-w-[320px] flex flex-col">
      <div className="relative w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
        />

        {role === "customer" && (
          <button
            className={`absolute top-3 left-3 rounded-full p-2 shadow transition ${
              wishlisted ? "bg-rose-200" : "bg-white hover:bg-pink-100"
            }`}
            onClick={handleAddToWishlist}
          >
            <i
              className={`text-lg ${
                wishlisted
                  ? "fas fa-heart text-rose-600"
                  : "far fa-heart text-pink-500"
              }`}
            ></i>
          </button>
        )}

        {role === "admin" && (
          <button
            className="absolute top-3 left-3 bg-white rounded-full p-2 shadow hover:bg-blue-100 transition"
            onClick={() => setShowAdminActions(!showAdminActions)}
          >
            <i className="fas fa-ellipsis-v text-blue-600 text-lg"></i>
          </button>
        )}

        {role === "admin" && showAdminActions && (
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={handleEdit}
              className="bg-amber-500 text-white p-2 rounded-full shadow hover:bg-amber-600 transition"
            >
              <i className="fas fa-edit text-sm"></i>
            </button>
            <button
              onClick={handleDelete}
              className="bg-red-500 text-white p-2 rounded-full shadow hover:bg-red-600 transition"
            >
              <i className="fas fa-trash-alt text-sm"></i>
            </button>
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h2 className="text-lg font-semibold text-gray-800 mb-1">{name}</h2>
        <p className="text-sm text-gray-500 mb-2">Category: {category}</p>
        <p className="text-xl font-bold text-blue-600 mb-4">₹{price}</p>

        {role === "customer" && (
          <div className="flex gap-2 mt-auto">
            <Link to={`/view/${productId}`} className="flex-1">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                View Details
              </button>
            </Link>
            <button
              onClick={handleAddToCart}
              className="flex-1 w-full bg-green-500 text-white py-2 rounded-lg font-medium hover:bg-green-600 transition"
            >
              Add to Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Productcard;
