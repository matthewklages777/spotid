// Send a push notification to a single Expo push token.
// Uses the free Expo Push API — no account needed.
export async function sendPushNotification(
  expoPushToken: string,
  title: string,
  body: string,
  data?: Record<string, string>
): Promise<void> {
  if (!expoPushToken.startsWith("ExponentPushToken[")) return;

  try {
    await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        to: expoPushToken,
        title,
        body,
        data: data ?? {},
        sound: "default",
        priority: "high",
      }),
    });
  } catch {
    // Push failures are non-critical — log and continue
  }
}
