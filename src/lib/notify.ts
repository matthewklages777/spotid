import { prisma } from "./prisma";
import { sendPushNotification } from "./push";

interface NotifyInput {
  userId: string;
  type: string;
  title: string;
  body: string;
  linkUrl?: string;
}

// Creates a DB notification and fires a push notification if the user
// has an Expo push token registered from the iOS app.
export async function createNotification(data: NotifyInput) {
  const [notification, user] = await Promise.all([
    prisma.notification.create({ data }),
    prisma.user.findUnique({
      where: { id: data.userId },
      select: { expoPushToken: true },
    }),
  ]);

  if (user?.expoPushToken) {
    sendPushNotification(user.expoPushToken, data.title, data.body, {
      linkUrl: data.linkUrl ?? "",
    }).catch(() => {});
  }

  return notification;
}
