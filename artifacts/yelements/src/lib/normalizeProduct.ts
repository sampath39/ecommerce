import { Product } from "@workspace/api-client-react";
import { z } from "zod";

<<<<<<< HEAD
// ✅ SCHEMA
=======
// ✅ schema
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
const ProductSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number(),

  description: z.string().optional(),
  imageUrl: z.string().optional(),

  categoryName: z.string().optional(),
  stock: z.number().optional(),
  rating: z.number().optional(),
  reviewCount: z.number().optional(),

  discount: z.number().optional(),
  originalPrice: z.number().optional(),
  isFeatured: z.boolean().optional(),
});

<<<<<<< HEAD
// ✅ TYPE
export type SafeProduct = z.infer<typeof ProductSchema>;

// ✅ CATEGORY MAP (🔥 IMPORTANT FIX)
const categoryMap: Record<number, string> = {
  2: "Stationery",
  3: "Medical",
  4: "Laboratory",
  5: "Surgical",
  6: "Canteen",
  7: "Housekeeping",
  8: "Miscellaneous",
};

// ✅ NORMALIZE ONE PRODUCT
=======
// ✅ SAFE TYPE
export type SafeProduct = z.infer<typeof ProductSchema>;

// ✅ normalize ONE
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
export function normalizeProduct(p: Product): SafeProduct {
  return {
    id: p.id,
    name: p.name ?? "Unnamed Product",
<<<<<<< HEAD

    // ✅ FIX: price string → number
    price: Number(p.price ?? 0),
=======
    price: p.price ?? 0,
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0

    description: p.description ?? "",
    imageUrl: p.imageUrl ?? "",

<<<<<<< HEAD
    // 🔥 MAIN FIX: always map categoryId
    categoryName:
      categoryMap[p.categoryId as number] ||
      p.categoryName ||
      "General",

=======
    categoryName: p.categoryName ?? "General",
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    stock: p.stock ?? 0,
    rating: p.rating ?? 4,
    reviewCount: p.reviewCount ?? 0,

    discount: p.discount ?? 0,
<<<<<<< HEAD
    originalPrice: Number(p.originalPrice ?? p.price ?? 0),
=======
    originalPrice: p.originalPrice ?? p.price ?? 0,
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    isFeatured: p.isFeatured ?? false,
  };
}

<<<<<<< HEAD
// ✅ NORMALIZE ARRAY
=======
// ✅ normalize ARRAY
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
export function normalizeProducts(products: Product[]): SafeProduct[] {
  return products.map(normalizeProduct);
}