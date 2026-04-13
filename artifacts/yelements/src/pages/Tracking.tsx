import {
  GoogleMap,
  Marker,
  DirectionsRenderer,
  useLoadScript,
} from "@react-google-maps/api";
import { useEffect, useState } from "react";

// Types
interface Location {
  lat: number;
  lng: number;
}

interface Order {
  id: number;
  status: string;
  otp?: string;
  shippingAddress?: string;
  items?: any[];
  total?: number;
}

// Fixed locations
const WAREHOUSE: Location = { lat: 17.385044, lng: 78.486671 };
const CUSTOMER: Location = { lat: 17.45, lng: 78.40 };

export default function Tracking() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  const [order, setOrder] = useState<Order | null>(null);
  const [driver, setDriver] = useState<Location | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [eta, setEta] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 📦 Fetch order by ID from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const orderId = params.get("id");

    if (!orderId) {
      setError("No order ID provided");
      setLoading(false);
      return;
    }

    const token = localStorage.getItem("yelements_token");
    if (!token) {
      setError("Not authenticated");
      setLoading(false);
      return;
    }

    fetch(`http://localhost:3000/api/orders/${orderId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Order not found");
        return res.json();
      })
      .then((data: Order) => {
        setOrder(data);
        // Start driver from warehouse (or from saved location if available)
        setDriver(WAREHOUSE);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 🚚 Simulate driver movement toward customer
  useEffect(() => {
    if (!driver || !order || order.status === "delivered") return;

    const interval = setInterval(() => {
      setDriver((prev) => {
        if (!prev) return prev;
        // Move 5% of the remaining distance each step
        const newLat = prev.lat + (CUSTOMER.lat - prev.lat) * 0.05;
        const newLng = prev.lng + (CUSTOMER.lng - prev.lng) * 0.05;
        return { lat: newLat, lng: newLng };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [driver, order]);

  // 🧭 Get route and ETA from current driver position to customer
  useEffect(() => {
    if (!isLoaded || !driver) return;

    const service = new google.maps.DirectionsService();

    service.route(
      {
        origin: driver,
        destination: CUSTOMER,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK" && result) {
          setDirections(result);
          const duration = result.routes[0]?.legs[0]?.duration?.text;
          setEta(duration || "N/A");
        } else {
          setEta("Route unavailable");
        }
      }
    );
  }, [driver, isLoaded]);

  if (!isLoaded) return <div className="p-6">Loading map...</div>;
  if (loading) return <div className="p-6">Loading order details...</div>;
  if (error) return <div className="p-6 text-red-600">Error: {error}</div>;
  if (!order) return <div className="p-6">Order not found</div>;

  const isDelivered = order.status === "delivered";

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">Track Order #{order.id}</h1>

      <div className="flex gap-4 mb-4">
        <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
          Status: <strong>{order.status.toUpperCase()}</strong>
        </span>
        {eta && (
          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
            ETA: {eta}
          </span>
        )}
      </div>

      {/* OTP Display (only if not delivered and OTP exists) */}
      {!isDelivered && order.otp && (
        <div className="bg-yellow-100 border border-yellow-300 p-4 rounded-lg mb-4">
          <p className="font-semibold">Delivery OTP (share with driver)</p>
          <p className="text-2xl font-mono tracking-wider">{order.otp}</p>
        </div>
      )}

      {isDelivered && (
        <div className="bg-green-100 border border-green-300 p-4 rounded-lg mb-4 text-green-800 font-medium">
          ✅ Order delivered successfully
        </div>
      )}

      {/* Map */}
      <div className="rounded-xl overflow-hidden border shadow-sm">
        <GoogleMap
          mapContainerStyle={{ width: "100%", height: "500px" }}
          center={driver || WAREHOUSE}
          zoom={13}
        >
          {/* Driver Marker (truck icon would be nice, but default is fine) */}
          <Marker
            position={driver || WAREHOUSE}
            title="Driver"
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/truck.png",
              scaledSize: new google.maps.Size(40, 40),
            }}
          />

          {/* Customer Marker */}
          <Marker
            position={CUSTOMER}
            title="Delivery Address"
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            }}
          />

          {/* Route line */}
          {directions && <DirectionsRenderer directions={directions} options={{ suppressMarkers: true }} />}
        </GoogleMap>
      </div>

      <p className="text-xs text-gray-500 mt-4 text-center">
        Driver location updates every 3 seconds (simulated)
      </p>
    </div>
  );
}