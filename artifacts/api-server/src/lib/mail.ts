<<<<<<< HEAD
import nodemailer from "nodemailer";
import { generateInvoiceBuffer } from "./invoice";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
=======
// backend/lib/mail.ts
import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

<<<<<<< HEAD
export async function sendOrderWithInvoice(
  user: any,
  order: any
) {
  try {
    const pdfBuffer = await generateInvoiceBuffer(order, user);

    const mailOptions = {
      from: `"Yelements" <${process.env.SMTP_USER}>`,
      to: user.email,
      cc: "skyoptixinternational@gmail.com", // ✅ OWNER EMAIL
      subject: `Invoice for Order #${order.id}`,
      html: `
        <h2>Order Confirmed ✅</h2>
        <p>Hello ${user.name},</p>
        <p>Your order <b>#${order.id}</b> has been placed.</p>
        <p>Total: ₹${order.total}</p>
        <p>Please find your invoice attached.</p>
      `,
      attachments: [
        {
          filename: `invoice_${order.id}.pdf`,
          content: pdfBuffer,
        },
      ],
    };

    await transporter.sendMail(mailOptions);

    console.log("📧 Invoice email sent");
  } catch (err) {
    console.error("❌ Email + Invoice failed:", err);
  }
=======
// Optional helper
export async function sendOrderConfirmation(to: string, orderId: number, total: number) {
  await transporter.sendMail({
    from: `"Yelements" <${process.env.SMTP_USER}>`,
    to,
    subject: `Order Confirmed - #${orderId}`,
    html: `<h2>Thank you! Order #${orderId}</h2><p>Total: ₹${total}</p>`,
  });
>>>>>>> cf99d1414c8e837b04a773d6a0e41eb5745afea0
}