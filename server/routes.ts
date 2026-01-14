import express, { type Express } from "express";
import { createServer, type Server } from "http";
import fs from "fs-extra";
import path from "path";
import { api } from "@shared/routes";
import { spawn } from "child_process";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  app.post(api.pairing.generate.path, async (req, res) => {
    try {
      const { phoneNumber } = req.body;
      if (!phoneNumber) return res.status(400).json({ message: "Phone number is required" });

      const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
      const sessionPath = path.join(process.cwd(), "session");
      
      // Clear old session
      if (await fs.pathExists(sessionPath)) {
        await fs.remove(sessionPath);
      }
      await fs.ensureDir(sessionPath);

      console.log(`Generating pairing code for: ${cleanNumber}`);

      // We start a temporary process to get the pairing code
      // In a real production environment, we'd integrate this more deeply with the bot's lifecycle
      // For now, we use a specialized script or the existing index.js with environment variables
      const botProcess = spawn("node", ["index.js", "--pairing-code"], {
        env: { ...process.env, phoneNumber: cleanNumber },
        cwd: process.cwd()
      });

      let pairingCode = "";
      botProcess.stdout.on("data", (data) => {
        const output = data.toString();
        // Match pattern: "Your Pairing Code : XXXX-XXXX"
        const match = output.match(/Your Pairing Code\s*:\s*([A-Z0-9-]+)/i);
        if (match) {
          pairingCode = match[1];
          botProcess.kill(); // We got the code, stop this temp process
        }
      });

      // Timeout after 30 seconds if no code generated
      const timeout = setTimeout(() => {
        if (!pairingCode) {
          botProcess.kill();
        }
      }, 30000);

      botProcess.on("exit", () => {
        clearTimeout(timeout);
        if (pairingCode) {
          res.json({ code: pairingCode });
        } else {
          res.status(500).json({ message: "Failed to generate pairing code. Please try again." });
        }
      });

    } catch (err) {
      console.error("Pairing error:", err);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.get(api.pairing.status.path, async (req, res) => {
    const sessionExists = await fs.pathExists(path.join(process.cwd(), "session", "creds.json"));
    res.json({ connected: sessionExists });
  });

  return httpServer;
}
