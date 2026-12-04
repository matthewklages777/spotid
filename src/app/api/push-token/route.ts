import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const userId = (session.user as { id?: string })?.id;
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { token } = await req.json().catch(() => ({}));
  if (!token || typeof token !== "string") {
    return Response.json({ error: "Missing token" }, { status: 400 });
  }

  // Only store valid Expo push tokens
  if (!token.startsWith("ExponentPushToken[")) {
    return Response.json({ error: "Invalid token format" }, { status: 400 });
  }

  await prisma.user.update({
    where: { id: userId },
    data: { expoPushToken: token },
  });

  return Response.json({ ok: true });
}
