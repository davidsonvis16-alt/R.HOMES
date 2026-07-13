import express from 'express';
import path from 'path';
import fs from 'fs';
import AdmZip from 'adm-zip';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Lazily initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON parsing middleware
  app.use(express.json());

  // API endpoints
  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', time: new Date().toISOString() });
  });

  // ZIP Download endpoint for mobile/desktop source download
  app.get('/api/download-zip', (req, res) => {
    try {
      const zip = new AdmZip();
      
      const addDirectoryToZip = (dirPath: string, zipPath: string = '') => {
        const files = fs.readdirSync(dirPath);
        for (const file of files) {
          const fullPath = path.join(dirPath, file);
          const stat = fs.statSync(fullPath);
          const relativeZipPath = zipPath ? `${zipPath}/${file}` : file;
          
          if (stat.isDirectory()) {
            if (file === 'node_modules' || file === 'dist' || file === '.git') {
              continue;
            }
            addDirectoryToZip(fullPath, relativeZipPath);
          } else {
            if (file === '.env' || file === 'package-lock.json') {
              continue; // Skip lock file and environment secrets
            }
            zip.addLocalFile(fullPath, zipPath);
          }
        }
      };
      
      addDirectoryToZip(process.cwd());
      
      const zipBuffer = zip.toBuffer();
      
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', 'attachment; filename=luxury-estates-project.zip');
      res.send(zipBuffer);
    } catch (err: any) {
      console.error('ZIP generation failed:', err);
      res.status(500).json({ error: 'Failed to generate project ZIP', details: err.message });
    }
  });

  // AI Property Recommendations endpoint using Gemini
  app.post('/api/recommendations', async (req, res) => {
    try {
      const { userQuery, propertyList } = req.body;

      if (!userQuery) {
        return res.status(400).json({ error: 'User query is required.' });
      }

      // Check if API key is present
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error: 'Gemini API is not configured. Please add GEMINI_API_KEY under Settings > Secrets.',
          fallback: true
        });
      }

      const ai = getGeminiClient();

      // Format a concise properties list for the LLM
      const formattedProps = (propertyList || []).map((p: any) => ({
        id: p.id,
        title: p.title,
        price: p.price,
        city: p.city,
        type: p.type,
        status: p.status,
        bedrooms: p.bedrooms,
        bathrooms: p.bathrooms,
        size: p.size,
        amenities: p.amenities
      }));

      const systemInstruction = `You are the elite AI Estates Liaison for Reality Homes, a $50k ultra-luxury property platform.
Your task is to analyze the user's real estate request and recommend the top 1 to 3 properties from our curated exclusive dataset of properties.
Format your response as a strict JSON object with these exact keys:
- "recommendedIds": string[] (Array of matching property IDs, e.g. ["prop-1", "prop-2"])
- "explanations": Record<string, string> (Object mapping recommended property ID to a personalized luxury explanation explaining why it fits their search)
- "message": string (A polite, elegant, elite concierge message summarizing your recommendation)

If no properties match closely, select 2 closest properties as alternatives and explain why they are good fallback options, or suggest adjusting budget/location.
NEVER invent any properties or IDs not present in our dataset. Only use the property IDs provided.`;

      const prompt = `Exclusive Dataset:
${JSON.stringify(formattedProps, null, 2)}

User's Luxurious Desire:
"${userQuery}"

Select matching property IDs, write elite personalized matching reasons, and formulate your concierge response.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendedIds: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'The property IDs recommended for the user.'
              },
              explanations: {
                type: Type.OBJECT,
                description: 'A key-value map of property ID to custom bespoke concierge explanation.',
                properties: {} // Dynamic key-values matching recommendedIds
              },
              message: {
                type: Type.STRING,
                description: 'Conscious elegant summary response from the concierge.'
              }
            },
            required: ['recommendedIds', 'explanations', 'message']
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Empty response from Gemini API');
      }

      const recommendationData = JSON.parse(responseText.trim());
      return res.json(recommendationData);

    } catch (error: any) {
      console.error('AI recommendation failure:', error);
      return res.status(500).json({
        error: 'The AI Concierge encountered an elite processing error. Please try again.',
        details: error.message
      });
    }
  });

  // Serve static assets with Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Reality Homes Luxury Server running on http://localhost:${PORT}`);
  });
}

startServer();
