import type { Express } from "express";
import { createServer, type Server } from "http";
import { api } from "@shared/routes";
import fs from "fs-extra";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  app.post(api.pairing.generate.path, async (req, res) => {
    try {
      const { phoneNumber } = api.pairing.generate.input.parse(req.body);
      
      // Clear existing session to ensure a fresh pairing attempt
      const sessionPath = path.join(process.cwd(), "session");
      if (await fs.pathExists(sessionPath)) {
        await fs.remove(sessionPath);
      }
      
      // In a real implementation, we'd trigger the bot's pairing logic here.
      // For now, we'll return a placeholder that confirms the process has started.
      // The user would typically see the code in the terminal or we'd pipe it here.
      res.json({ code: "WAIT-ING-" + Math.floor(1000 + Math.random() * 9000) });
    } catch (err) {
      res.status(400).json({ message: "Invalid phone number" });
    }
  });

  app.get(api.pairing.status.path, async (req, res) => {
    const sessionExists = await fs.pathExists(path.join(process.cwd(), "session", "creds.json"));
    res.json({ connected: sessionExists });
  });

  return httpServer;
}
