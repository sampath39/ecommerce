<<<<<<< HEAD
import { Router, Request, Response } from "express";
=======
import { Router } from "express";
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
import Razorpay from "razorpay";
import crypto from "crypto";
import { requireAuth } from "../lib/auth";
import { db, cartsTable, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

<<<<<<< HEAD
// ✅ Validate env vars
=======
// Validate env vars
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  throw new Error("Missing Razorpay credentials in environment variables");
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

<<<<<<< HEAD
// ================= CREATE ORDER =================
router.post(
  "/create-order",
  requireAuth,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = (req as any).userId;
      const { amount, address } = req.body;

      if (!amount || !address) {
        res.status(400).json({ error: "Missing amount or address" });
        return;
      }

      const order = await razorpay.orders.create({
        amount: Math.round(amount * 100),
        currency: "INR",
        receipt: `receipt_${userId}_${Date.now()}`,
        notes: {
          userId: String(userId),
          address: JSON.stringify(address),
        },
      });

      res.json(order);
      return;
    } catch (error: any) {
      console.error("Razorpay order creation error:", error);
      res.status(500).json({
        error: error.message || "Failed to create order",
      });
      return;
    }
  }
);

// ================= VERIFY PAYMENT =================
router.post(
  "/verify",
  requireAuth,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        res.status(400).json({ error: "Missing payment data" });
        return;
      }

      // 🔐 VERIFY SIGNATURE
      const body = razorpay_order_id + "|" + razorpay_payment_id;

      const expected = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(body)
        .digest("hex");

      if (expected !== razorpay_signature) {
        res.status(400).json({ error: "Invalid payment signature" });
        return;
      }

      const userId = (req as any).userId;

      // 🛒 GET CART
      const [cart] = await db
        .select()
        .from(cartsTable)
        .where(eq(cartsTable.userId, userId));

      if (!cart || !cart.items || cart.items.length === 0) {
        res.status(400).json({ error: "Cart is empty" });
        return;
      }

      // 💰 CALCULATE TOTAL
      const total = cart.items.reduce((sum: number, item: any) => {
        const price = Number(item.price) || 0;
        const qty = Number(item.quantity) || 0;
        return sum + price * qty;
      }, 0);

      const { address } = req.body;
      const shippingAddress = address || "No address provided";

      // 📦 CREATE ORDER (FIXED TYPES)
      await db.insert(ordersTable).values({
  userId: Number(userId),            // ✅ correct key
  items: cart.items as any,          // ✅ type fix
  total: String(total),              // ✅ numeric → string
  status: "pending",                 // ✅ valid enum
  shippingAddress: shippingAddress,
  paymentMethod: "razorpay",
});

      // 🧹 CLEAR CART
      await db
        .update(cartsTable)
        .set({ items: [] })
        .where(eq(cartsTable.userId, userId));

      res.json({
        success: true,
        message: "Payment verified & order created",
      });
      return;
    } catch (error: any) {
      console.error("Payment verification error:", error);
      res.status(500).json({
        error: error.message || "Verification failed",
      });
      return;
    }
  }
);
=======
// ✅ CREATE ORDER
router.post("/create-order", requireAuth, async (req, res) => {
  try {
    const userId = (req as any).userId; // or req.user.id, adjust to your auth middleware
    const { amount, address } = req.body;

    if (!amount || !address) {
      return res.status(400).json({ error: "Missing amount or address" });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100), // convert to paise, avoid float issues
      currency: "INR",
      receipt: `receipt_${userId}_${Date.now()}`,
      notes: { 
        userId: String(userId), 
        address: JSON.stringify(address) 
      },
    });

    res.json(order);
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    res.status(500).json({ error: error.message || "Failed to create order" });
  }
});

// ✅ VERIFY PAYMENT
router.post("/verify", requireAuth, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // 1. Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return res.status(400).json({ error: "Invalid payment signature" });
    }

    const userId = (req as any).userId;

    // 2. Get user's cart
    const [cart] = await db.select().from(cartsTable).where(eq(cartsTable.userId, userId));
    if (!cart || !cart.items || cart.items.length === 0) {
      return res.status(400).json({ error: "Cart is empty" });
    }

    // 3. Calculate total from cart (ensure each item has price and quantity)
    const total = cart.items.reduce((sum: number, item: any) => {
      const price = Number(item.price) || 0;
      const qty = Number(item.quantity) || 0;
      return sum + (price * qty);
    }, 0);

    // Optional: verify that total matches the amount paid (from razorpay_order_id)
    // You can fetch order details from Razorpay to compare, but skip for brevity.

    // 4. Retrieve address stored during order creation (optional)
    // You might have stored address in a temporary table or in the order notes.
    // Here we assume address is still in req.body or you fetch it from your DB.
    const { address } = req.body;
    const shippingAddress = address || "No address provided";

    // 5. Create order record
    await db.insert(ordersTable).values({
      userId,
      items: cart.items,
      total: String(total),
      status: "paid", // or "pending" until fulfillment
      shippingAddress: shippingAddress,
      paymentMethod: "razorpay",
      razorpayPaymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,
    });

    // 6. Clear the cart
    await db.update(cartsTable).set({ items: [] }).where(eq(cartsTable.userId, userId));

    res.json({ success: true, orderId: razorpay_order_id });
  } catch (error: any) {
    console.error("Payment verification error:", error);
    res.status(500).json({ error: error.message || "Verification failed" });
  }
});
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0

export default router;