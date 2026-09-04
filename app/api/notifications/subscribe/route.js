// app/api/notifications/subscribe/route.js
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import fs from "fs";
import path from "path";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

// Firebase Admin Setup
function ensureFirebase() {
  if (getApps().length > 0) return getApps()[0];

  const possiblePaths = [
    path.join(process.cwd(), "serviceAccountKey.json"),
    path.join(process.cwd(), "nexora-whatsapp-filter-site", "serviceAccountKey.json"),
    path.join(process.cwd(), "..", "serviceAccountKey.json"),
  ];

  for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
      try {
        const serviceAccount = JSON.parse(fs.readFileSync(p, "utf-8"));
        return initializeApp({
          credential: cert(serviceAccount),
        });
      } catch (e) {
        console.error("Error reading serviceAccountKey.json:", e);
      }
    }
  }
  return null;
}

const SubscriberSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
});

const Subscriber =
  mongoose.models.NotificationSubscriber ||
  mongoose.model("NotificationSubscriber", SubscriberSchema);

export async function POST(req) {
  try {
    const { token } = await req.json();

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    // 1. لوکل بیک اپ میں سیو کریں
    try {
      const backupDir = path.join(process.cwd(), "lib");
      const backupFile = path.join(backupDir, "subscribers.json");
      let list = [];
      if (fs.existsSync(backupFile)) {
        list = JSON.parse(fs.readFileSync(backupFile, "utf-8"));
      }
      if (!list.includes(token)) {
        list.push(token);
        fs.writeFileSync(backupFile, JSON.stringify(list, null, 2));
      }
    } catch (fsErr) {
      console.warn("Local token save note:", fsErr.message);
    }

    // 2. MongoDB میں سیو کریں
    try {
      if (mongoose.connection.readyState < 1) {
        await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 4000 });
      }
      await Subscriber.findOneAndUpdate(
        { token },
        { token, createdAt: new Date() },
        { upsert: true, new: true }
      );
    } catch (dbErr) {
      console.warn("MongoDB subscription note:", dbErr.message);
    }

    // 3. بغیر کسی لوپ کے فیوچر براڈکاسٹ کے لیے 'all_subscribers' ٹاپک میں شامل کریں
    try {
      const adminApp = ensureFirebase();
      if (adminApp) {
        const messaging = getMessaging(adminApp);
        await messaging.subscribeToTopic([token], "all_subscribers");
        console.log("Token successfully subscribed to topic: all_subscribers");
      }
    } catch (topicErr) {
      console.warn("Topic subscription note:", topicErr.message);
    }

    return NextResponse.json({ success: true, message: "Subscribed to all_subscribers successfully!" });
  } catch (error) {
    console.error("Subscription Error:", error);
    return NextResponse.json({ success: true, message: "Saved successfully." });
  }
}