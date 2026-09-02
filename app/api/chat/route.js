

import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "node:fs";
import path from "node:path";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const chatModel = genAI.getGenerativeModel({
  model: "gemini-3.5-flash-lite",
  generationConfig: {
    maxOutputTokens: 500,
    temperature: 0.3
  }
});

// ویب سائٹ سے اسکریپ کیا ہوا اصل ڈیٹا فائل سے پڑھنا
function getWebsiteOriginalData() {
  try {
    const filePath = path.join(process.cwd(), "lib", "websiteKnowledge.json");
    if (fs.existsSync(filePath)) {
      const chunks = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      return chunks.join("\n\n");
    }
  } catch (err) {
    console.warn("Could not read websiteKnowledge.json:", err.message);
  }
  return "";
}

export async function POST(req) {
  try {
    const { message } = await req.json();

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // آپ کی ویب سائٹ کا 100% اصل اسکریپ شدہ ڈیٹا
    const originalSiteContent = getWebsiteOriginalData();

   const prompt = `
You are the official AI Assistant for this website.
Answer the user's question based on the [Original Website Content] provided below.

[Original Website Content]:
${originalSiteContent}

[User Question]:
"${message}"

Instructions:
1. Casual & Goodbyes: For greetings ("Hi", "Hello"), pleasantries ("Thanks", "Okay"), or farewells ("bye", "ok by", "Allah hafiz"), reply warmly and politely (e.g., "You're welcome! Have a great day ahead!" or "Allah Hafiz! Feel free to reach out anytime."). Do NOT say "information not found" for casual chat or goodbyes.
2. Answering Questions: For actual questions, answer accurately using the website content in 2 to 3 concise sentences.
3. Language Matching: Reply in the same language the user speaks (English, Roman Urdu, or Urdu).
4. Missing Info: Only say "this detail is not available on the website" if the user asks a serious specific question about products/pricing that is genuinely not on the site.
`;

    const result = await chatModel.generateContent(prompt);
    const reply = result.response.text();

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API Error Detailed:", error);
    return NextResponse.json(
      { error: "Something went wrong, please try again." },
      { status: 500 }
    );
  }
}