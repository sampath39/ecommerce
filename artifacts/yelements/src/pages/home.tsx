import { AppLayout } from "@/components/layout/app-layout";
<<<<<<< HEAD
import { ProductCard } from "@/components/product-card";
import { normalizeProducts } from "@/lib/normalizeProduct";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowRight, Tag, Zap, Shield, Truck, Star } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const navigate = (id: number) => {
    window.history.pushState({}, "", `/products?categoryId=${id}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const navigateToShop = () => {
    window.history.pushState({}, "", "/products");
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  useEffect(() => {
    setLoading(true);

    fetch("http://localhost:3000/api/products?limit=8")
      .then((res) => res.json())
      .then((data) => {
        setProducts(normalizeProducts(data.products || []));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppLayout>
      <div className="bg-gray-50 min-h-screen">

        {/* 🔥 PROMOTIONAL DIV - YELEMENTS GREEN & YELLOW THEME */}
        <div className="bg-gradient-to-r from-green-700 via-green-600 to-green-700 border-b-4 border-yellow-400">
          <div className="container mx-auto px-4 py-8 md:py-10">
            <div className="text-center text-white">
              {/* Yelements Style Badge */}
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-green-800 rounded-full px-4 py-1.5 mb-4 shadow-lg">
                <Star className="h-4 w-4 fill-green-800" />
                <span className="text-sm font-bold">⚡ YELEMENTS SPECIAL ⚡</span>
                <Star className="h-4 w-4 fill-green-800" />
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl md:text-5xl font-bold mb-3">
                Get Retail Products at
                <span className="text-yellow-300 block md:inline md:ml-3">
                  Wholesale Prices!
                </span>
              </h2>

              {/* Subheading */}
              <p className="text-lg md:text-xl mb-6 text-green-100 max-w-2xl mx-auto">
                Everyday Low Prices • Best Quality • Save Big on Bulk Orders
              </p>

              {/* Features Grid */}
              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <div className="flex items-center gap-2 bg-green-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-yellow-400/30">
                  <Truck className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">Free Shipping</span>
                </div>
                <div className="flex items-center gap-2 bg-green-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-yellow-400/30">
                  <Tag className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">Bulk Discounts</span>
                </div>
                <div className="flex items-center gap-2 bg-green-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-yellow-400/30">
                  <Shield className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">Quality Guarantee</span>
                </div>
                <div className="flex items-center gap-2 bg-green-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-yellow-400/30">
                  <Zap className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm font-medium">Fast Delivery</span>
                </div>
              </div>

              {/* Shop Now Button */}
              <Button 
                onClick={navigateToShop}
                className="bg-yellow-400 text-green-800 hover:bg-yellow-500 hover:text-green-900 shadow-lg hover:shadow-xl transition-all duration-300 group font-bold text-lg px-8 py-6"
                size="lg"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              {/* Additional Info */}
              <p className="text-xs mt-4 text-green-200">
                *Minimum order ₹499 for free shipping | Extra 10% off on first order
              </p>
            </div>
          </div>
        </div>

        {/* 🔥 CATEGORY GRID - WHITE CARDS WITH HOVER COLORS */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-green-700 border-l-4 border-yellow-400 pl-3">
              Shop by Category
            </h2>
            <Button 
              variant="ghost" 
              onClick={() => navigate(0)}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            >
              View All
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { id: 2, name: "Stationery", icon: "📝", hoverColor: "hover:bg-blue-500" },
              { id: 3, name: "Medical", icon: "💊", hoverColor: "hover:bg-green-500" },
              { id: 4, name: "Laboratory", icon: "🔬", hoverColor: "hover:bg-purple-500" },
              { id: 5, name: "Surgical", icon: "🏥", hoverColor: "hover:bg-red-500" },
              { id: 6, name: "Canteen", icon: "🍽️", hoverColor: "hover:bg-orange-500" },
              { id: 7, name: "Housekeeping", icon: "🧹", hoverColor: "hover:bg-teal-500" },
            ].map((cat) => (
              <div
                key={cat.id}
                onClick={() => navigate(cat.id)}
                className="group cursor-pointer"
              >
                <div className={`bg-white rounded-lg p-4 text-center shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-gray-100 ${cat.hoverColor}`}>
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{cat.icon}</div>
                  <p className="text-sm font-semibold text-gray-700 group-hover:text-white transition-colors">{cat.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 🔥 PRODUCTS SECTION */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-green-700 border-l-4 border-yellow-400 pl-3">
              Best Selling Products
            </h2>
            <Button 
              variant="ghost" 
              onClick={navigateToShop}
              className="text-green-600 hover:text-green-700 hover:bg-green-50"
            >
              View All Products
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {Array(10).fill(0).map((_, i) => (
                <Skeleton key={i} className="h-48 w-full rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-105 border border-gray-100 hover:border-yellow-400 group relative">
                  <ProductCard product={p} />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-green-800 text-xs font-bold px-2 py-1 rounded hidden group-hover:block transition-all">
                    Best Deal
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">No products available at the moment.</p>
            </div>
          )}
        </div>

        {/* 🔥 EXTRA BANNER */}
        <div className="container mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 border border-green-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="bg-yellow-400 rounded-full p-3">
                  <Zap className="h-6 w-6 text-green-800" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-green-800">Yelements Super Saver</h3>
                  <p className="text-sm text-green-600">Buy 3 Get 1 Free on select items</p>
                </div>
              </div>
              <Button 
                onClick={navigateToShop}
                variant="outline" 
                className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white"
              >
                Grab Deal
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

      </div>
=======
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Clock,
  Package,
  Sparkles,
  Tag,
  TrendingUp,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import {
  useGetFeaturedProducts,
  getGetFeaturedProductsQueryKey,
  useGetCategories,
  getGetCategoriesQueryKey,
  useGetProducts,
  getGetProductsQueryKey,
} from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";

const categoryIcons: Record<string, string> = {
  Stationery: "✏️",
  Medical: "🏥",
  Laboratory: "🔬",
  Surgical: "🩺",
  Canteen: "🍽️",
  Housekeeping: "🧹",
  Miscellaneous: "📦",
};

const categoryGradients: Record<string, string> = {
  Stationery:
    "from-blue-100 to-blue-50 hover:from-blue-200 border-blue-200 hover:border-blue-400",
  Medical:
    "from-red-100 to-red-50 hover:from-red-200 border-red-200 hover:border-red-400",
  Laboratory:
    "from-purple-100 to-purple-50 hover:from-purple-200 border-purple-200 hover:border-purple-400",
  Surgical:
    "from-orange-100 to-orange-50 hover:from-orange-200 border-orange-200 hover:border-orange-400",
  Canteen:
    "from-yellow-100 to-yellow-50 hover:from-yellow-200 border-yellow-200 hover:border-yellow-400",
  Housekeeping:
    "from-teal-100 to-teal-50 hover:from-teal-200 border-teal-200 hover:border-teal-400",
  Miscellaneous:
    "from-gray-100 to-gray-50 hover:from-gray-200 border-gray-200 hover:border-gray-400",
};

export default function Home() {
  const { data: featuredProducts, isLoading: loadingFeatured } =
    useGetFeaturedProducts({
      query: { queryKey: getGetFeaturedProductsQueryKey() },
    });

  const { data: categories, isLoading: loadingCategories } =
    useGetCategories({
      query: { queryKey: getGetCategoriesQueryKey() },
    });

  const { data: newProducts, isLoading: loadingNew } = useGetProducts(
    { limit: 8 },
    { query: { queryKey: getGetProductsQueryKey({ limit: 8 }) } }
  );

  return (
    <AppLayout>
      {/* ── CATEGORY SECTION (FIXED) ── */}
      <section className="py-16 container mx-auto px-4 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
              Browse
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
              Shop by Category
            </h2>
          </div>
        </div>

        {/* 🔥 FIXED GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {loadingCategories
            ? Array(7)
                .fill(0)
                .map((_, i) => (
                  <Skeleton key={i} className="aspect-square rounded-2xl" />
                ))
            : categories?.map((category) => {
                const gradient =
                  categoryGradients[category.name] ??
                  "from-gray-100 to-gray-50 border-gray-200";

                const icon = categoryIcons[category.name] ?? "📦";

                return (
                  <Link
                    key={category.id}
                    href={`/products?category=${category.id}`} // ✅ FIXED HERE
                    className="group block"
                  >
                    <div
                      className={`bg-gradient-to-b ${gradient} rounded-2xl p-4 text-center border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
                    >
                      <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                        {icon}
                      </div>

                      <h3 className="font-semibold text-xs text-foreground leading-tight">
                        {category.name}
                      </h3>

                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {category.productCount ?? ""} items
                      </p>
                    </div>
                  </Link>
                );
              })}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Best Products
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {loadingFeatured
              ? Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-40 w-full rounded-xl" />
                  ))
              : featuredProducts?.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>

      {/* ── NEW PRODUCTS ── */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            New Arrivals
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {loadingNew
              ? Array(4)
                  .fill(0)
                  .map((_, i) => (
                    <Skeleton key={i} className="h-40 w-full rounded-xl" />
                  ))
              : newProducts?.products?.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>
        </div>
      </section>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    </AppLayout>
  );
}