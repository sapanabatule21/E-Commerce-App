import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchProductById } from "../products/productThunks";
import { clearSelectedProduct } from "../products/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedProduct, loading, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductById(id));

    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [dispatch, id]);

  if (loading || !selectedProduct) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading product...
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

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: selectedProduct.id,
        title: selectedProduct.title,
        price: selectedProduct.price,

        // ✅ SAFE IMAGE (IMPORTANT FIX)
        image:
          selectedProduct.thumbnail ||
          selectedProduct.image ||
          (selectedProduct.images && selectedProduct.images[0]),
      })
    );

    toast.success("Added to cart");
  };

  const productImage =
    selectedProduct.thumbnail ||
    selectedProduct.image ||
    (selectedProduct.images && selectedProduct.images[0]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* IMAGE */}
        <div className="flex justify-center items-center">
          <img
            src={productImage}
            alt={selectedProduct.title}
            className="h-96 object-contain"
          />
        </div>

        {/* DETAILS */}
        <div className="space-y-4">
          <span className="text-sm bg-purple-100 text-purple-600 px-3 py-1 rounded">
            {selectedProduct.category}
          </span>

          <h1 className="text-2xl font-bold text-purple-800">
            {selectedProduct.title}
          </h1>

          <p className="text-xl font-semibold text-purple-600">
            ₹{selectedProduct.price}
          </p>

          <p className="text-gray-600">
            {selectedProduct.description}
          </p>

          <div className="flex items-center gap-2">
            <span className="text-yellow-500 font-bold">
              ⭐ {selectedProduct.rating?.rate}
            </span>
            <span className="text-sm text-gray-500">
              ({selectedProduct.rating?.count} reviews)
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;