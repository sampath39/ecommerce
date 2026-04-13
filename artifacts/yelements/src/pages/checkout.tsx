import { AppLayout } from "@/components/layout/app-layout";
import { useGetCart, getGetCartQueryKey } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
<<<<<<< HEAD
import { Form } from "@/components/ui/form";
=======
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

<<<<<<< HEAD
// ✅ SCHEMA
const checkoutSchema = z.object({
  shippingAddress: z.object({
    fullName: z.string().min(2),
    phone: z.string().min(10),
    doorNo: z.string(),
    street: z.string(),
    city: z.string(),
    state: z.string(),
    pincode: z.string().length(6),
  }),
  paymentMethod: z.enum(["card", "upi"]),
});

// ✅ FIX TYPE ERROR
=======
const checkoutSchema = z.object({
  shippingAddress: z.string().min(10, "Please provide a complete shipping address"),
  paymentMethod: z.enum(["card", "upi"]), // ✅ UPDATED
});

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const { data: cart, isLoading } = useGetCart({
    query: {
      queryKey: getGetCartQueryKey(),
      enabled: !!user,
    },
  });

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
<<<<<<< HEAD
      shippingAddress: {
        fullName: "",
        phone: "",
        doorNo: "",
        street: "",
        city: "",
        state: "",
        pincode: "",
      },
      paymentMethod: "card",
    },
  });

  // ✅ SUBMIT FUNCTION (RAZORPAY INCLUDED)
  const onSubmit = async (data: CheckoutFormValues) => {
    try {
      const token = localStorage.getItem("yelements_token");

      // 1️⃣ CREATE ORDER
      const orderRes = await fetch("http://localhost:3000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shippingAddress: data.shippingAddress,
          paymentMethod: "online",
        }),
      });

      const order = await orderRes.json();

      // 2️⃣ CREATE RAZORPAY ORDER
      const paymentRes = await fetch(
        "http://localhost:3000/api/razorpay/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            amount: order.total,
          }),
        }
      );

      const payment = await paymentRes.json();

      // 3️⃣ OPEN RAZORPAY
      const options = {
        key: "rzp_test_xxxxx", // 🔁 replace later with live
        amount: payment.amount,
        currency: "INR",
        name: "Yelements",
        description: "Order Payment",
        order_id: payment.id,

        handler: async function (response: any) {
          await fetch("http://localhost:3000/api/razorpay/verify", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              ...response,
              orderId: order.id,
            }),
          });

          toast.success("Payment successful 🎉");

          // 🔁 refresh cart
          queryClient.invalidateQueries();

          setLocation("/orders");
        },

        theme: {
          color: "#16a34a",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      toast.error("Payment failed");
    }
=======
      shippingAddress: user?.address || "",
      paymentMethod: "card", // ✅ UPDATED
    },
  });

  // 🚀 FINAL SUBMIT LOGIC
  const onSubmit = (data: CheckoutFormValues) => {
    if (!cart || cart.items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // 💳 STRIPE
    if (data.paymentMethod === "card") {
      setLocation(`/payment?address=${encodeURIComponent(data.shippingAddress)}`);
      return;
    }

    // 📱 RAZORPAY (UPI)
    if (data.paymentMethod === "upi") {
      setLocation(`/razorpay?address=${encodeURIComponent(data.shippingAddress)}`);
      return;
    }

    toast.error("Invalid payment method");
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(price);
  };

  if (!user) {
    setLocation("/login");
    return null;
  }

  if (isLoading || !cart) {
    return (
      <AppLayout>
<<<<<<< HEAD
        <div className="p-6">Loading...</div>
=======
        <div className="container mx-auto px-4 py-20 flex justify-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
      </AppLayout>
    );
  }

  if (cart.items.length === 0) {
    return (
      <AppLayout>
<<<<<<< HEAD
        <div className="p-6 text-center">
          <h2 className="text-xl font-bold mb-4">Cart is empty</h2>
          <Button asChild>
            <Link href="/products">Shop Now</Link>
=======
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
          </Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
<<<<<<< HEAD
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                {/* ADDRESS */}
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Address</CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-2 gap-4">
                    <Input placeholder="Full Name" {...form.register("shippingAddress.fullName")} />
                    <Input placeholder="Phone" {...form.register("shippingAddress.phone")} />
                    <Input placeholder="Door No" {...form.register("shippingAddress.doorNo")} />
                    <Input placeholder="Street" {...form.register("shippingAddress.street")} />
                    <Input placeholder="City" {...form.register("shippingAddress.city")} />
                    <Input placeholder="State" {...form.register("shippingAddress.state")} />
                    <Input placeholder="Pincode" {...form.register("shippingAddress.pincode")} />
                  </CardContent>
                </Card>

                {/* PAYMENT */}
=======
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-6xl">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Secure Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" id="checkout-form">

                {/* Shipping */}
                <Card>
                  <CardHeader>
                    <CardTitle>Shipping Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name="shippingAddress"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                {/* Payment */}
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Method</CardTitle>
                  </CardHeader>
                  <CardContent>
<<<<<<< HEAD
                    <RadioGroup
                      defaultValue="card"
                      onValueChange={(val) => form.setValue("paymentMethod", val as any)}
                    >
                      <div className="flex items-center gap-2">
                        <RadioGroupItem value="card" />
                        <span>Card</span>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <RadioGroupItem value="upi" />
                        <span>UPI</span>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                <Button type="submit" className="w-full">
                  Pay Now
                </Button>

=======
                    <FormField
                      control={form.control}
                      name="paymentMethod"
                      render={({ field }) => (
                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value}>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem value="card" />
                            <span>Credit / Debit Card (Stripe)</span>
                          </div>

                          <div className="flex items-center gap-2 mt-2">
                            <RadioGroupItem value="upi" />
                            <span>UPI (PhonePe / GPay / Paytm)</span>
                          </div>
                        </RadioGroup>
                      )}
                    />
                  </CardContent>
                </Card>

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
              </form>
            </Form>
          </div>

<<<<<<< HEAD
          {/* SUMMARY */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {cart.items.map((item) => (
                <div key={item.productId} className="flex justify-between">
                  <span>{item.name}</span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}

              <div className="mt-4 font-bold">
                Total: {formatPrice(cart.subtotal)}
              </div>
            </CardContent>
          </Card>
=======
          {/* Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>

                {cart.items.map(item => (
                  <div key={item.productId} className="flex justify-between">
                    <span>{item.name}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}

                <div className="mt-4 font-bold">
                  Total: {formatPrice(cart.subtotal)}
                </div>

                <Button
                  type="submit"
                  form="checkout-form"
                  className="w-full mt-4"
                >
                  Proceed to Payment
                </Button>

              </CardContent>
            </Card>
          </div>
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
        </div>
      </div>
    </AppLayout>
  );
}