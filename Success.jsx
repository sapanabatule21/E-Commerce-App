import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";

const Success = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
      <h2 className="text-3xl font-bold text-green-600">
        Payment Successful 🎉
      </h2>

      <p className="mt-2 text-gray-700 font-semibold">
        Your order has been placed.
      </p>
    </div>
  );
};

export default Success;