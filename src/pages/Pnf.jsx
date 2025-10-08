import React from "react";
import { Link } from "react-router-dom";

const Pnf = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 px-4">
      <h1 className="text-5xl font-bold text-blue-700 mb-4">404</h1>
      <p className="text-lg text-slate-600 mb-6">Oops! Page not found.</p>
      <Link to="/">
        <button className="bg-blue-600 text-white  hover:bg-blue-700 transition">
          Go Home
        </button>
      </Link>
    </div>
  );
};

export default Pnf;
