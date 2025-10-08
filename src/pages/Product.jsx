import React, { useEffect, useState } from 'react';
import Productcard from '../components/Productcard';
import { getProductAPI } from '../services/allAPI';

const Product = () => {
  const [products, setProducts] = useState([]);
  const role = localStorage.getItem("role") || "customer";

  const fetchProducts = async () => {
    try {
      const response = await getProductAPI();
      if (response.status === 200) {
        setProducts(response.data);
      } else {
        console.error("Failed to fetch products:", response);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="mx-auto bg-slate-50" style={{ padding: '40px' }}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <Productcard
            key={product.id}
            role={role}
            productId={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
            image={product.image}
            onDelete={fetchProducts}
          />
        ))}
      </div>
    </div>
  );
};

export default Product;
