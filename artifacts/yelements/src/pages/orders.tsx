import { useEffect, useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);

  useEffect(() => {
    const token = localStorage.getItem("yelements_token");

    fetch("http://localhost:3000/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`, // ✅ FIXED (important)
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <AppLayout>
        <div className="p-6">Loading orders...</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">My Orders</h1>

        {orders.length === 0 && <p>No orders found</p>}

        {orders.map((o) => (
          <div key={o.id} className="border p-4 mb-4 rounded shadow-sm">
            <p><b>Order ID:</b> #{o.id}</p>
            <p><b>Status:</b> {o.status}</p>
            <p><b>Total:</b> {formatINR(o.total)}</p>

            {/* 🔥 ADDRESS */}
            <p className="text-sm text-gray-600 mt-2">
              {o.shippingAddress}
            </p>

            {/* 🔥 ACTIONS */}
            <div className="mt-3 flex gap-2">
              <button
                className="bg-green-600 text-white px-3 py-1 rounded"
                onClick={() => (location.href = `/tracking?id=${o.id}`)}
              >
                Track 🚚
              </button>

              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Rebuy 🔁
              </button>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}