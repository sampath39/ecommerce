<<<<<<< HEAD
import { Router } from "express";
import { db, ordersTable, productsTable, usersTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { requireAdmin } from "../lib/auth";

const router = Router();

// ==============================
// ✅ ADMIN STATS
// ==============================
router.get("/admin/stats", requireAdmin, async (req, res): Promise<void> => {
  try {
    // 💰 TOTAL REVENUE
    const [revenueResult] = await db
      .select({ total: sql<number>`COALESCE(SUM(total),0)` })
      .from(ordersTable);

    // 📦 TOTAL ORDERS
    const [ordersResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(ordersTable);

    // ⏳ PENDING ORDERS
    const [pendingResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(ordersTable)
      .where(eq(ordersTable.status, "pending"));

    // 🛒 PRODUCTS
    const [productsResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(productsTable);

    // ⚠️ LOW STOCK
    const [lowStockResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(productsTable)
      .where(sql`stock < 5`);

    // 👥 USERS
    const [usersResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(usersTable);

    // 🔥 TOP PRODUCTS
    const topProducts = await db
      .select()
      .from(productsTable)
      .limit(5);

    res.json({
      totalRevenue: Number(revenueResult?.total || 0),
      totalOrders: ordersResult?.count || 0,
      pendingOrders: pendingResult?.count || 0,
      totalProducts: productsResult?.count || 0,
      lowStockProducts: lowStockResult?.count || 0,
      totalUsers: usersResult?.count || 0,
      topProducts,
    });
    return;

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to load stats" });
    return;
  }
});

// ==============================
// ✅ GET ALL ORDERS (ADMIN)
// ==============================
router.get("/admin/orders", requireAdmin, async (req, res): Promise<void> => {
  try {
    const orders = await db.select().from(ordersTable);

    res.json(orders);
    return;

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
    return;
  }
});

// ==============================
// ✅ UPDATE ORDER STATUS
// ==============================
router.patch("/orders/:id/status", requireAdmin, async (req, res): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const { status } = req.body;

    if (!status) {
      res.status(400).json({ error: "Status required" });
      return;
    }

    await db
      .update(ordersTable)
      .set({ status })
      .where(eq(ordersTable.id, id));

    res.json({ success: true });
    return;

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update order" });
    return;
  }
});

export default router;
=======
import { Router, type IRouter } from "express";
import { sql } from "drizzle-orm";
import { db, usersTable, productsTable, ordersTable } from "@workspace/db";
import { requireAdmin } from "../lib/auth";

const router: IRouter = Router();

router.get("/admin/stats", requireAdmin, async (_req, res): Promise<void> => {
  const [userCount] = await db.select({ count: sql<number>`count(*)::int` }).from(usersTable);
  const [productCount] = await db.select({ count: sql<number>`count(*)::int` }).from(productsTable);
  const [orderCount] = await db.select({ count: sql<number>`count(*)::int` }).from(ordersTable);

  const revenueResult = await db.select({ total: sql<string>`sum(total)` }).from(ordersTable);
  const totalRevenue = Number(revenueResult[0]?.total ?? 0);

  const pendingResult = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(ordersTable)
    .where(sql`status = 'pending'`);
  const pendingOrders = pendingResult[0]?.count ?? 0;

  const lowStockResult = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(productsTable)
    .where(sql`stock < 10`);
  const lowStockProducts = lowStockResult[0]?.count ?? 0;

  const recentOrders = await db
    .select()
    .from(ordersTable)
    .orderBy(sql`created_at desc`)
    .limit(5);

  const topProducts = await db
    .select()
    .from(productsTable)
    .limit(5);

  res.json({
    totalUsers: userCount?.count ?? 0,
    totalProducts: productCount?.count ?? 0,
    totalOrders: orderCount?.count ?? 0,
    totalRevenue,
    pendingOrders,
    lowStockProducts,
    recentOrders: recentOrders.map((o) => ({
      id: o.id,
      userId: o.userId,
      userName: null,
      items: o.items ?? [],
      total: Number(o.total),
      status: o.status,
      shippingAddress: o.shippingAddress,
      paymentMethod: o.paymentMethod,
      createdAt: o.createdAt.toISOString(),
    })),
    topProducts: topProducts.map((p) => ({
      id: p.id,
      name: p.name,
      price: Number(p.price),
      originalPrice: p.originalPrice ? Number(p.originalPrice) : null,
      description: p.description,
      categoryId: p.categoryId,
      categoryName: null,
      subcategory: p.subcategory,
      imageUrl: p.imageUrl,
      images: p.images ?? [],
      stock: p.stock,
      vendorId: p.vendorId,
      vendorName: null,
      rating: null,
      reviewCount: 0,
      isFeatured: p.isFeatured,
      discount: p.discount ? Number(p.discount) : null,
      createdAt: p.createdAt.toISOString(),
    })),
  });
});

export default router;
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
