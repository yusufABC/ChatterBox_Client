import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = ({ membership, price, userEmail, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ Create PaymentIntent on backend
      const amount = price * 100; // convert to cents
      const { data } = await axiosSecure.post("/create-payment-intent", {
        membership,
        amount,
        email: userEmail,
      });

      // 2️⃣ Confirm Card Payment
      const { paymentIntent, error } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: { email: userEmail },
        },
      });

      if (error) {
        Swal.fire("Error", error.message, "error");
      } else if (paymentIntent.status === "succeeded") {
        Swal.fire("Success", `Payment successful! You are now a ${membership} member.`, "success");

        // 3️⃣ Update membership on backend
     await axiosSecure.patch(`/users/membership/${userEmail.toLowerCase()}`, { membership });

        onSuccess && onSuccess(); // optional callback
      }
    } catch (err) {
      console.error(err);
      Swal.fire("Error", "Payment failed. Try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CardElement className="p-4 border border-gray-300 rounded-lg" />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold"
        disabled={!stripe || loading}
      >
        {loading ? "Processing..." : `Pay ${price} USD`}
      </button>
    </form>
  );
};

export const StripeCheckout = ({ membership, price, userEmail }) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm membership={membership} price={price} userEmail={userEmail} />
  </Elements>
);
