import express from "express";
import { createServer as createViteServer } from "vite";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder");

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/create-checkout-session", async (req, res) => {
    const { modelId, size, price, isDeposit } = req.body;

    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"], // card includes Apple Pay/Google Pay via Stripe's automatic handling if configured, but explicit is better
        line_items: [
          {
            price_data: {
              currency: "aud",
              product_data: {
                name: isDeposit ? `Site Booking Deposit - Luvano ${modelId}` : `Luvano ${modelId} - ${size}m System`,
                description: isDeposit 
                  ? `Deposit to secure your priority site consultation.` 
                  : `Architectural Pergola System including installation.`,
              },
              unit_amount: (isDeposit ? Math.round(price * 0.1) : price) * 100, // Stripe expects cents
            },
            quantity: 1,
          },
        ],
        mode: "payment",
        success_url: `${process.env.APP_URL || 'http://localhost:3000'}/?success=true`,
        cancel_url: `${process.env.APP_URL || 'http://localhost:3000'}/?canceled=true`,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      console.error("Stripe error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
    app.get("*", (req, res) => {
      res.sendFile("dist/index.html", { root: "." });
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
