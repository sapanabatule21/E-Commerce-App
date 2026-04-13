import React from "react";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const STRIPE_PAYMENT_LINK =
  "https://buy.stripe.com/test_dRm4gB54Y8gSe7K4uGgYU00";

const Checkout = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleCheckout = () => {
    if(cartItems.length === 0){
      toast.error("Your cart is empty!")
      return;
    }

    toast.info("Redirecting to secure payment...");

    window.location.href = STRIPE_PAYMENT_LINK;
    // const stripe = await stripePromise;

    // await stripe.redirectToCheckout({
    //   lineItems: cartItems.map((item) => ({
    //     price_data: {
    //       currency: "inr",
    //       product_data: {
    //         name: item.title,
    //       },
    //       unit_amount: item.price * 100, //INR paise
    //     },
    //     quantity: item.quantity,
    //   })),
    //   mode: "payment",
    //   successUrl: window.location.origin + "/success",
    //   cancelUrl: window.location.origin + "/cart",
    // });
  };

  return (
    <div className="container mt-4">
      <h2>Checkout</h2>

      {cartItems.map((item) => (
        <div key={item.id} className="border rounded p-3 mb-2">
          <strong>{item.title}</strong>
          <p>Qty: {item.quantity}</p>
          <p>₹ {item.price}</p>
        </div>
      ))}

      <h4 className="mt-3">Total: ₹ {totalAmount}</h4>
<button
          onClick={handleCheckout}
          className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
          disabled={cartItems.length === 0}
        >
          Pay with Stripe
        </button>
        
    </div>
  );
};

export default Checkout;
