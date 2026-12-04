"use client";

import { useEffect } from "react";

// Listens for the Expo push token injected by the iOS WebView wrapper.
// The native app dispatches a CustomEvent('spotid-push-token', { detail: token })
// via injectJavaScript. We POST it to /api/push-token so the server can store it.
export default function PushTokenListener() {
  useEffect(() => {
    function handlePushToken(e: Event) {
      const token = (e as CustomEvent<string>).detail;
      if (!token || typeof token !== "string") return;
      fetch("/api/push-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      }).catch(() => {});
    }

    window.addEventListener("spotid-push-token", handlePushToken);
    return () => window.removeEventListener("spotid-push-token", handlePushToken);
  }, []);

  return null;
}
