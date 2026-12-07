import { Favorite, User } from "./models.js";

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";
const CHUNK_SIZE = 100;

export async function sendAnnouncementNotifications({ cafeId, cafeName, announcement }) {
  const favoriteUsers = await Favorite.distinct("user", { cafe: cafeId });
  const users = await User.find({
    _id: { $in: favoriteUsers },
    disabled: false,
    "pushTokens.0": { $exists: true },
  }).select("_id pushTokens").lean();
  const tokens = [...new Set(users.flatMap((user) => user.pushTokens || []))];
  if (!tokens.length) return { sent: 0 };

  const messages = tokens.map((to) => ({
    to,
    sound: "default",
    title: cafeName,
    body: announcement.title,
    channelId: "announcements",
    data: { url: `brewmap://cafe/${cafeId}` },
  }));
  const invalidTokens = [];
  let sent = 0;
  let failed = 0;

  for (let i = 0; i < messages.length; i += CHUNK_SIZE) {
    const chunk = messages.slice(i, i + CHUNK_SIZE);
    const response = await fetch(EXPO_PUSH_URL, {
      method: "POST",
      headers: { Accept: "application/json", "Accept-encoding": "gzip, deflate", "Content-Type": "application/json" },
      body: JSON.stringify(chunk),
    });
    if (!response.ok) throw new Error(`Expo Push Service returned HTTP ${response.status}`);
    const result = await response.json();
    if (!Array.isArray(result.data) || result.data.length !== chunk.length) {
      throw new Error("Expo Push Service returned an unexpected response");
    }

    result.data.forEach((ticket, index) => {
      if (ticket.status === "ok") sent += 1;
      else if (ticket.details?.error === "DeviceNotRegistered") invalidTokens.push(chunk[index].to);
      else {
        failed += 1;
        console.error("Expo push notification was rejected", ticket.message || ticket.details?.error || "Unknown error");
      }
    });
  }

  if (invalidTokens.length) {
    await User.updateMany({ pushTokens: { $in: invalidTokens } }, { $pull: { pushTokens: { $in: invalidTokens } } });
  }
  return { sent, failed: failed + invalidTokens.length };
}
