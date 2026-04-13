import { defineConfig } from "drizzle-kit";
import path from "path";

<<<<<<< HEAD
// ✅ ENV CHECK
if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is missing");
}

export default defineConfig({
  schema: path.join(process.cwd(), "src/schema/index.ts"),

  out: "./drizzle",

  dialect: "postgresql",

  dbCredentials: {
    url: process.env.DATABASE_URL,
  },

  verbose: true,
  strict: true,
});
=======
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL, ensure the database is provisioned");
}

export default defineConfig({
  schema: path.join(__dirname, "./src/schema/index.ts"),
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
