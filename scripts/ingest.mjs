import fs from "node:fs";
import axios from "axios";
import * as cheerio from "cheerio";
import mongoose from "mongoose";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

// 1. Mongoose Schema
const ChunkSchema = new mongoose.Schema({
  pageUrl: { type: String, required: true },
  text: { type: String, required: true },
  embedding: { type: [Number], required: true },
  createdAt: { type: Date, default: Date.now }
});

const KnowledgeChunk = mongoose.models.KnowledgeChunk || mongoose.model("KnowledgeChunk", ChunkSchema);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// 2. گوگل سے دستیاب ماڈل معلوم کرنے کا فنکشن
async function getWorkingEmbeddingModel() {
  try {
    const res = await axios.get(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );
    const models = res.data.models || [];
    const embeddingModel = models.find(m => 
      m.supportedGenerationMethods && m.supportedGenerationMethods.includes("embedContent")
    );

    if (embeddingModel) {
      const cleanName = embeddingModel.name.replace("models/", "");
      console.log(`Found active embedding model: ${cleanName}`);
      return genAI.getGenerativeModel({ model: cleanName });
    }
  } catch (err) {
    console.warn("Could not list models dynamically, falling back to default.");
  }
  return genAI.getGenerativeModel({ model: "embedding-001" });
}

// 3. ویب سائٹ سے ٹیکسٹ نکالنا
async function getPageText(url) {
  try {
    const { data: html } = await axios.get(url);
    const $ = cheerio.load(html);
    $("script, style, noscript, svg").remove();
    return $("body").text().replace(/\s+/g, " ").trim();
  } catch (error) {
    console.error("Scraping Error:", error.message);
    return null;
  }
}

// 4. ٹیکسٹ کو ٹکڑوں میں تقسیم کرنا
function splitIntoChunks(text, chunkSize = 350, overlap = 40) {
  const words = text.split(" ");
  const chunks = [];
  for (let i = 0; i < words.length; i += (chunkSize - overlap)) {
    const chunk = words.slice(i, i + chunkSize).join(" ");
    if (chunk.trim().length > 10) {
      chunks.push(chunk.trim());
    }
  }
  return chunks;
}

// 5. مین اسکرپٹ
async function start() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB!");

    await KnowledgeChunk.deleteMany({});
    console.log("Old knowledge chunks cleared.");

    const embeddingModel = await getWorkingEmbeddingModel();

    const siteUrl = process.env.SITE_URL || "https://nexoravoice.ukdialer.online";
    console.log(`Scraping website from: ${siteUrl} ...`);

    const rawText = await getPageText(siteUrl);
    if (!rawText) {
      console.log("Error: No text found on website. Make sure your Next.js server is running.");
      return;
    }

    const chunks = splitIntoChunks(rawText);
    console.log(`Created ${chunks.length} chunks from the landing page.`);
fs.writeFileSync("lib/websiteKnowledge.json", JSON.stringify(chunks, null, 2));
    console.log("Website original chunks saved to lib/websiteKnowledge.json!");
    for (let i = 0; i < chunks.length; i++) {
      const chunkText = chunks[i];
      console.log(`Generating embedding for chunk ${i + 1}/${chunks.length}...`);

      const result = await embeddingModel.embedContent(chunkText);
      const vectorValues = result.embedding.values;

      await KnowledgeChunk.create({
        pageUrl: siteUrl,
        text: chunkText,
        embedding: vectorValues
      });

      // 1 سیکنڈ کا وقفہ
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    console.log("\n✅ زبردست! سارا ڈیٹا کامیابی سے MongoDB میں Save ہو گیا ہے۔");
  } catch (error) {
    console.error("Execution Error:", error.message || error);
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed.");
  }
}

start();