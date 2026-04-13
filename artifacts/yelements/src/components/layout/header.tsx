<<<<<<< HEAD
import { useState } from "react";
import { useLocation } from "wouter";
import { Search, ShoppingCart, User, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const [search, setSearch] = useState("");
  const [, setLocation] = useLocation();

  const navigate = (url: string) => {
    window.history.pushState({}, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  };

  const categories = [
    "Stationery",
    "Medical",
    "Laboratory",
    "Surgical",
    "Canteen",
    "Housekeeping"
  ];

  return (
    <header className="w-full shadow-md sticky top-0 z-50">

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="bg-green-800 text-white text-sm py-1.5 text-center font-medium">
        🎉 Welcome to Yelements – Best Prices Everyday! 🎉
      </div>

      {/* MAIN HEADER */}
      <div className="bg-gradient-to-r from-green-600 via-green-600 to-green-700">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">

          {/* LOGO WITHOUT GLOW */}
          <div className="cursor-pointer" onClick={() => navigate("/")}>
            <h1 className="text-2xl font-bold text-white">
              ye<span className="text-yellow-300">lements</span>
              <Sparkles className="inline-block h-4 w-4 ml-1 text-yellow-300" />
            </h1>
          </div>

          {/* SEARCH BAR - WHITE BACKGROUND */}
          <div className="flex flex-1 max-w-xl">
            <Input
              placeholder="🔍 Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && navigate(`/products?search=${search}`)}
              className="rounded-r-none border-0 bg-white text-gray-900 placeholder:text-gray-500 focus:ring-2 focus:ring-yellow-400"
            />
            <Button
              className="rounded-l-none bg-yellow-500 hover:bg-yellow-600 text-white"
              onClick={() => navigate(`/products?search=${search}`)}
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/login")} 
              className="text-white hover:bg-green-600 hover:text-yellow-300 transition-colors"
            >
              <User className="w-5 h-5 mr-2" />
              Login
            </Button>

            <Button 
              onClick={() => navigate("/cart")} 
              className="relative bg-yellow-500 hover:bg-yellow-600 text-white transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              <Badge className="absolute -top-2 -right-2 bg-red-500 text-white border-2 border-white animate-pulse">
                2
              </Badge>
            </Button>
          </div>
        </div>
      </div>

      {/* CATEGORY NAVBAR - DMart Style */}
      <div className="bg-green-600 shadow-inner">
        <div className="container mx-auto px-4">
          <div className="flex gap-8 py-2.5 overflow-x-auto text-sm font-medium">
            <span
              onClick={() => navigate("/categories")}
              className="cursor-pointer text-white hover:text-yellow-200 transition-colors whitespace-nowrap flex items-center gap-1"
            >
              📚 All Categories
            </span>
            {categories.map((cat, i) => (
              <span
                key={i}
                onClick={() => navigate(`/products?categoryId=${i + 2}`)}
                className="cursor-pointer text-white/90 hover:text-yellow-200 transition-colors whitespace-nowrap hover:scale-105 transform transition-transform"
              >
                {cat === "Stationery" && "📝 "}
                {cat === "Medical" && "💊 "}
                {cat === "Laboratory" && "🔬 "}
                {cat === "Surgical" && "🏥 "}
                {cat === "Canteen" && "🍽️ "}
                {cat === "Housekeeping" && "🧹 "}
                {cat}
              </span>
            ))}
          </div>
=======
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ShoppingCart,
  Search,
  User,
  Menu,
  Heart,
  Package,
  LogOut,
  Settings,
  LayoutDashboard,
  Store,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";

export function Header() {
  const { user, logout } = useAuth();
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: cart } = useGetCart({
    query: {
      queryKey: getGetCartQueryKey(),
      enabled: !!user, // Only fetch cart if logged in
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-primary text-primary-foreground shadow-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Mobile Menu & Logo */}
          <div className="flex items-center gap-4 lg:w-1/4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  <Link href="/categories" className="text-lg font-medium">Shop by Category</Link>
                  <Link href="/products" className="text-lg font-medium">All Products</Link>
                  {user ? (
                    <>
                      <Link href="/dashboard" className="text-lg font-medium">My Account</Link>
                      <Link href="/dashboard" className="text-lg font-medium">Orders</Link>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="text-lg font-medium">Login</Link>
                      <Link href="/register" className="text-lg font-medium">Register</Link>
                    </>
                  )}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/" className="flex items-center gap-2">
  <span className="text-2xl font-bold tracking-tight">
    <span className="text-yellow-300">ye</span>
    <span className="text-yellow-400">lements</span>
  </span>
</Link>
</div>

          {/* Desktop Search */}
          <div className="hidden lg:flex flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative w-full flex">
              <Input
                type="search"
                placeholder="Search for stationery, medical supplies..."
                className="w-full rounded-r-none bg-background text-foreground border-transparent focus-visible:ring-accent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button type="submit" className="rounded-l-none bg-accent hover:bg-accent/90 text-accent-foreground">
                <Search className="h-4 w-4" />
              </Button>
            </form>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 lg:gap-4 lg:w-1/4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground hidden sm:flex items-center gap-2">
                    <User className="h-5 w-5" />
                    <span className="truncate max-w-[100px]">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer flex items-center">
                      <LayoutDashboard className="mr-2 h-4 w-4" /> Dashboard
                    </Link>
                  </DropdownMenuItem>
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="cursor-pointer flex items-center text-accent font-medium">
                        <Settings className="mr-2 h-4 w-4" /> Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {user.role === "vendor" && (
                    <DropdownMenuItem asChild>
                      <Link href="/vendor" className="cursor-pointer flex items-center text-accent font-medium">
                        <Store className="mr-2 h-4 w-4" /> Vendor Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={() => {
                    logout();
                    setLocation("/");
                  }}>
                    <LogOut className="mr-2 h-4 w-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" asChild className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                  <Link href="/register">Register</Link>
                </Button>
              </div>
            )}

            <Button variant="ghost" size="icon" asChild className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground relative">
              <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {cart && cart.itemCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] rounded-full border-2 border-primary">
                    {cart.itemCount}
                  </Badge>
                )}
              </Link>
            </Button>
          </div>
        </div>
        
        {/* Mobile Search - Visible only on small screens */}
        <div className="pb-3 lg:hidden">
          <form onSubmit={handleSearch} className="relative w-full flex">
            <Input
              type="search"
              placeholder="Search supplies..."
              className="w-full rounded-r-none bg-background text-foreground h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" className="rounded-l-none bg-accent hover:bg-accent/90 text-accent-foreground h-10 px-4">
              <Search className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>

      {/* Category Navigation Bar */}
      <div className="hidden lg:block border-t border-primary-foreground/10 bg-primary/95 text-primary-foreground text-sm font-medium">
        <div className="container mx-auto px-4 lg:px-8">
          <nav className="flex items-center h-10 gap-6">
            <Link href="/categories" className="flex items-center gap-2 hover:text-accent transition-colors">
              <Menu className="h-4 w-4" /> All Categories
            </Link>
            <span className="w-px h-4 bg-primary-foreground/20"></span>
            <Link href="/products?category=stationery" className="hover:text-accent transition-colors">Stationery</Link>
            <Link href="/products?category=medical" className="hover:text-accent transition-colors">Medical</Link>
            <Link href="/products?category=laboratory" className="hover:text-accent transition-colors">Laboratory</Link>
            <Link href="/products?category=surgical" className="hover:text-accent transition-colors">Surgical</Link>
            <Link href="/products?category=canteen" className="hover:text-accent transition-colors">Canteen</Link>
            <Link href="/products?category=housekeeping" className="hover:text-accent transition-colors">Housekeeping</Link>
          </nav>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
        </div>
      </div>
    </header>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
