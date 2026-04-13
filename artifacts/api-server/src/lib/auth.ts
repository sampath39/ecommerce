import { Request, Response, NextFunction } from "express";
import crypto from "crypto";

// 🔐 HASH PASSWORD
export function hashPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(password + "yelements_salt")
    .digest("hex");
}

<<<<<<< HEAD
// 🔑 GENERATE TOKEN (with expiry)
export function generateToken(userId: number, role: string): string {
  const expiresIn = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 days

  const payload = `${userId}:${role}:${expiresIn}`;
=======
// 🔑 GENERATE TOKEN
export function generateToken(userId: number, role: string): string {
  const payload = `${userId}:${role}:${Date.now()}`;
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  const secret = process.env.SESSION_SECRET || "secret";

  const signature = crypto
    .createHash("sha256")
    .update(payload + secret)
    .digest("hex");

  return Buffer.from(`${payload}:${signature}`).toString("base64");
}

// 🔍 VERIFY TOKEN
export function verifyToken(
  token: string
): { userId: number; role: string } | null {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const parts = decoded.split(":");

    if (parts.length < 4) return null;

    const userId = parseInt(parts[0], 10);
    const role = parts[1];
<<<<<<< HEAD
    const expires = parseInt(parts[2], 10);
    const signature = parts[3];

    const payload = `${userId}:${role}:${expires}`;
=======
    const timestamp = parts[2];
    const signature = parts[3];

    const payload = `${userId}:${role}:${timestamp}`;
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    const secret = process.env.SESSION_SECRET || "secret";

    const expectedSignature = crypto
      .createHash("sha256")
      .update(payload + secret)
      .digest("hex");

<<<<<<< HEAD
    // ❌ invalid signature
    if (signature !== expectedSignature) return null;

    // ❌ expired token
    if (Date.now() > expires) return null;

=======
    if (signature !== expectedSignature) return null;

>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    return { userId, role };
  } catch {
    return null;
  }
}

// 🔒 REQUIRE AUTH
export function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const token = authHeader.slice(7);
  const payload = verifyToken(token);

  if (!payload) {
<<<<<<< HEAD
    res.status(401).json({ error: "Invalid or expired token" });
=======
    res.status(401).json({ error: "Invalid token" });
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    return;
  }

  (req as any).userId = payload.userId;
  (req as any).userRole = payload.role;

  next();
}

// 👑 ADMIN ONLY
export function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  requireAuth(req, res, () => {
    if ((req as any).userRole !== "admin") {
<<<<<<< HEAD
      res.status(403).json({ error: "Admin only" });
      return;
    }
    next();
  });
}

// 🏪 VENDOR ONLY ✅ (NEW)
export function requireVendor(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  requireAuth(req, res, () => {
    if ((req as any).userRole !== "vendor") {
      res.status(403).json({ error: "Vendor only" });
=======
      res.status(403).json({ error: "Forbidden" });
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
      return;
    }
    next();
  });
}

// 🏪 VENDOR OR ADMIN
export function requireVendorOrAdmin(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  requireAuth(req, res, () => {
    const role = (req as any).userRole;

    if (role !== "admin" && role !== "vendor") {
      res.status(403).json({ error: "Forbidden" });
      return;
    }

    next();
  });
}

// 🔓 OPTIONAL AUTH
export function optionalAuth(
  req: Request,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;

<<<<<<< HEAD
  if (authHeader?.startsWith("Bearer ")) {
=======
  if (authHeader && authHeader.startsWith("Bearer ")) {
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
    const token = authHeader.slice(7);
    const payload = verifyToken(token);

    if (payload) {
      (req as any).userId = payload.userId;
      (req as any).userRole = payload.role;
    }
  }

  next();
}