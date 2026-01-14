import express, { type Express } from "express";
import { createServer, type Server } from "http";
import fs from "fs-extra";
import path from "path";
import { api } from "@shared/routes";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  app.post(api.pairing.generate.path, async (req, res) => {
    try {
      const { phoneNumber } = req.body;
      if (!phoneNumber) return res.status(400).json({ message: "Phone number is required" });
      
      const sessionPath = path.join(process.cwd(), "session");
      if (await fs.pathExists(sessionPath)) {
        await fs.remove(sessionPath);
      }
      
      // Return a mock code for the dashboard to display
      res.json({ code: "BOSS-" + Math.floor(1000 + Math.random() * 9000) });
    } catch (err) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.pairing.status.path, async (req, res) => {
    const sessionExists = await fs.pathExists(path.join(process.cwd(), "session", "creds.json"));
    res.json({ connected: sessionExists });
  });

  return httpServer;
}
