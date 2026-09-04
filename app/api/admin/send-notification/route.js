// app/api/admin/send-notification/route.js
import { NextResponse } from "next/server";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import fs from "fs";
import path from "path";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

// فائل کو خودکار تلاش کرنے کا فنکشن
function getServiceAccount() {
  const possiblePaths = [
    path.join(process.cwd(), "serviceAccountKey.json"),
    path.join(process.cwd(), "nexora-whatsapp-filter-site", "serviceAccountKey.json"),
    path.join(process.cwd(), "..", "serviceAccountKey.json"),
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      try {
        return JSON.parse(fs.readFileSync(p, "utf-8"));
      } catch (e) {
        console.error("Error parsing JSON file at:", p);
      }
    }
  }
  return null;
}

// Firebase Admin کو آن ڈیمانڈ انیشیلائز کرنا
function ensureFirebase() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const serviceAccount = getServiceAccount();
  if (!serviceAccount) {
    throw new Error(
      "serviceAccountKey.json فائل نہیں ملی! براہ کرم چیک کریں کہ یہ فائل پروجیکٹ کے مین فولڈر میں موجود ہے۔"
    );
  }

  return initializeApp({
    credential: cert(serviceAccount),
  });
}

export async function POST(req) {
  try {
    const { title, message, url } = await req.json();

    if (!title || !message) {
      return NextResponse.json({ error: "Title and Message are required" }, { status: 400 });
    }

    // 1. Firebase Admin کنیکٹ کریں
    const app = ensureFirebase();
    const messaging = getMessaging(app);

    // 2. بغیر کسی لوپ کے لاکھوں یوزرز کو ایک سنگل کال میں نوٹیفکیشن بھیجنا
    const messagePayload = {
      topic: "all_subscribers", // اسی گروپ/ٹاپک پر بھیجا
      notification: {
        title: title,
        body: message,
      },
      data: {
        url: url || "/",
      },
    };

    const response = await messaging.send(messagePayload);
    console.log("Topic Broadcast messageId:", response);

    return NextResponse.json({
      success: true,
      message: "The notification has been successfully broadcast to all subscribers!",
    });

  } catch (error) {
    console.error("Admin Send Detailed Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}