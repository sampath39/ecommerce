import { AppLayout } from "@/components/layout/app-layout";
<<<<<<< HEAD
import { useLocation, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

export default function Products() {
  // 🔥 ROUTE
  const [location] = useLocation();

  // ✅ SAFE QUERY PARSE (FIX 1)
  const queryString = location.includes("?") ? location.split("?")[1] : "";
  const params = new URLSearchParams(queryString);

  const category = params.get("category") || "";
  const searchParam = params.get("search") || "";

  // 🔥 STATES
  const [search, setSearch] = useState(searchParam);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // 🔥 DEBUG
  useEffect(() => {
    console.log("Category changed:", category);
  }, [category]);

  // 🔥 NORMALIZE CATEGORY (FIX 2)
  const formattedCategory = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : "";

  // 🔥 FETCH PRODUCTS (MAIN FIX)
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products", formattedCategory, search, minPrice, maxPrice], // ✅ important
    queryFn: async () => {
      // ❌ prevent empty fetch (FIX 3)
      if (!formattedCategory) return [];

      let url = `http://localhost:5000/products?category=${formattedCategory}`;

      if (search) url += `&search=${search}`;
      if (minPrice) url += `&minPrice=${minPrice}`;
      if (maxPrice) url += `&maxPrice=${maxPrice}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch");

      return res.json();
    },
    enabled: !!formattedCategory, // ✅ CRITICAL FIX
  });

  // 🔍 SEARCH HANDLER
  const handleSearch = () => {
    window.location.href = `/products?category=${category}&search=${search}`;
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-4 py-8">

        {/* 🔥 HEADER */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold">
            Products {category && `- ${formattedCategory}`}
          </h1>

          {/* 🔍 SEARCH */}
          <div className="flex gap-2">
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              Search
            </button>
          </div>
        </div>

        {/* 🔥 FILTERS */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Input
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-32"
          />
          <Input
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-32"
          />
        </div>

        {/* 🔄 LOADING */}
        {isLoading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array(8).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        )}

        {/* ❌ ERROR */}
        {error && (
          <p className="text-red-500">Failed to load products</p>
        )}

        {/* ❌ EMPTY */}
        {!isLoading && products?.length === 0 && (
          <p>No products found for this category</p>
        )}

        {/* ✅ PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products?.map((product: any) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 hover:shadow-lg transition bg-white"
            >
              <Link href={`/products/${product.id}`}>
                <div className="cursor-pointer">
                  <img
                    src={product.imageUrl || "/placeholder.png"}
                    alt={product.name}
                    className="w-full h-40 object-contain mb-4"
                  />

                  <h2 className="font-semibold text-lg line-clamp-2">
                    {product.name}
                  </h2>

                  <p className="text-sm text-gray-500">
                    {product.categoryName}
                  </p>

                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-green-600 font-bold">
                      ₹{product.price}
                    </span>

                    {product.stock > 0 ? (
                      <span className="text-xs text-green-600">
                        In Stock
                      </span>
                    ) : (
                      <span className="text-xs text-red-500">
                        Out of Stock
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </AppLayout>
  );
}
=======
import { useGetProduct, getGetProductQueryKey, useAddToCart, getGetCartQueryKey, useGetProductReviews, getGetProductReviewsQueryKey, useCreateReview } from "@workspace/api-client-react";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Star, ShoppingCart, Truck, ShieldCheck, ChevronRight, Heart, Info, Box } from "lucide-react";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const productId = params?.id ? parseInt(params.id) : 0;
  const { user } = useAuth();
  const queryClient = useQueryClient();
  
  const [quantity, setQuantity] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const { data: product, isLoading: loadingProduct } = useGetProduct(productId, {
    query: { 
      queryKey: getGetProductQueryKey(productId),
      enabled: !!productId 
    }
  });

  const { data: reviews } = useGetProductReviews(productId, {
    query: {
      queryKey: getGetProductReviewsQueryKey(productId),
      enabled: !!productId
    }
  });

  const addToCartMutation = useAddToCart();
  const createReviewMutation = useCreateReview(productId);

  const handleAddToCart = () => {
    if (!product) return;
    
    addToCartMutation.mutate(
      { data: { productId: product.id, quantity } },
      {
        onSuccess: () => {
          toast.success("Added to cart", {
            description: `${quantity}x ${product.name} added to your cart.`,
          });
          queryClient.invalidateQueries({ queryKey: getGetCartQueryKey() });
        },
        onError: () => {
          toast.error("Failed to add to cart", {
            description: "Please try again or log in if you haven't.",
          });
        }
      }
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Must be logged in to review");
      return;
    }
    
    createReviewMutation.mutate(
      { data: { rating: reviewRating, comment: reviewComment } },
      {
        onSuccess: () => {
          toast.success("Review submitted!");
          setReviewComment("");
          queryClient.invalidateQueries({ queryKey: getGetProductReviewsQueryKey(productId) });
          queryClient.invalidateQueries({ queryKey: getGetProductQueryKey(productId) });
        }
      }
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  if (loadingProduct) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-4 w-1/4 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Skeleton className="aspect-square rounded-xl" />
            <div className="space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-12 w-full max-w-sm" />
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  if (!product) {
    return (
      <AppLayout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold">Product not found</h2>
          <Button asChild className="mt-4">
            <Link href="/products">Back to Products</Link>
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm text-muted-foreground mb-8">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/categories" className="hover:text-primary">Categories</Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          {product.categoryId && (
            <>
              <Link href={`/categories/${product.categoryId}`} className="hover:text-primary">{product.categoryName}</Link>
              <ChevronRight className="w-4 h-4 mx-1" />
            </>
          )}
          <span className="text-foreground truncate max-w-[200px]">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Image */}
          <div className="bg-card border border-border rounded-2xl p-8 flex items-center justify-center aspect-square relative">
            {product.discount && product.discount > 0 && (
              <div className="absolute top-4 left-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-bold z-10">
                {product.discount}% OFF
              </div>
            )}
            {product.imageUrl ? (
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply" 
              />
            ) : (
              <Box className="w-32 h-32 text-muted-foreground/30" />
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-2 text-sm text-primary font-medium tracking-wide uppercase">
              {product.vendorName || "Yelements Direct"}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border">
              <div className="flex items-center text-accent">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < (product.rating || 0) ? "fill-current" : "fill-muted text-muted"}`} />
                ))}
                <span className="ml-2 text-sm font-medium text-foreground">{product.rating ? product.rating.toFixed(1) : 'No ratings'}</span>
              </div>
              <span className="text-muted-foreground text-sm">
                {product.reviewCount} Reviews
              </span>
            </div>

            <div className="mb-6 flex items-end gap-3">
              <span className="text-4xl font-bold text-foreground">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-muted-foreground line-through mb-1">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-muted-foreground mb-8 text-base leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-6 mb-8 bg-muted/30 p-6 rounded-xl border border-border/50">
              <div className="flex items-center justify-between">
                <span className="font-medium">Availability:</span>
                {product.stock > 0 ? (
                  <span className="text-primary font-semibold flex items-center"><ShieldCheck className="w-4 h-4 mr-1"/> In Stock ({product.stock} units)</span>
                ) : (
                  <span className="text-destructive font-semibold">Out of Stock</span>
                )}
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-border rounded-md bg-background h-12">
                  <button 
                    className="px-4 text-lg text-muted-foreground hover:text-foreground transition-colors h-full"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >-</button>
                  <div className="w-12 text-center font-medium text-lg">{quantity}</div>
                  <button 
                    className="px-4 text-lg text-muted-foreground hover:text-foreground transition-colors h-full"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                  >+</button>
                </div>
                
                <Button 
                  size="lg" 
                  className="flex-1 h-12 text-base bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || addToCartMutation.isPending}
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </Button>
                
                <Button variant="outline" size="icon" className="h-12 w-12 shrink-0 border-border">
                  <Heart className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-auto">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Truck className="w-5 h-5 text-primary" />
                <span>Institutional Bulk Shipping Available</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>Verified B2B Quality Standard</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs section */}
        <div className="mt-16">
          <Tabs defaultValue="specifications" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-12 bg-transparent p-0 space-x-8">
              <TabsTrigger 
                value="specifications" 
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-0 pb-3"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger 
                value="reviews"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent px-0 pb-3"
              >
                Reviews ({product.reviewCount})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="specifications" className="pt-6">
              <div className="bg-card border rounded-xl p-6 md:p-8 max-w-3xl">
                <h3 className="text-lg font-semibold mb-4">Product Information</h3>
                <dl className="divide-y divide-border">
                  <div className="py-3 flex justify-between">
                    <dt className="text-muted-foreground">Category</dt>
                    <dd className="font-medium">{product.categoryName}</dd>
                  </div>
                  {product.subcategory && (
                    <div className="py-3 flex justify-between">
                      <dt className="text-muted-foreground">Subcategory</dt>
                      <dd className="font-medium">{product.subcategory}</dd>
                    </div>
                  )}
                  <div className="py-3 flex justify-between">
                    <dt className="text-muted-foreground">Vendor</dt>
                    <dd className="font-medium">{product.vendorName || "Yelements Direct"}</dd>
                  </div>
                  <div className="py-3 flex justify-between">
                    <dt className="text-muted-foreground">Product ID</dt>
                    <dd className="font-medium">#YEL-{product.id.toString().padStart(6, '0')}</dd>
                  </div>
                </dl>
              </div>
            </TabsContent>
            
            <TabsContent value="reviews" className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  {reviews && reviews.length > 0 ? (
                    reviews.map(review => (
                      <div key={review.id} className="bg-card border rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <div className="font-semibold">{review.userName}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex text-accent">
                            {Array(5).fill(0).map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < review.rating ? "fill-current" : "fill-muted text-muted"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-muted/20 rounded-xl border border-dashed">
                      <Info className="w-8 h-8 text-muted-foreground mx-auto mb-3 opacity-50" />
                      <p className="text-muted-foreground">No reviews yet. Be the first to review this product!</p>
                    </div>
                  )}
                </div>
                
                <div className="md:col-span-1">
                  <div className="bg-card border rounded-xl p-6 sticky top-24">
                    <h3 className="text-lg font-semibold mb-4">Write a Review</h3>
                    {user ? (
                      <form onSubmit={handleReviewSubmit} className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium mb-2">Rating</label>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setReviewRating(star)}
                                className="text-2xl focus:outline-none"
                              >
                                <Star className={`w-6 h-6 ${star <= reviewRating ? "fill-accent text-accent" : "fill-muted text-muted"}`} />
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium mb-2">Comment</label>
                          <Textarea 
                            placeholder="Share your experience with this product..."
                            value={reviewComment}
                            onChange={(e) => setReviewComment(e.target.value)}
                            rows={4}
                            required
                          />
                        </div>
                        <Button 
                          type="submit" 
                          className="w-full"
                          disabled={createReviewMutation.isPending}
                        >
                          Submit Review
                        </Button>
                      </form>
                    ) : (
                      <div className="text-center py-6 bg-muted/30 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-4">Log in to write a review</p>
                        <Button variant="outline" asChild className="w-full">
                          <Link href="/login">Log In</Link>
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
