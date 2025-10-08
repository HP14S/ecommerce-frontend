import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleRoleClick = (role) => {
    localStorage.setItem("role", role);
    navigate("/product");
  };

  return (
    <div
      className="flex items-center justify-center"
      style={{
        height: '85vh',
        background: '#1e3a8a',
        padding: '20px',
      }}
    >
      <div
        className="shadow-3xl rounded-xl border border-gray-300 w-full max-w-xl bg-white"
        style={{
          padding: '50px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.1)',
          minHeight: '300px',
        }}
      >
       
        <h1
          className="text-3xl font-bold tracking-wide text-center"
          style={{ color: '#1e3a8a', marginBottom: '12px' }}
        >
          Welcome to MyShop
        </h1>
        <p
          className="text-sm text-gray-600 text-center italic"
          style={{ marginBottom: '28px' }}
        >
          “Shopping is an art — and you're the artist.”
        </p>

        <div
          className="flex justify-center gap-4"
          style={{ marginBottom: '32px' }}
        >
          <button
            onClick={() => handleRoleClick("customer")}
            className="text-white font-medium rounded px-4 py-2"
            style={{
              backgroundColor: '#22c55e',
              minWidth: '110px',
              cursor: 'pointer',
            }}
          >
            Customer
          </button>

          <button
            onClick={() => handleRoleClick("admin")}
            className="text-white font-medium rounded px-4 py-2"
            style={{
              backgroundColor: '#2563eb',
              minWidth: '110px',
              cursor: 'pointer',
            }}
          >
            Admin
          </button>
        </div>

     
        <div
          className="flex justify-center gap-6"
          style={{ marginTop: '40px', fontSize: '1.5rem' }}
        >
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800"
            style={{ cursor: 'pointer' }}
          >
            <i className="fab fa-facebook-f"></i>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-500 hover:text-sky-700"
            style={{ cursor: 'pointer' }}
          >
            <i className="fab fa-twitter"></i>
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-pink-500 hover:text-pink-700"
            style={{ cursor: 'pointer' }}
          >
            <i className="fab fa-instagram"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;
