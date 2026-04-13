import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";
import { setUser } from "../features/auth/authSlice";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ProductDetails from "../pages/ProductDetails";
import Cart from "../pages/Cart";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Checkout from "../pages/Checkout";
import Order from "../pages/Order";
import ProtectedRoute from "./ProtectedRoute";
import Navbar from "../components/Navbar";
import MainLayout from "../layouts/MainLayout";
import Success from "../pages/Success";
import { Link } from "react-router-dom";

const AppRoutes = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(
          setUser({
            uid: user.uid,
            email: user.email,
          }),
        );
      }
    });
    return () => unsubscribe();
  }, [dispatch]);
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Protected Route */}
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />

          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/orders"
            element={
              <ProtectedRoute>
                <Order />
              </ProtectedRoute>
            }
          />
        </Route>
     

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/success" element={<Success />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;