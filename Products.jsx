import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../products/productThunks";
import { Link } from "react-router-dom";

const Products = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
        🛍 Our Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {items && items.length > 0 ? (
          items.map((product) => (
            <div
              key={product.id}
              className="bg-white/70 backdrop-blur-md rounded-2xl shadow-md 
              border border-gray-100 overflow-hidden group
              transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              {/* IMAGE */}
              <div className="h-52 flex items-center justify-center bg-gradient-to-b from-white to-gray-100 overflow-hidden">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-full object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>

              {/* CONTENT */}
              <div className="p-4 space-y-2">
                <span className="text-xs bg-indigo-100 text-indigo-600 px-2 py-1 rounded-full">
                  {product.category}
                </span>

                <h2 className="text-sm font-semibold text-gray-700 line-clamp-1">
                  {product.title}
                </h2>

                <p className="text-lg font-bold text-indigo-600">
                  ₹{product.price}
                </p>

                <Link
                  to={`/product/${product.id}`}
                  className="block text-center bg-gradient-to-r from-indigo-500 to-purple-600
                  text-white py-2 rounded-xl hover:opacity-90 transition-all duration-300
                  hover:scale-105 shadow-md"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-4 text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
};

export default Products;