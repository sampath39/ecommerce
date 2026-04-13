import { pgTable, text, serial, timestamp, integer, numeric, json, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

<<<<<<< HEAD
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled"
]);
=======
export const orderStatusEnum = pgEnum("order_status", ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"]);
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0

export const ordersTable = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => usersTable.id).notNull(),
<<<<<<< HEAD

  items: json("items").notNull().$type<Array<{
    productId: number;
    name: string;
    price: number;
    quantity: number;
    imageUrl?: string | null;
  }>>(),

  total: numeric("total", { precision: 10, scale: 2 }).notNull(),

  status: orderStatusEnum("status").notNull().default("pending"),

  // ✅ FULL ADDRESS
  shippingAddress: json("shipping_address").$type<{
    fullName: string;
    phone: string;
    doorNo: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
  }>(),

  paymentMethod: text("payment_method"),

  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({
  id: true,
  createdAt: true,
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof ordersTable.$inferSelect;
=======
  items: json("items").notNull().$type<Array<{ productId: number; name: string; price: number; quantity: number; imageUrl?: string | null }>>(),
  total: numeric("total", { precision: 10, scale: 2 }).notNull(),
  status: orderStatusEnum("status").notNull().default("pending"),
  shippingAddress: text("shipping_address"),
  paymentMethod: text("payment_method"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertOrderSchema = createInsertSchema(ordersTable).omit({ id: true, createdAt: true });
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof ordersTable.$inferSelect;
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
