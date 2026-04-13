import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authThunks";
import { clearAuthError } from "../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     toast.success("Registration successful! Please login.");

  //     setFormData({
  //       email: "",
  //       password: "",
  //     });
  //     navigate("/login");
  //   }
  // }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    dispatch(clearAuthError());
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(registerUser(formData)).unwrap();

      toast.success("Registration successful! Please login.");

      setFormData({
        email: "",
        password: "",
      });
      navigate("/login");
    } catch (error) {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2x1 shadow-xl p-8">
        <h2 className="text-3x1 font-bold text-white text-center mb-6">
          Create Account
        </h2>

        {error && (
          <p className="bg-red-500/80 text-white text-sm p-2 rounded mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-white mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-white"
              placeholder="example@test.com"
            />
          </div>

          <div>
            <label className="block text-white mb-1">Password</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-white"
              placeholder="........."
            />
          </div>

          <button className="w-full bg-white text-purple-700 font-semibold py-2 rounded-lg hover:bg-gray-200 transition">
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        <p className="text-white text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="underline font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
