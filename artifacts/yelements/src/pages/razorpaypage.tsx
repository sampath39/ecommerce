import { useEffect } from "react";
import { useLocation } from "wouter";

export default function RazorpayPage() {
  const [, setLocation] = useLocation();

  const amount = 500; // 🔥 replace with cart total later

  const handlePay = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("yelements_token")}`,
        },
        body: JSON.stringify({
          amount,
          address: "Test Address",
        }),
      });

      const order = await res.json();

      if (!order.id) {
        alert("Order creation failed");
        return;
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: "INR",
        order_id: order.id,

        handler: async function (response: any) {
          const verify = await fetch("http://localhost:3000/api/razorpay/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("yelements_token")}`,
            },
            body: JSON.stringify(response),
          });

          const data = await verify.json();

          if (data.success) {
            alert("✅ Payment Success");
            setLocation("/dashboard");
          } else {
            alert("❌ Verification failed");
          }
        },

        prefill: {
          name: "User",
          email: "test@test.com",
        },

        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      alert("Payment Failed");
    }
  };

  // 🔥 Auto open payment when page loads
  useEffect(() => {
    handlePay();
  }, []);

  return (
    <div className="p-10 text-center">
      <h1>Redirecting to Razorpay...</h1>
    </div>
  );
}