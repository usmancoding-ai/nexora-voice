import { initializeApp, getApps } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// ایپ انیشیلائز کریں
export const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// یوزر سے اجازت لینا اور ٹوکن جنریٹ کرنا
export async function requestNotificationPermission() {
  try {
    if (typeof window === "undefined" || !("Notification" in window)) {
      console.warn("Notifications are not supported in this browser.");
      return null;
    }

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const messaging = getMessaging(app);

      // 1. سروس ورکر رجسٹر کریں
      await navigator.serviceWorker.register("/firebase-messaging-sw.js");
      
      // 2. یہ نئی لائن شامل کریں: اس کے 100% ایکٹیو ہونے کا انتظار کریں
      const registration = await navigator.serviceWorker.ready;

      // 3. اب ٹوکن حاصل کریں
      const token = await getToken(messaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
        serviceWorkerRegistration: registration,
      });

      if (token) {
        console.log("🔥 Device Push Token Generated:", token);
        return token;
      }
    } else {
      console.log("Notification permission denied");
    }
  } catch (error) {
    console.error("Error retrieving FCM push token:", error);
  }
  return null;
}

// لائیو ویب سائٹ پر میسج سننا
export function onForegroundMessage() {
  return new Promise((resolve) => {
    if (typeof window !== "undefined") {
      const messaging = getMessaging(app);
      onMessage(messaging, (payload) => {
        resolve(payload);
      });
    }
  });
}