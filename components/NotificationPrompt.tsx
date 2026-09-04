"use client";

import React, { useState, useEffect } from "react";
import { Bell, CheckCircle2, X } from "lucide-react";
import { requestNotificationPermission } from "@/lib/firebase";

export default function NotificationPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

useEffect(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "default") {
        const timer = setTimeout(() => setShowPrompt(true), 3000);
        return () => clearTimeout(timer);
      } else if (Notification.permission === "granted") {
        setSubscribed(true);
        // اگر پہلے سے الاؤ ہے تو ٹوکن ڈیٹا بیس میں سیو کریں
        requestNotificationPermission().then((token) => {
          if (token) {
            fetch("/api/notifications/subscribe", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ token }),
            });
          }
        });
      }
    }
  }, []);

  const handleSubscribe = async () => {
    setLoading(true);
    const token = await requestNotificationPermission();
    if (token) {
      setSubscribed(true);
      setShowPrompt(false);

      // MongoDB میں ٹوکن سیو کروائیں
      await fetch("/api/notifications/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
    }
    setLoading(false);
  };

  if (!showPrompt && !subscribed) return null;

  return (
    <div className="notification-id fixed top-5 right-5 z-50 max-w-sm">
      {showPrompt && (
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-4 shadow-2xl text-white flex items-start gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
            <Bell className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-neutral-100">Get Instant Updates</h4>
            <p className="text-xs text-neutral-400 mt-1">
              Enable notifications to receive the latest news, feature updates, and official announcements from Nexora Voice.
            </p>
            <div className="flex items-center gap-2 mt-3">
              <button
                onClick={handleSubscribe}
                disabled={loading}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium px-3.5 py-1.5 rounded-lg transition disabled:opacity-50"
              >
                {loading ? "Enabling..." : "Allow"}
              </button>
              <button
                onClick={() => setShowPrompt(false)}
                className="text-neutral-400 hover:text-white text-xs px-3 py-1.5 rounded-lg hover:bg-neutral-800 transition"
              >
                Later
              </button>
            </div>
          </div>
          <button
            onClick={() => setShowPrompt(false)}
            className="text-neutral-500 hover:text-neutral-300 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
