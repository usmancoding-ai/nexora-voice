
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getMessaging } from "firebase-admin/messaging";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import fs from "fs";
import path from "path";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

const COOKIE_NAME = "nexora_admin_session";
const SESSION_DURATION = 7 * 24 * 60 * 60;

// MongoDB connection
async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(process.env.MONGO_URI);
}

// Admin model (same collection used by your admin seed script)
const AdminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { collection: "admins" }
);

const Admin =
  mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

// Secure signed session
function createSession(admin) {
  const payload = {
    id: admin._id.toString(),
    email: admin.email,
    exp: Math.floor(Date.now() / 1000) + SESSION_DURATION,
  };

  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");

  const signature = crypto
    .createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
    .update(data)
    .digest("base64url");

  return `${data}.${signature}`;
}

function verifySessionToken(token) {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return null;

  try {
    const [data, signature] = token.split(".");
    if (!data || !signature) return null;

    const expected = crypto
      .createHmac("sha256", process.env.ADMIN_SESSION_SECRET)
      .update(data)
      .digest();

    const received = Buffer.from(signature, "base64url");

    if (
      expected.length !== received.length ||
      !crypto.timingSafeEqual(expected, received)
    ) {
      return null;
    }

    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    );

    if (payload.exp < Math.floor(Date.now() / 1000)) return null;

    return payload;
  } catch {
    return null;
  }
}

async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  return verifySessionToken(token);
}

// Firebase service account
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
      } catch {
        console.error("Error parsing Firebase service account JSON");
      }
    }
  }

  return null;
}

function ensureFirebase() {
  if (getApps().length > 0) return getApps()[0];

  const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_KEY;

  if (!serviceAccountJson) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT_KEY is missing");
  }

  const serviceAccount = JSON.parse(serviceAccountJson);

  return initializeApp({
    credential: cert({
      ...serviceAccount,
      privateKey: serviceAccount.private_key.replace(/\\n/g, "\n"),
    }),
  });
}

// POST: Login OR Send Notification
export async function POST(req) {
  try {
    const body = await req.json();
    const action = body.action || "send";

    // ADMIN LOGIN
    if (action === "login") {
      const { email, password } = body;

      if (!email || !password) {
        return NextResponse.json(
          { success: false, error: "Email and password are required" },
          { status: 400 }
        );
      }

      if (!process.env.ADMIN_SESSION_SECRET) {
        throw new Error("ADMIN_SESSION_SECRET is missing");
      }

      await connectDB();

      const admin = await Admin.findOne({
        email: email.trim().toLowerCase(),
      });

      if (!admin || !(await bcrypt.compare(password, admin.password))) {
        return NextResponse.json(
          { success: false, error: "Invalid email or password" },
          { status: 401 }
        );
      }

      const token = createSession(admin);
      const cookieStore = await cookies();

      cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/",
        maxAge: SESSION_DURATION,
      });

      return NextResponse.json({
        success: true,
        message: "Login successful",
      });
    }

    // SEND NOTIFICATION
    if (action === "send") {
      const session = await getAdminSession();

      if (!session) {
        return NextResponse.json(
          { success: false, error: "Unauthorized. Please login first." },
          { status: 401 }
        );
      }

      const { title, message, url } = body;

      if (!title || !message) {
        return NextResponse.json(
          { error: "Title and Message are required" },
          { status: 400 }
        );
      }

      const app = ensureFirebase();
      const messaging = getMessaging(app);

      const messagePayload = {
        topic: "all_subscribers",
        notification: {
          title,
          body: message,
        },
        data: {
          url: String(url || "/"),
        },
      };

      const response = await messaging.send(messagePayload);

      console.log("Topic Broadcast messageId:", response);

      return NextResponse.json({
        success: true,
        message: "The notification has been successfully broadcast to all subscribers!",
      });
    }

    return NextResponse.json(
      { success: false, error: "Invalid action" },
      { status: 400 }
    );
  } catch (error) {
    console.error("Admin API Error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Server error" },
      { status: 500 }
    );
  }
}

// GET: Check Admin Session
export async function GET() {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      email: session.email,
    });
  } catch (error) {
    console.error("Session Error:", error);

    return NextResponse.json(
      { authenticated: false },
      { status: 500 }
    );
  }
}

// DELETE: Admin Logout
export async function DELETE() {
  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });

  return NextResponse.json({
    success: true,
    message: "Logged out successfully",
  });
}
