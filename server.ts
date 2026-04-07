import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/validate-discount", async (req, res) => {
    const { code } = req.body;
    
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error("STRIPE_SECRET_KEY is not set in environment variables.");
      return res.status(500).json({ 
        error: "Zahlungssystem nicht konfiguriert (STRIPE_SECRET_KEY fehlt in den Secrets)." 
      });
    }

    try {
      const trimmedCode = code.trim();
      console.log(`Checking promotion code: "${trimmedCode}"`);
      const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
      
      // 1. Try to find as a Promotion Code first (exact match)
      let promotionCodes = await stripeClient.promotionCodes.list({
        code: trimmedCode,
        active: true,
        expand: ['data.coupon'],
      });

      // If no exact match, try case-insensitive lookup if the code is different in lowercase
      if (promotionCodes.data.length === 0 && trimmedCode.toLowerCase() !== trimmedCode) {
        console.log(`No exact match for "${trimmedCode}", trying case-insensitive...`);
        promotionCodes = await stripeClient.promotionCodes.list({
          code: trimmedCode.toLowerCase(),
          active: true,
          expand: ['data.coupon'],
        });
      }

      console.log(`Promotion codes found: ${promotionCodes.data.length}`);

      if (promotionCodes.data.length > 0) {
        const promo = promotionCodes.data[0] as any;
        console.log("Promo object found:", JSON.stringify({
          id: promo.id,
          code: promo.code,
          coupon_id: typeof promo.coupon === 'string' ? promo.coupon : promo.coupon?.id
        }));

        let coupon = promo.coupon;

        // If coupon is not expanded (is a string), fetch it
        if (typeof coupon === 'string') {
          console.log(`Retrieving coupon by ID: ${coupon}`);
          coupon = await stripeClient.coupons.retrieve(coupon);
        }

        if (!coupon) {
          console.error("Promotion code found but coupon is missing or could not be retrieved.");
          return res.status(404).json({ error: "Gutschein-Details konnten nicht geladen werden (Coupon fehlt)." });
        }

        const couponName = coupon.name || promo.code || "Rabatt";
        console.log(`Discount applied via Promo Code: ${couponName}`);

        return res.json({
          id: promo.id,
          couponId: coupon.id,
          amountOff: coupon.amount_off ? coupon.amount_off / 100 : null,
          percentOff: coupon.percent_off,
          name: couponName,
        });
      }

      // 2. Fallback: Try to find as a direct Coupon ID if no promo code matches
      console.log(`No promo code found for "${trimmedCode}", trying as direct Coupon ID...`);
      try {
        const directCoupon = await stripeClient.coupons.retrieve(trimmedCode);
        if (directCoupon && directCoupon.valid) {
          console.log(`Discount applied via direct Coupon ID: ${directCoupon.name || trimmedCode}`);
          return res.json({
            id: null,
            couponId: directCoupon.id,
            amountOff: directCoupon.amount_off ? directCoupon.amount_off / 100 : null,
            percentOff: directCoupon.percent_off,
            name: directCoupon.name || "Rabatt",
          });
        }
      } catch (couponErr) {
        console.log("Not a valid direct Coupon ID either.");
      }

      return res.status(404).json({ error: "Dieser Code ist ungültig oder abgelaufen." });

    } catch (error: any) {
      console.error("Stripe discount error:", error);
      res.status(500).json({ 
        error: `Verbindung zu Stripe fehlgeschlagen: ${error.message || 'Unbekannter Fehler'}.` 
      });
    }
  });

  app.post("/api/create-payment-intent", async (req, res) => {
    const { amount, metadata, promoCodeId } = req.body;

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({ error: "Stripe Secret Key nicht konfiguriert." });
    }

    try {
      if (amount === 0) {
        return res.status(400).json({ error: "Betrag muss grösser als 0 sein für Stripe-Zahlungen. Bitte nutze den kostenlosen Checkout." });
      }

      const stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
      const paymentIntent = await stripeClient.paymentIntents.create({
        amount: Math.round(amount * 100), // Stripe expects cents
        currency: "chf",
        metadata: metadata || {},
        automatic_payment_methods: {
          enabled: true,
        },
      });

      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Stripe error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/notify-provider", async (req, res) => {
    const { customer, modules, totalPrice } = req.body;

    // In a real app, you'd use something like Resend, SendGrid, or Nodemailer.
    // Since we don't have credentials, we'll log it and simulate success.
    console.log("--- NEW BOOKING NOTIFICATION ---");
    console.log(`To: ${process.env.PROVIDER_EMAIL}`);
    console.log(`Customer: ${customer.firstName} ${customer.lastName}`);
    console.log(`Email: ${customer.email}`);
    console.log(`Phone: ${customer.phone}`);
    console.log(`Modules: ${modules.join(", ")}`);
    console.log(`Total Price: CHF ${totalPrice}`);
    console.log("---------------------------------");

    res.json({ success: true, message: "Notification sent (simulated)" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    
    // Fallback for SPA in development
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = await fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
