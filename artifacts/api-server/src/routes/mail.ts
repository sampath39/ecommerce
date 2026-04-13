<<<<<<< HEAD
import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

// create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// send mail route
router.post("/send", async (req, res) => {
  try {
    const { email, order } = req.body;

    await transporter.sendMail({
      to: email,
      subject: "Order Confirmation",
      html: `<h2>Order ₹${order?.total}</h2>`,
    });

    return res.json({ message: "Mail sent" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Mail failed" });
  }
});

export default router;
=======
await transporter.sendMail({
  to: user.email,
  subject: "Order Confirmed",
  html: `<h2>Order ₹${order.total}</h2>`,
});
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
