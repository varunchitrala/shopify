import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { getAdminFirestore } from "./src/lib/firebase-admin.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Example Admin Route: Sync Inventory (Internal use)
  app.post("/api/admin/sync-inventory", async (req, res) => {
    const db = getAdminFirestore();
    if (!db) {
      return res.status(503).json({ error: "Firebase Admin not initialized" });
    }
    
    try {
      // In a real app, you might sync with an external ERP or warehouse
      // For now, we'll just return success
      res.json({ success: true, message: "Inventory sync triggered" });
    } catch (error) {
      res.status(500).json({ error: String(error) });
    }
  });

  // Example real-time state endpoint (though we'll use Firebase for main real-time)
  let activeUsers = 0;
  app.get("/api/stats", (req, res) => {
    res.json({ activeUsers });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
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

startServer().catch((err) => {
  console.error("Error starting server:", err);
  process.exit(1);
});
