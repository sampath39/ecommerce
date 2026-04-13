import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/lib/auth";
<<<<<<< HEAD
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Package, MapPin, Clock, Users, ShoppingCart, DollarSign, TrendingUp, AlertTriangle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useGetAdminStats, getGetAdminStatsQueryKey, useGetAllOrders, getGetAllOrdersQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";


// ============================================
// USER DASHBOARD COMPONENT (for regular users)
// ============================================
interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface Order {
  id: number;
  createdAt: string;
  total: number;
  status: string;
  items: OrderItem[];
}

function UserDashboard({ user }: { user: any }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("yelements_token");
    if (!token) {
      setLoadingOrders(false);
      setOrdersError("Not authenticated");
      return;
    }

    fetch("/api/orders", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text.substring(0, 100)}`);
        }
        return res.json();
      })
      .then((data) => {
        setOrders(data.orders || data);
        setLoadingOrders(false);
      })
      .catch((err) => {
        console.error(err);
        setOrdersError(err.message);
        setLoadingOrders(false);
      });
  }, []);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-50 text-yellow-700">Pending</Badge>;
      case "paid":
        return <Badge variant="outline" className="bg-green-50 text-green-700">Paid</Badge>;
      case "packed":
        return <Badge variant="outline" className="bg-orange-50 text-orange-700">Packed</Badge>;
      case "processing":
        return <Badge variant="outline" className="bg-blue-50 text-blue-700">Processing</Badge>;
      case "shipped":
        return <Badge variant="outline" className="bg-purple-50 text-purple-700">Shipped</Badge>;
      case "delivered":
        return <Badge variant="outline" className="bg-green-100 text-green-800">Delivered</Badge>;
      case "completed":
        return <Badge variant="outline" className="bg-emerald-100 text-emerald-800">Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Account</h1>
          <p className="text-muted-foreground mt-1">Manage your orders and profile settings</p>
        </div>
      </div>

      <Tabs defaultValue="orders" className="w-full">
        <TabsList className="mb-8">
          <TabsTrigger value="orders">Order History</TabsTrigger>
          <TabsTrigger value="profile">Profile details</TabsTrigger>
        </TabsList>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
              <CardDescription>View and track your institutional supply orders</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingOrders ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-24 bg-muted animate-pulse rounded-lg" />
                  ))}
                </div>
              ) : ordersError ? (
                <div className="text-center py-16 text-red-600">
                  <p>Failed to load orders: {ordersError}</p>
                  <Button variant="outline" className="mt-4" onClick={() => window.location.reload()}>
                    Retry
                  </Button>
                </div>
              ) : orders.length > 0 ? (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div key={order.id} className="border rounded-xl overflow-hidden">
                      <div className="bg-muted/30 p-4 border-b flex flex-wrap gap-4 justify-between items-center text-sm">
                        <div className="flex gap-8">
                          <div>
                            <div className="text-muted-foreground uppercase text-xs font-semibold mb-1">Order Placed</div>
                            <div className="font-medium">{new Date(order.createdAt).toLocaleDateString()}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground uppercase text-xs font-semibold mb-1">Total</div>
                            <div className="font-medium">{formatPrice(order.total)}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground uppercase text-xs font-semibold mb-1">Order #</div>
                            <div className="font-medium">YEL-{order.id.toString().padStart(6, "0")}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          {getStatusBadge(order.status)}
                          <Button size="sm" variant="outline" onClick={() => (window.location.href = `/tracking?id=${order.id}`)}>
                            Track 🚚
                          </Button>
                        </div>
                      </div>
                      <div className="p-4 md:p-6">
                        <h4 className="font-medium mb-4">Items</h4>
                        <div className="space-y-4">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-4">
                              <div className="w-16 h-16 bg-muted rounded flex items-center justify-center shrink-0 border">
                                {item.imageUrl ? (
                                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                ) : (
                                  <Package className="w-6 h-6 text-muted-foreground/50" />
                                )}
                              </div>
                              <div className="flex-1">
                                <Link href={`/products/${item.productId}`} className="font-medium hover:text-primary">
                                  {item.name}
                                </Link>
                                <div className="text-sm text-muted-foreground mt-1">
                                  Qty: {item.quantity} × {formatPrice(item.price)}
                                </div>
                              </div>
                              <div className="font-medium shrink-0">{formatPrice(item.price * item.quantity)}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 border border-dashed rounded-lg">
                  <Package className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                  <h3 className="text-lg font-medium">No orders yet</h3>
                  <p className="text-muted-foreground mb-6">You haven't placed any orders with Yelements.</p>
                  <Button asChild>
                    <Link href="/products">Start Shopping</Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile">
          <Card className="max-w-2xl">
            <CardHeader>
              <CardTitle>Profile Details</CardTitle>
              <CardDescription>Manage your personal and institution information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-muted/20 rounded-lg border">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xl font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{user.name}</h3>
                  <p className="text-muted-foreground">{user.email}</p>
                  <Badge variant="secondary" className="mt-2 capitalize">
                    {user.role}
                  </Badge>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground flex items-center mb-2">
                  <MapPin className="w-4 h-4 mr-2" /> Registered Address
                </h4>
                <p className="bg-muted/20 p-3 rounded-md border">{user.address || "No address provided yet."}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground flex items-center mb-2">
                  <Clock className="w-4 h-4 mr-2" /> Member Since
                </h4>
                <p className="p-3">
                  {new Date(user.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ============================================
// ADMIN DASHBOARD COMPONENT (for admin users)
// ============================================
function AdminDashboard({ user }: { user: any }) {
  const [updatingOrderId, setUpdatingOrderId] = useState<number | null>(null);

  const { data: stats, isLoading: loadingStats, refetch: refetchStats } = useGetAdminStats({
=======
import { useGetAdminStats, getGetAdminStatsQueryKey, useGetAllOrders, getGetAllOrdersQueryKey } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Package, ShoppingCart, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const { data: stats, isLoading: loadingStats } = useGetAdminStats({
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    query: {
      queryKey: getGetAdminStatsQueryKey(),
      enabled: user?.role === 'admin'
    }
  });

<<<<<<< HEAD
  const { data: allOrders, isLoading: loadingOrders, refetch: refetchOrders } = useGetAllOrders({
=======
  const { data: allOrders, isLoading: loadingOrders } = useGetAllOrders({
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    query: {
      queryKey: getGetAllOrdersQueryKey(),
      enabled: user?.role === 'admin'
    }
  });

<<<<<<< HEAD
=======
  if (!user) {
    setLocation("/login");
    return null;
  }

  if (user.role !== 'admin') {
    setLocation("/dashboard");
    return null;
  }

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">Pending</Badge>;
<<<<<<< HEAD
      case 'paid': return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Paid</Badge>;
      case 'packed': return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Packed</Badge>;
      case 'processing': return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Processing</Badge>;
      case 'shipped': return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Shipped</Badge>;
      case 'delivered': return <Badge variant="outline" className="bg-green-100 text-green-800 border-green-300">Delivered</Badge>;
      case 'completed': return <Badge variant="outline" className="bg-emerald-100 text-emerald-800 border-emerald-300">Completed</Badge>;
=======
      case 'processing': return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Processing</Badge>;
      case 'shipped': return <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Shipped</Badge>;
      case 'delivered': return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Delivered</Badge>;
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
      case 'cancelled': return <Badge variant="destructive">Cancelled</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

<<<<<<< HEAD
  const updateOrderStatus = async (orderId: number, newStatus: string) => {
    try {
      setUpdatingOrderId(orderId);
      const token = localStorage.getItem("yelements_token");
      
      const response = await fetch(`http://localhost:3000/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update status");
      }

      await refetchOrders();
      await refetchStats();
      
      console.log(`Order ${orderId} updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating order:", error);
      alert(error instanceof Error ? error.message : "Failed to update order status");
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const statusOptions = ["pending", "paid", "packed", "shipped", "delivered", "completed"];

  return (
    <>
=======
  return (
    <AppLayout>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
      <div className="bg-slate-900 text-white py-8 px-4 lg:px-8 border-b border-slate-800">
        <div className="container mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="text-accent w-8 h-8" />
            <h1 className="text-3xl font-bold tracking-tight">Admin Control Panel</h1>
          </div>
          <p className="text-slate-400">System overview and institutional supply management</p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {loadingStats ? (
            Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)
          ) : stats && (
            <>
              <Card className="border-border shadow-sm">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Total Revenue</p>
                    <h3 className="text-3xl font-bold text-foreground">{formatPrice(stats.totalRevenue)}</h3>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <DollarSign className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border shadow-sm">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Total Orders</p>
                    <h3 className="text-3xl font-bold text-foreground">{stats.totalOrders}</h3>
                    <p className="text-xs text-yellow-600 mt-1 flex items-center"><AlertTriangle className="w-3 h-3 mr-1"/> {stats.pendingOrders} pending</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center text-blue-600">
                    <ShoppingCart className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border shadow-sm">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Total Products</p>
                    <h3 className="text-3xl font-bold text-foreground">{stats.totalProducts}</h3>
                    <p className="text-xs text-destructive mt-1 flex items-center"><AlertTriangle className="w-3 h-3 mr-1"/> {stats.lowStockProducts} low stock</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-600">
                    <Package className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-border shadow-sm">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Registered Users</p>
                    <h3 className="text-3xl font-bold text-foreground">{stats.totalUsers}</h3>
                  </div>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                    <Users className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
<<<<<<< HEAD
          {/* Recent Orders List with Status Dropdown */}
=======
          {/* Recent Orders List */}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
          <div className="lg:col-span-2">
            <Card className="border-border shadow-sm h-full">
              <CardHeader className="flex flex-row items-center justify-between pb-2 border-b">
                <div>
                  <CardTitle>System Orders</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">Recent institutional purchases</p>
                </div>
<<<<<<< HEAD
                <button 
                  onClick={() => refetchOrders()}
                  className="text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
                >
                  Refresh
                </button>
=======
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground text-xs uppercase">
                      <tr>
                        <th className="px-6 py-4 font-medium">Order ID</th>
                        <th className="px-6 py-4 font-medium">Institution</th>
                        <th className="px-6 py-4 font-medium">Date</th>
                        <th className="px-6 py-4 font-medium">Amount</th>
                        <th className="px-6 py-4 font-medium">Status</th>
<<<<<<< HEAD
                        <th className="px-6 py-4 font-medium">Action</th>
=======
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {loadingOrders ? (
<<<<<<< HEAD
                        <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">Loading orders...</td></tr>
=======
                        <tr><td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">Loading orders...</td></tr>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      ) : allOrders && allOrders.length > 0 ? (
                        allOrders.slice(0, 10).map(order => (
                          <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                            <td className="px-6 py-4 font-medium">#YEL-{order.id.toString().padStart(6, '0')}</td>
                            <td className="px-6 py-4">{order.userName}</td>
                            <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                            <td className="px-6 py-4 font-semibold">{formatPrice(order.total)}</td>
                            <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
<<<<<<< HEAD
                            <td className="px-6 py-4">
                              <select
  value={order.status}
  onChange={(e) => updateOrderStatus(order.id, e.target.value)}
  disabled={updatingOrderId === order.id}
  className="border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
  aria-label={`Update status for order ${order.id}`}
  title="Update order status"
>
  {statusOptions.map((status) => (
    <option key={status} value={status}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </option>
  ))}
</select>
                              {updatingOrderId === order.id && (
                                <span className="ml-2 text-xs text-blue-500">Updating...</span>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No orders found in system.</td></tr>
=======
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">No orders found in system.</td></tr>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Products */}
          <div className="lg:col-span-1">
            <Card className="border-border shadow-sm h-full">
              <CardHeader className="pb-2 border-b">
                <CardTitle className="flex items-center"><TrendingUp className="w-5 h-5 mr-2 text-primary"/> Top Products</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {loadingStats ? (
                    <div className="p-6 text-center text-muted-foreground">Loading...</div>
                  ) : stats?.topProducts && stats.topProducts.length > 0 ? (
                    stats.topProducts.map((product, idx) => (
                      <div key={product.id} className="p-4 flex items-center gap-4">
                        <div className="w-8 h-8 rounded bg-muted flex items-center justify-center font-bold text-muted-foreground text-xs shrink-0">
                          {idx + 1}
                        </div>
                        <div className="w-12 h-12 rounded bg-muted overflow-hidden shrink-0 border">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-6 h-6 text-muted-foreground/50 m-auto mt-3" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm line-clamp-1">{product.name}</p>
                          <p className="text-xs text-muted-foreground">{product.categoryName}</p>
                        </div>
                        <div className="font-semibold text-sm">
                          {formatPrice(product.price)}
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-muted-foreground">No product data available.</div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
<<<<<<< HEAD
    </>
  );
}

// ============================================
// MAIN DASHBOARD COMPONENT (Routes to Admin or User based on role)
// ============================================
export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  if (!user) {
    setLocation("/login");
    return null;
  }

  // Render Admin Dashboard if role is admin
  if (user.role === 'admin') {
    return (
      <AppLayout>
        <AdminDashboard user={user} />
      </AppLayout>
    );
  }

  // Render User Dashboard for regular users and vendors
  return (
    <AppLayout>
      <UserDashboard user={user} />
    </AppLayout>
  );
}
=======
    </AppLayout>
  );
}

import { ShieldCheck } from "lucide-react";
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
