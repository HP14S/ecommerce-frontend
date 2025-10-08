import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const role = localStorage.getItem("role") || "customer";

  const handleSearchClick = () => {
    navigate('/product');
  };

  return (
    <header
      className="bg-yellow-100 shadow-md flex justify-between items-center"
      style={{
        padding: '12px 24px',
        borderBottom: '1px solid #e5e7eb',
      }}
    >
     
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1
          className="text-2xl font-extrabold tracking-wide"
          style={{ color: '#1e3a8a', marginRight: '1rem' }}
        >
          MyShop
        </h1>
      </Link>

     
      {!isHome && (
        <nav className="flex items-center gap-6">
         
          {role === "customer" && (
            <Link
              to="/wishlist"
              className="flex items-center gap-2 cursor-pointer hover:text-pink-700 transition"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-heart text-pink-600 text-lg"></i>
              <span className="font-medium text-pink-600">Wishlist</span>
            </Link>
          )}

        
          {role === "customer" && (
            <Link
              to="/cart"
              className="flex items-center gap-2 cursor-pointer hover:text-green-700 transition"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-cart-plus text-green-600 text-lg"></i>
              <span className="font-medium text-green-600">Cart</span>
            </Link>
          )}

        
          <input
            type="text"
            placeholder="Search..."
            onClick={handleSearchClick}
            className="border border-gray-300 rounded px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
            style={{ minWidth: '140px' }}
          />

          
          {role === "admin" && (
            <Link
              to="/add-product"
              className="flex items-center gap-2 cursor-pointer hover:text-blue-700 transition"
              style={{ textDecoration: 'none' }}
            >
              <i className="fas fa-plus text-blue-600 text-lg"></i>
              <span className="font-medium text-blue-600">Add Product</span>
            </Link>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
