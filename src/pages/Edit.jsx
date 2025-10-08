import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductAPI, updateProductAPI } from '../services/allAPI';
import Swal from 'sweetalert2';

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
  });

  const [loading, setLoading] = useState(true);


  const fetchProduct = async () => {
    try {
      const response = await getProductAPI(`/${id}`);
      if (response.status === 200) {
        setFormData(response.data);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Not Found',
          text: 'Product not found.',
        });
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedData = {
      name: formData.name.trim(),
      price: formData.price.trim(),
      category: formData.category.trim(),
      image: formData.image.trim(),
    };

    if (!trimmedData.name || !trimmedData.price || !trimmedData.category || !trimmedData.image) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Fields',
        text: 'Please fill in all fields.',
      });
      return;
    }

    try {
      const result = await updateProductAPI(id, trimmedData);
      if (result.status === 200) {
        Swal.fire({
          icon: 'success',
          title: 'Updated',
          text: 'Product updated successfully!',
        }).then(() => {
          navigate('/product'); // ✅ Only after user clicks OK
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Update Failed',
          text: 'Could not update product.',
        });
      }
    } catch (error) {
      console.error('Error updating product:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-8 sm:p-10" style={{padding:'10px'}}>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Edit Product</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading product...</p>
        ) : (
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
       
            <div>
              <label className="block text-gray-700 font-medium mb-2">Product Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Stylish Sneakers"
                className="w-full border border-gray-300 rounded-xl px-5 py-3"
              />
            </div>

        
            <div>
              <label className="block text-gray-700 font-medium mb-2">Price (₹)</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 2499"
                className="w-full border border-gray-300 rounded-xl px-5 py-3"
              />
            </div>

           
            <div>
              <label className="block text-gray-700 font-medium mb-2">Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                placeholder="e.g. Shoes, Clothing"
                className="w-full border border-gray-300 rounded-xl px-5 py-3"
              />
            </div>

           
            <div>
              <label className="block text-gray-700 font-medium mb-2">Product Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="http://example.com/image.jpg"
                className="w-full border border-gray-300 rounded-xl px-5 py-3"
              />
            </div>

       
            <button
              type="submit"
              className="mt-6 bg-purple-500 text-white font-semibold py-3 rounded-xl hover:bg-purple-600 transition"
            >
              Update Product
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Edit;
