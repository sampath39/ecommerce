import { SafeProduct } from "@/lib/validators/product";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ShoppingCart, Star, Heart, Eye } from "lucide-react";
import { useAddToCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useState } from "react";

export function ProductCard({ product }: { product: SafeProduct }) {
  const queryClient = useQueryClient();
  const addToCartMutation = useAddToCart();

  const [wishlisted, setWishlisted] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [adding, setAdding] = useState(false);

  // 🛒 ADD TO CART (WITH ANIMATION)
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setAdding(true);

    addToCartMutation.mutate(
      { data: { productId: product.id, quantity: 1 } },
      {
        onSuccess: () => {
          toast.success("Added to cart", {
            description: `${product.name} added.`,
          });

          queryClient.invalidateQueries({
            queryKey: getGetCartQueryKey(),
          });

          // 🔥 animation effect
          setTimeout(() => setAdding(false), 300);
        },
        onError: () => {
          toast.error("Login required", {
            description: "Please log in.",
          });
          setAdding(false);
        },
      }
    );
  };

  // ❤️ WISHLIST
  const handleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await fetch("http://localhost:3000/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("yelements_token")}`,
        },
        body: JSON.stringify({ productId: product.id }),
      });

      setWishlisted(true);

      toast.success("Added to wishlist ❤️");
    } catch {
      toast.error("Login required");
    }
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);

  const categoryColors: Record<string, string> = {
    Stationery: "bg-blue-100 text-blue-700",
    Medical: "bg-red-100 text-red-700",
    Laboratory: "bg-purple-100 text-purple-700",
    Surgical: "bg-orange-100 text-orange-700",
    Canteen: "bg-yellow-100 text-yellow-700",
    Housekeeping: "bg-teal-100 text-teal-700",
    Miscellaneous: "bg-gray-100 text-gray-700",
  };

  const catColor =
    categoryColors[product.categoryName ?? ""] ??
    "bg-primary/10 text-primary";

  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <div className="bg-white rounded-xl shadow hover:shadow-lg transition relative overflow-hidden">

        {/* ❤️ WISHLIST BUTTON */}
        <button
          onClick={handleWishlist}
          className="absolute top-2 right-2 z-10 bg-white p-1 rounded-full shadow hover:scale-110 transition"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlisted ? "text-red-500 fill-red-500" : "text-gray-400"
            }`}
          />
        </button>

        {/* IMAGE */}
        <div className="relative h-40 flex items-center justify-center bg-gray-50">
          {!imgError && product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              onError={() => setImgError(true)}
              className="h-full object-contain group-hover:scale-105 transition"
            />
          ) : (
            <div className="text-4xl opacity-20">📦</div>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-3 space-y-2">
          <span className={`text-xs px-2 py-1 rounded ${catColor}`}>
            {product.categoryName}
          </span>

          <h3 className="text-sm font-semibold line-clamp-2">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500">
            {product.description || "No description"}
          </p>

          {/* ⭐ RATING */}
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-3 h-3 text-yellow-400" />
            ))}
            <span className="text-xs ml-1">
              ({product.reviewCount})
            </span>
          </div>

          {/* PRICE + CART */}
          <div className="flex justify-between items-center">
            <div className="font-bold">
              {formatPrice(product.price)}
            </div>

            <Button
              size="icon"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`transition transform ${
                adding ? "scale-110 bg-green-600" : ""
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>

          {product.stock === 0 && (
            <p className="text-xs text-red-500">Out of Stock</p>
          )}
        </div>
      </div>
    </Link>
  );
}