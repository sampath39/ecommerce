import { AppLayout } from "@/components/layout/app-layout";
<<<<<<< HEAD
import { ProductCard } from "@/components/product-card";
import { normalizeProducts } from "@/lib/normalizeProduct";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // ✅ TRACK SEARCH PARAMS MANUALLY (KEY FIX)
  const [search, setSearch] = useState(window.location.search);

  // ✅ LISTEN FOR URL CHANGE
  useEffect(() => {
    const handleChange = () => {
      setSearch(window.location.search);
    };

    window.addEventListener("popstate", handleChange);

    return () => {
      window.removeEventListener("popstate", handleChange);
    };
  }, []);

  // ✅ FETCH WHEN SEARCH CHANGES
  useEffect(() => {
    fetchProducts();
  }, [search]);

  const fetchProducts = () => {
    setLoading(true);

    const params = new URLSearchParams(search);
    const categoryId = params.get("categoryId");

    console.log("CATEGORY ID:", categoryId);

    let apiUrl = "http://localhost:3000/api/products?limit=8";

    if (categoryId && !isNaN(Number(categoryId))) {
      apiUrl += `&categoryId=${categoryId}`;
    }

    console.log("API URL:", apiUrl);

    fetch(apiUrl, {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache" },
    })
      .then((res) => res.json())
      .then((data) => {
        setProducts(normalizeProducts(data.products || []));
      })
      .catch((err) => {
        console.error(err);
        setProducts([]);
      })
      .finally(() => setLoading(false));
=======
import { useGetProducts } from "@workspace/api-client-react";
import { ProductCard } from "@/components/product-card";
import { normalizeProducts, SafeProduct } from "@/lib/normalizeProduct";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";

// API response type
interface ProductsResponse {
  products: any[];
  total: number;
  hasMore: boolean;
}

export default function Products() {
  const [location] = useLocation();

  const [products, setProducts] = useState<SafeProduct[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [sort, setSort] = useState("");

  const loaderRef = useRef<HTMLDivElement | null>(null);

  // Parse category from URL
  useEffect(() => {
    const params = new URLSearchParams(location.split("?")[1] || "");
    const cat = params.get("category");
    const parsed = cat && !isNaN(Number(cat)) ? Number(cat) : undefined;
    setCategoryId(parsed);
    setProducts([]);
    setPage(1);
    setHasMore(true);
  }, [location]);

  // API call (infinite scroll & sorting)
  const { data, isLoading } = useGetProducts(
    {
      categoryId,
      limit: 8,
      page,
      sort: sort || undefined,
    } as any,
    {
      query: {
        queryKey: ["products", categoryId, page, sort],
      },
    }
  ) as { data: ProductsResponse | undefined; isLoading: boolean };

  // Normalize + merge products
  useEffect(() => {
    if (!data?.products) return;
    const normalized = normalizeProducts(data.products);
    setProducts((prev) => {
      if (page === 1) return normalized;
      const ids = new Set(prev.map((p) => p.id));
      const newItems = normalized.filter((p) => !ids.has(p.id));
      return [...prev, ...newItems];
    });
    setHasMore(data.hasMore ?? false);
    setIsLoadingMore(false);
  }, [data, page]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore &&
          !isLoading &&
          !isLoadingMore
        ) {
          setIsLoadingMore(true);
          setPage((p) => p + 1);
        }
      },
      { rootMargin: "150px" }
    );
    const el = loaderRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, isLoading, isLoadingMore]);

  // --- Wishlist & Cart helpers (from second component) ---
  const getToken = () => localStorage.getItem("yelements_token");

  const addToWishlist = async (productId: number) => {
    const token = getToken();
    if (!token) {
      console.error("No auth token");
      return;
    }
    try {
      await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });
      // Optionally show a toast/notification
    } catch (error) {
      console.error("Wishlist error:", error);
    }
  };

  const addToCart = async (product: SafeProduct) => {
    const token = getToken();
    if (!token) {
      console.error("No auth token");
      return;
    }
    try {
      await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          product,
          quantity: 1,
        }),
      });
      // Optionally show a toast/notification
    } catch (error) {
      console.error("Cart error:", error);
    }
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-6">
<<<<<<< HEAD
        <h2 className="text-xl font-bold mb-4">Products</h2>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array(8).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>

            {products.length === 0 && (
              <p className="text-center mt-6 text-gray-500">
                No products found
              </p>
            )}
          </>
=======
        {/* Sort dropdown */}
        <div className="mb-4">
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
              setProducts([]);
            }}
            className="border p-2 rounded"
          >
            <option value="">Sort</option>
            <option value="price_low">Price: Low → High</option>
            <option value="price_high">Price: High → Low</option>
          </select>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((p) => (
            <div key={p.id} className="border p-3 rounded relative">
              {/* Use existing ProductCard or inline content */}
              <ProductCard product={p} />

              {/* Wishlist & Cart buttons */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => addToWishlist(p.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ❤️ Wishlist
                </button>
                <button
                  onClick={() => addToCart(p)}
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Skeleton loader */}
        {isLoading && page === 1 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <Skeleton key={i} className="h-48 w-full rounded-xl" />
              ))}
          </div>
        )}

        {/* Infinite scroll spinner */}
        {hasMore && (
          <div ref={loaderRef} className="flex justify-center py-6">
            <div className="animate-spin h-6 w-6 border-b-2 border-green-600" />
          </div>
        )}

        {/* Empty state */}
        {!isLoading && products.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No products found
          </p>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
        )}
      </div>
    </AppLayout>
  );
}