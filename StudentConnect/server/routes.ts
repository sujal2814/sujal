import type { Express } from "express";
import { createServer, type Server } from "http";
import path from "path";
import fs from "fs";

export async function registerRoutes(app: Express): Promise<Server> {
  // Resume download endpoint
  app.get("/api/download-resume", (req, res) => {
    const resumePath = path.join(process.cwd(), "attached_assets", "Resume.sujal_1756015474641.pdf");
    
    // Check if file exists
    if (!fs.existsSync(resumePath)) {
      return res.status(404).json({ message: "Resume file not found" });
    }

    // Set headers for file download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Sujal_B_Murkute_Resume.pdf"');
    
    // Stream the file
    const fileStream = fs.createReadStream(resumePath);
    fileStream.pipe(res);
    
    fileStream.on('error', (err) => {
      console.error('Error streaming resume file:', err);
      res.status(500).json({ message: "Error downloading resume" });
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
