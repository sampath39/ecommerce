import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  useStripe,
  useElements,
  CardElement,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe("pk_test_51THmXTC1y0CkzpW1UArjnY36fSn4isPFYrIgKKuKAZvK89r2D8l4UZ4lJVQ3BamI5fKkoaij4IHQiPttJD9Yuwma003RHXoaVn");

function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(false);

  // ✅ GET ADDRESS FROM URL
  const params = new URLSearchParams(window.location.search);
  const address = params.get("address") || "";

  // ✅ FETCH CART TOTAL
  useEffect(() => {
    async function fetchCart() {
      const res = await fetch("http://localhost:3000/api/cart", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();
      setAmount(data.subtotal || 0);
    }
    fetchCart();
  }, []);

  const handlePayment = async (e: any) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);

    try {
      // ✅ CREATE PAYMENT INTENT
      const res = await fetch(
        "http://localhost:3000/api/payment/create-payment-intent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ amount }),
        }
      );

      const { clientSecret } = await res.json();

      // ✅ CONFIRM PAYMENT
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
        },
      });

      if (result.error) {
        alert("❌ Payment failed");
        setLoading(false);
        return;
      }

      // ✅ CREATE ORDER AFTER PAYMENT
      await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
  amount,
  userId: localStorage.getItem("userId"), // or from auth
  address,
}),
      });

      alert("✅ Order placed!");
      window.location.href = "/dashboard";

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handlePayment} className="p-6 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Pay ₹{amount}</h2>

      <div className="border p-3 rounded mb-4">
        <CardElement />
      </div>

      <button
        type="submit"
        disabled={!stripe || loading}
        className="bg-black text-white px-4 py-2 w-full rounded"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </form>
  );
}

export default function PaymentPage() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}