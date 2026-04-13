import dotenv from "dotenv";
dotenv.config();

import { Router } from "express";
<<<<<<< HEAD
import Razorpay from "razorpay";
import crypto from "crypto";
import { db, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth } from "../middlewares/requireAuth";

const router = Router();

// ✅ INIT RAZORPAY
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// ================= CREATE ORDER =================
router.post(
  "/razorpay/create-order",
  requireAuth,
  async (req, res): Promise<void> => {
    try {
      const { amount } = req.body;

      if (!amount || amount <= 0) {
        res.status(400).json({ error: "Invalid amount" });
        return;
      }

      const order = await razorpay.orders.create({
        amount: Math.round(amount * 100),
        currency: "INR",
        receipt: `order_${Date.now()}`,
      });

      res.json(order);
      return;
    } catch (err: any) {
      console.error("Create order error:", err);

      res.status(500).json({
        error: err.message || "Failed to create order",
      });

      return;
    }
  }
);

// ================= VERIFY PAYMENT =================
router.post(
  "/razorpay/verify",
  requireAuth,
  async (req, res): Promise<void> => {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        orderId,
      } = req.body;

      if (!orderId) {
        res.status(400).json({ error: "Missing orderId" });
        return;
      }

      const body = razorpay_order_id + "|" + razorpay_payment_id;

      const expected = crypto
        .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
        .update(body)
        .digest("hex");

      if (expected !== razorpay_signature) {
        res.status(400).json({ error: "Invalid signature" });
        return;
      }

      // ✅ UPDATE ORDER → PAID
      await db
        .update(ordersTable)
        .set({
          status: "confirmed",
          paymentMethod: "razorpay",
        })
        .where(eq(ordersTable.id, orderId));

      res.json({ success: true });
      return;

    } catch (err: any) {
      console.error("Verify error:", err);

      res.status(500).json({
        error: err.message || "Payment verification failed",
      });

      return;
    }
  }
);
=======
import Stripe from "stripe";
import Razorpay from "razorpay";
import crypto from "crypto";
import { requireAuth } from "../lib/auth";
import { db, cartsTable, ordersTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// ================= STRIPE =================
let stripe: Stripe | null = null;

if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  console.log("✅ Stripe initialized");
} else {
  console.warn("⚠️ STRIPE_SECRET_KEY missing");
}

// ✅ CREATE PAYMENT INTENT (STRIPE)
router.post("/create-payment-intent", requireAuth, async (req, res) => {
  if (!stripe) {
    return res.status(503).json({ error: "Stripe not configured" });
  }

  try {
    const userId = (req as any).userId;
    const { amount, address } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: "inr",
      metadata: {
        userId: String(userId),
        address: address || "",
      },
    });

    return res.json({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    console.error("Stripe error:", err);
    return res.status(500).json({ error: "Stripe payment failed" });
  }
});

// ================= RAZORPAY =================
let razorpay: Razorpay | null = null;

if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
  console.log("✅ Razorpay initialized");
} else {
  console.warn("⚠️ Razorpay keys missing");
}

// ✅ CREATE ORDER (RAZORPAY)
router.post("/razorpay/create-order", requireAuth, async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({ error: "Razorpay not configured" });
  }

  try {
    const userId = (req as any).userId;
    const { amount, address } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "Invalid amount" });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `order_${userId}_${Date.now()}`,
      notes: {
        userId: String(userId),
        address: address || "",
      },
    });

    return res.json(order);
  } catch (err: any) {
    console.error("Razorpay create error:", err);
    return res.status(500).json({ error: err.message });
  }
});

// ✅ VERIFY PAYMENT (RAZORPAY)
router.post("/razorpay/verify", requireAuth, async (req, res) => {
  if (!razorpay) {
    return res.status(503).json({ error: "Razorpay not configured" });
  }

  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing payment data" });
    }

    const userId = (req as any).userId;

    // 🔐 VERIFY SIGNATURE
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(body)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return res.status(400).json({ error: "Invalid payment signature" });
    }

    // 🛒 GET CART
    const [cart] = await db
      .select()
      .from(cartsTable)
      .where(eq(cartsTable.userId, userId));

    if (!cart || !cart.items?.length) {
      return res.status(400).json({ error: "Cart empty" });
    }

    // 💰 CALCULATE TOTAL
    const total = cart.items.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    // 📦 CREATE ORDER
    await db.insert(ordersTable).values({
      userId,
      items: cart.items,
      total: String(total),
      status: "paid",
      shippingAddress: "Paid via Razorpay",
      paymentMethod: "razorpay",
    });

    // 🧹 CLEAR CART
    await db
      .update(cartsTable)
      .set({ items: [] })
      .where(eq(cartsTable.userId, userId));

    return res.json({ success: true });
  } catch (err: any) {
    console.error("Razorpay verify error:", err);
    return res.status(500).json({ error: err.message });
  }
});
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0

export default router;