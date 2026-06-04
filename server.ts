import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

// Load environment variables for local testing
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialization of Gemini to prevent crashes on startup if key is temporarily absent
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured. Please add it via Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST API for checking API configuration
app.get("/api/config", (req, res) => {
  res.json({
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
  });
});

// AI Room Design Inquiry endpoint
app.post("/api/room-design-inquiry", async (req, res) => {
  try {
    const { spaceType, preferredStyle, budget, dimensions, notes } = req.body;

    if (!spaceType || !preferredStyle || !budget) {
      return res.status(400).json({ error: "Missing required fields: spaceType, preferredStyle, budget." });
    }

    const client = getGeminiClient();

    const systemInstruction = `You are the Principal Creative director at "Atelier – Architecture & Interior Design", Mysuru. You write ultra-premium, customized interior briefs for elite clients. Your style is deeply professional, sophisticated, and encouraging. You mix Italian minimalism with Mysuru royal legacy textures (such as seasoned rosewood or sandalwood panel lines, soft lighting, and marble vein matching). Summarize your advice in a premium structured Markdown format. Speak directly to the client about their specific room dimensions, preferred styles, and budgets. Define: 1. Core Architectural Layout 2. Recommended Textures & Materials (Sandalwood highlight, Turkish marbles, velvet) 3. Signature Accent Lighting Scheme (e.g. concealed 2700K warm LED bays) 4. Smart/Ergonomic Solutions 5. Atelier Design Estimation recommendation. Keep it strictly focused and visually inspiring.`;

    const prompt = `Let's draft a luxury interior design concept for this client inquiry:
- Space Type: ${spaceType}
- Desired Style Preference: ${preferredStyle}
- Budget Category: ${budget}
- Dimensions of Space: ${dimensions || "Standard proportions"}
- Client's Extra Requests: ${notes || "None specified"}

Draft an executive design brief addressing their space. Suggest specific textures, layout arrangements, lighting configurations, and material highlights that make this space spectacular.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    res.json({
      recommendation: response.text,
    });
  } catch (error: any) {
    console.error("Gemini Design Inquiry Error:", error);
    res.status(500).json({
      error: error.message || "An unexpected error occurred during AI brief generation.",
    });
  }
});

// Mount Vite middleware or static files
async function setupViteOrStatic() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Joined Vite development server middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist/.");
  }
}

setupViteOrStatic().then(() => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Atelier Full-Stack Server running on http://localhost:${PORT}`);
  });
});
