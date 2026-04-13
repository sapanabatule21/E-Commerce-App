import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { setUser } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = async () => {
    await signOut(auth);
    dispatch(setUser(null));
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-md shadow-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          🛍 E-Comm
        </Link>

        {/* LINKS */}
        <div className="flex items-center gap-6 text-gray-700 font-medium">

          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>

          {/* CART */}
          <Link to="/cart" className="relative">
            Cart
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
              {cartCount}
            </span>
          </Link>

          <Link
            to="/checkout"
            className="bg-indigo-600 text-white px-3 py-2 rounded-lg"
          >
            Checkout
          </Link>

          {/* LOGIN / LOGOUT */}
          {user ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-green-500 text-white px-3 py-2 rounded-lg"
            >
              Login
            </Link>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;