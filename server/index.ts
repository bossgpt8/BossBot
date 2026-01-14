import express from "express";
import { registerRoutes } from "./routes";
import path from "path";
import fs from "fs";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

(async () => {
  const server = await registerRoutes(app);
  
  // Custom static file serving
  const distPath = path.resolve(process.cwd(), "dist", "public");
  const clientPath = path.resolve(process.cwd(), "client");
  
  // Logging middleware
  app.use((req, res, next) => {
    const start = Date.now();
    res.on("finish", () => {
      if (req.path.startsWith("/api")) {
        console.log(`${req.method} ${req.path} ${res.statusCode} in ${Date.now() - start}ms`);
      }
    });
    next();
  });

  // API routes are handled by registerRoutes
  
  // Serve static files
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api")) return next();
      res.sendFile(path.resolve(distPath, "index.html"));
    });
  } else {
    // In Replit environment or development without build
    app.use(express.static(clientPath));
    app.get("*", (req, res, next) => {
      if (req.path.startsWith("/api")) return next();
      // Try to serve index.html from client folder
      const indexPath = path.resolve(clientPath, "index.html");
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send("Frontend not built and client/index.html not found.");
      }
    });
  }

  const PORT = Number(process.env.PORT) || 5000;
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Boss Bot Server active on port ${PORT}`);
  });
})();
