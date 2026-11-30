import { NextResponse } from "next/server";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import fs from "fs";
import path from "path";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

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

function ensureFirebase() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const serviceAccount = getServiceAccount();
  if (!serviceAccount) {
    throw new Error(
      "serviceAccountKey.json was not found. Make sure the file is in the project root."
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

    const app = ensureFirebase();
    const messaging = getMessaging(app);

    const messagePayload = {
      topic: "all_subscribers",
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