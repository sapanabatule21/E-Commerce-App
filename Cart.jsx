import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h3 className="text-xl font-semibold">Cart is empty!</h3>

        <Link
          to="/products"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded
          transition-all duration-300 hover:scale-105 hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">

        <h1 className="text-2xl font-bold mb-6">My Cart</h1>

        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b py-4
            transition-all duration-300 hover:bg-gray-50 hover:scale-[1.01]"
          >
            {/* IMAGE */}
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 object-contain transition-transform duration-300 hover:scale-110"
            />

            {/* DETAILS */}
            <div className="flex-1 ml-4">
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-purple-600 font-bold">₹{item.price}</p>
            </div>

            {/* QTY */}
            <div className="flex items-center gap-2">
              <button
                className="px-3 py-1 bg-gray-200 rounded
                transition-all duration-200 hover:scale-110 hover:bg-gray-300"
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                -
              </button>

              <span className="font-semibold">{item.quantity}</span>

              <button
                className="px-3 py-1 bg-gray-200 rounded
                transition-all duration-200 hover:scale-110 hover:bg-gray-300"
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </button>
            </div>

            {/* REMOVE */}
            <button
              className="text-red-500 font-semibold ml-4
              transition-all duration-300 hover:scale-110 hover:text-red-700"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        ))}

        {/* TOTAL */}
        <div className="text-right mt-6">
          <p className="text-xl font-bold">
            Total: ₹{totalPrice.toFixed(2)}
          </p>

          <button
            className="text-red-500 font-semibold mt-2
            transition-all duration-300 hover:scale-105 hover:text-red-700"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>

          <div className="mt-4">
            <Link
              to="/checkout"
              className="bg-green-600 text-white px-4 py-2 rounded
              transition-all duration-300 hover:scale-105 hover:bg-green-700"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;