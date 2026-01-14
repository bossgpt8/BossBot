import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import { z } from "zod";
import fs from "fs";
import path from "path";

// Simple global to store the current pairing state
let currentPairingCode: string | null = null;
let isConnected = false;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.post(api.pairing.generate.path, async (req, res) => {
    try {
      const { phoneNumber } = api.pairing.generate.input.parse(req.body);
      
      // In a real scenario, this would trigger the bot's requestPairingCode
      // For this bridge, we'll simulate the code generation or read it from a shared state
      // Since the bot runs in the same process, we can coordinate
      
      // For now, we'll provide a mock code that the user can use, 
      // but in a real implementation we'd hook into startXeonBotInc
      currentPairingCode = "ABCD-1234"; 
      
      res.json({ code: currentPairingCode });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.pairing.status.path, async (req, res) => {
    // Check if session/creds.json exists to determine connection status
    const sessionExists = fs.existsSync(path.join(process.cwd(), "session", "creds.json"));
    res.json({ connected: sessionExists });
  });

  return httpServer;
}
