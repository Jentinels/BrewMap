import AsyncStorage from "@react-native-async-storage/async-storage";
import offlineCafeData from "./data/offline-cafes.json";
import { inIndang } from "./config";

const STORAGE_KEY = "brewmap.offline-demo.v1";
const DEMO_PASSWORD = "brewmap-demo-1234";
const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const DEMO_USERS = [
  { id: "offline-user", name: "Demo User", email: "user@brewmap.test", role: "user" },
  { id: "offline-owner", name: "Demo Cafe Owner", email: "owner@brewmap.test", role: "owner" },
  { id: "offline-admin", name: "BrewMap Admin", email: "admin@brewmap.test", role: "admin" },
];

let authToken = null;
let storedState = null;
let statePromise = null;
let writes = Promise.resolve();

const clone = (value) => JSON.parse(JSON.stringify(value));
const failure = (message) => new Error(message);
const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const currentUser = () => DEMO_USERS.find((user) => authToken === `offline:${user.id}`) || null;

function everyDay(open = "08:00", close = "21:00") {
  return Object.fromEntries(DAY_KEYS.map((day) => [day, { open, close }]));
}

function initialState() {
  const cafes = offlineCafeData.cafes.map((cafe) => ({
    id: `osm-${cafe.osmId.replace(/[/:]/g, "-")}`,
    osmId: cafe.osmId,
    name: cafe.name,
    address: "Indang, Cavite",
    description: "",
    location: { lat: cafe.lat, lng: cafe.lng },
    openingHours: {},
    priceRange: null,
    amenities: { wifi: null, outlets: null, quietSpace: null },
    attributesSource: "unset",
    menuHighlights: [],
    photos: [],
    ownerId: null,
    status: "approved",
    adminNote: "",
    deliveryLinks: [],
  }));
  const sampleHours = everyDay();
  cafes.push(
    {
      id: "demo-cafe-a",
      osmId: "demo:a",
      name: "Sample Cafe A (demo)",
      address: "Demo address, Indang, Cavite",
      description: "Sample listing for the BrewMap demo. Not a real cafe.",
      location: { lat: 14.1962, lng: 120.8795 },
      openingHours: sampleHours,
      priceRange: "mid",
      amenities: { wifi: true, outlets: true, quietSpace: true },
      attributesSource: "demo",
      menuHighlights: ["Sample latte", "Sample pastry"],
      photos: [],
      ownerId: "offline-owner",
      status: "approved",
      adminNote: "",
      deliveryLinks: [
        { id: "demo-link-a-grab", platform: "grab", url: "https://food.grab.com/ph/en/", verified: true },
        { id: "demo-link-a-foodpanda", platform: "foodpanda", url: "https://www.foodpanda.ph/", verified: false },
      ],
    },
    {
      id: "demo-cafe-b",
      osmId: "demo:b",
      name: "Sample Cafe B (demo)",
      address: "Demo address, Indang, Cavite",
      description: "Sample listing for the BrewMap demo. Not a real cafe.",
      location: { lat: 14.194, lng: 120.8815 },
      openingHours: { ...sampleHours, mon: { open: "14:00", close: "02:00" } },
      priceRange: "low",
      amenities: { wifi: true, outlets: false, quietSpace: false },
      attributesSource: "demo",
      menuHighlights: ["Sample iced coffee"],
      photos: [],
      ownerId: "offline-owner",
      status: "approved",
      adminNote: "",
      deliveryLinks: [
        { id: "demo-link-b-grab", platform: "grab", url: "https://food.grab.com/ph/en/", verified: true },
        { id: "demo-link-b-foodpanda", platform: "foodpanda", url: "https://www.foodpanda.ph/", verified: false },
      ],
    },
    {
      id: "demo-cafe-c",
      osmId: "demo:c",
      name: "Sample Cafe C (demo, waiting for approval)",
      address: "Demo address, Indang, Cavite",
      description: "Sample listing for the BrewMap demo. Not a real cafe.",
      location: { lat: 14.198, lng: 120.877 },
      openingHours: sampleHours,
      priceRange: "high",
      amenities: { wifi: false, outlets: true, quietSpace: true },
      attributesSource: "demo",
      menuHighlights: [],
      photos: [],
      ownerId: "offline-owner",
      status: "pending",
      adminNote: "",
      deliveryLinks: [
        { id: "demo-link-c-grab", platform: "grab", url: "https://food.grab.com/ph/en/", verified: false },
      ],
    },
  );

  const now = new Date().toISOString();
  return {
    version: 1,
    cafes,
    favorites: { "offline-user": ["demo-cafe-a"] },
    reviews: [
      {
        id: "demo-review-a",
        cafeId: "demo-cafe-a",
        userId: "offline-user",
        userName: "Demo User",
        rating: 5,
        comment: "Sample review for the offline demo.",
        status: "approved",
        createdAt: now,
      },
    ],
    announcements: [
      {
        id: "demo-announcement-a",
        cafeId: "demo-cafe-a",
        title: "Demo announcement",
        body: "Sample promo for the demo.",
        createdAt: now,
      },
    ],
    events: [],
  };
}

async function loadState() {
  if (storedState) return storedState;
  if (!statePromise) {
    statePromise = (async () => {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        let parsed;
        try {
          parsed = JSON.parse(saved);
        } catch {
          throw failure("Offline demo data is unreadable. Clear BrewMap's app storage to restore the bundled demo.");
        }
        if (
          parsed?.version !== 1
          || !Array.isArray(parsed.cafes)
          || !Array.isArray(parsed.reviews)
          || !Array.isArray(parsed.announcements)
          || !Array.isArray(parsed.events)
          || !parsed.favorites
          || typeof parsed.favorites !== "object"
        ) {
          throw failure("Offline demo data has an unsupported format. Clear BrewMap's app storage to restore the bundled demo.");
        }
        storedState = parsed;
      } else {
        storedState = initialState();
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(storedState));
      }
      return storedState;
    })();
  }
  try {
    return await statePromise;
  } catch (error) {
    statePromise = null;
    throw error;
  }
}

async function readState() {
  await writes;
  return loadState();
}

function updateState(update) {
  const operation = writes.then(async () => {
    const next = clone(await loadState());
    const result = update(next);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    storedState = next;
    statePromise = Promise.resolve(next);
    return result;
  });
  writes = operation.then(() => undefined, () => undefined);
  return operation;
}

function requireUser(...roles) {
  const user = currentUser();
  if (!user) throw failure("Log in with one of the bundled offline demo accounts.");
  if (roles.length && !roles.includes(user.role)) throw failure("You do not have access to this demo feature.");
  return user;
}

function getCafe(state, id) {
  const cafe = state.cafes.find((item) => item.id === id);
  if (!cafe) throw failure("Cafe not found");
  return cafe;
}

function getDistanceKm(from, to) {
  const radians = (degrees) => degrees * Math.PI / 180;
  const dLat = radians(to.lat - from.lat);
  const dLng = radians(to.lng - from.lng);
  const lat1 = radians(from.lat);
  const lat2 = radians(to.lat);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function isOpenNow(openingHours, date = new Date()) {
  if (!DAY_KEYS.some((day) => openingHours?.[day])) return null;
  const local = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  const dayIndex = (local.getUTCDay() + 6) % 7;
  const minutes = local.getUTCHours() * 60 + local.getUTCMinutes();
  const toMinutes = (time) => {
    const [hours, mins] = time.split(":").map(Number);
    return hours * 60 + mins;
  };
  const today = openingHours[DAY_KEYS[dayIndex]];
  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (open < close && minutes >= open && minutes < close) return true;
    if (open >= close && minutes >= open) return true;
  }
  const yesterday = openingHours[DAY_KEYS[(dayIndex + 6) % 7]];
  if (yesterday) {
    const open = toMinutes(yesterday.open);
    const close = toMinutes(yesterday.close);
    if (open >= close && minutes < close) return true;
  }
  return false;
}

function ratingFor(state, cafeId) {
  const reviews = state.reviews.filter((review) => review.cafeId === cafeId && review.status === "approved");
  return {
    ratingAvg: reviews.length ? Math.round(reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length * 10) / 10 : 0,
    ratingCount: reviews.length,
  };
}

function summary(state, cafe, distanceKm = null) {
  const rating = ratingFor(state, cafe.id);
  return {
    id: cafe.id,
    name: cafe.name,
    address: cafe.address,
    location: cafe.location,
    priceRange: cafe.priceRange,
    amenities: cafe.amenities,
    attributesSource: cafe.attributesSource,
    isOpenNow: isOpenNow(cafe.openingHours),
    ratingAvg: rating.ratingAvg,
    ratingCount: rating.ratingCount,
    deliveryPlatforms: cafe.deliveryLinks.map((link) => link.platform),
    distanceKm: distanceKm == null ? null : Math.round(distanceKm * 100) / 100,
  };
}

function profile(state, cafe, user) {
  const staff = user?.role === "admin" || cafe.ownerId === user?.id;
  const rating = ratingFor(state, cafe.id);
  return {
    ...summary(state, cafe),
    ...rating,
    description: cafe.description,
    openingHours: cafe.openingHours,
    menuHighlights: cafe.menuHighlights,
    photos: cafe.photos,
    status: cafe.status,
    adminNote: staff ? cafe.adminNote : undefined,
    deliveryLinks: cafe.deliveryLinks.map(({ id, platform, url, verified }) => ({ id, platform, url, verified })),
    announcements: state.announcements
      .filter((item) => item.cafeId === cafe.id)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5)
      .map(({ id, title, body, createdAt }) => ({ id, title, body, createdAt })),
    reviews: state.reviews
      .filter((item) => item.cafeId === cafe.id && item.status === "approved")
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 20)
      .map(({ id, rating, comment, userName, createdAt }) => ({ id, rating, comment, userName, createdAt })),
    isFavorite: !!user && (state.favorites[user.id] || []).includes(cafe.id),
  };
}

function refreshRating(state, cafeId) {
  const cafe = getCafe(state, cafeId);
  Object.assign(cafe, ratingFor(state, cafeId));
}

function requireStaffCafe(state, id, user) {
  const cafe = getCafe(state, id);
  if (user.role !== "admin" && cafe.ownerId !== user.id) throw failure("Cafe not found");
  return cafe;
}

function validateLink(url) {
  if (typeof url !== "string" || !/^https?:\/\/\S+$/i.test(url)) throw failure("Enter a valid http or https link.");
}

export function setOfflineToken(value) {
  authToken = value;
}

export const offlineApi = {
  async register() {
    throw failure("Offline demo mode uses the three bundled test accounts; account registration requires a server.");
  },

  async login({ email, password }) {
    const user = DEMO_USERS.find((item) => item.email === String(email).trim().toLowerCase());
    if (!user || password !== DEMO_PASSWORD) throw failure("Wrong email or password");
    return { token: `offline:${user.id}`, user: { ...user, disabled: false } };
  },

  async me() {
    const user = currentUser();
    if (!user) throw failure("Login required");
    return { user: { ...user, disabled: false } };
  },

  async requestPasswordReset() {
    throw failure("Password recovery is not available in offline demo mode.");
  },

  async resetPassword() {
    throw failure("Password recovery is not available in offline demo mode.");
  },

  async registerPushToken() {},
  async unregisterPushToken() {},

  async cafes(params = {}) {
    const state = await readState();
    const hasLocation = Number.isFinite(Number(params.lat)) && Number.isFinite(Number(params.lng));
    const origin = hasLocation ? { lat: Number(params.lat), lng: Number(params.lng) } : null;
    const radiusKm = Number(params.radiusKm) || 10;
    const search = String(params.q || "").trim().toLowerCase();
    const openNowFilter = params.openNow == null ? null : String(params.openNow) === "true";
    const cafes = state.cafes
      .filter((cafe) => cafe.status === "approved")
      .map((cafe) => ({ cafe, distance: origin ? getDistanceKm(origin, cafe.location) : null }))
      .filter(({ cafe, distance }) => {
        if (origin && distance > radiusKm) return false;
        if (search && !`${cafe.name} ${cafe.address}`.toLowerCase().includes(search)) return false;
        if (params.wifi != null && cafe.amenities.wifi !== (String(params.wifi) === "true")) return false;
        if (params.outlets != null && cafe.amenities.outlets !== (String(params.outlets) === "true")) return false;
        if (params.quiet != null && cafe.amenities.quietSpace !== (String(params.quiet) === "true")) return false;
        if (params.price && cafe.priceRange !== params.price) return false;
        if (openNowFilter != null && isOpenNow(cafe.openingHours) !== openNowFilter) return false;
        if (params.delivery && (params.delivery === "any" ? cafe.deliveryLinks.length === 0 : !cafe.deliveryLinks.some((link) => link.platform === params.delivery))) return false;
        return true;
      })
      .sort((a, b) => origin ? a.distance - b.distance : a.cafe.name.localeCompare(b.cafe.name))
      .map(({ cafe, distance }) => summary(state, cafe, distance));
    return { cafes };
  },

  async cafe(id) {
    const user = currentUser();
    const state = await readState();
    const cafe = getCafe(state, id);
    const staff = user?.role === "admin" || cafe.ownerId === user?.id;
    if (cafe.status !== "approved" && !staff) throw failure("Cafe not found");
    if (staff) return profile(state, cafe, user);
    return updateState((next) => {
      const viewedCafe = getCafe(next, id);
      next.events.push({ id: makeId("event"), type: "view", cafeId: id, userId: user?.id || null, createdAt: new Date().toISOString() });
      return profile(next, viewedCafe, user);
    });
  },

  async uploadCafePhoto() {
    throw failure("Cafe photo uploads need internet and are unavailable in offline demo mode.");
  },

  async tapLink(id, platform) {
    const user = currentUser();
    return updateState((state) => {
      const cafe = getCafe(state, id);
      if (cafe.status !== "approved") throw failure("This cafe has no link for that platform");
      const link = cafe.deliveryLinks.find((item) => item.platform === platform);
      if (!link) throw failure("This cafe has no link for that platform");
      state.events.push({ id: makeId("event"), type: "link_click", cafeId: id, platform, userId: user?.id || null, createdAt: new Date().toISOString() });
      return { url: link.url };
    });
  },

  async review(id, body) {
    const user = requireUser();
    return updateState((state) => {
      const cafe = getCafe(state, id);
      if (cafe.status !== "approved") throw failure("Cafe not found");
      if (cafe.ownerId === user.id) throw failure("You cannot review your own cafe");
      if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) throw failure("Choose a rating from 1 to 5 stars.");
      const review = state.reviews.find((item) => item.cafeId === id && item.userId === user.id);
      if (review) {
        Object.assign(review, { rating: body.rating, comment: body.comment || "", status: "pending", createdAt: new Date().toISOString() });
      } else {
        state.reviews.push({
          id: makeId("review"),
          cafeId: id,
          userId: user.id,
          userName: user.name,
          rating: body.rating,
          comment: body.comment || "",
          status: "pending",
          createdAt: new Date().toISOString(),
        });
      }
      refreshRating(state, id);
      return { id: review?.id || state.reviews[state.reviews.length - 1].id, status: "pending", message: "Review saved on this phone in the offline demo." };
    });
  },

  async favorites() {
    const user = requireUser();
    const state = await readState();
    const saved = new Set(state.favorites[user.id] || []);
    return { cafes: state.cafes.filter((cafe) => cafe.status === "approved" && saved.has(cafe.id)).map((cafe) => summary(state, cafe)) };
  },

  async addFavorite(id) {
    const user = requireUser();
    return updateState((state) => {
      getCafe(state, id);
      const favorites = state.favorites[user.id] || [];
      if (!favorites.includes(id)) state.favorites[user.id] = [...favorites, id];
    });
  },

  async removeFavorite(id) {
    const user = requireUser();
    return updateState((state) => {
      state.favorites[user.id] = (state.favorites[user.id] || []).filter((cafeId) => cafeId !== id);
    });
  },

  async ownerCafes() {
    const user = requireUser("owner");
    const state = await readState();
    return {
      cafes: state.cafes.filter((cafe) => cafe.ownerId === user.id).map((cafe) => ({
        id: cafe.id,
        name: cafe.name,
        address: cafe.address,
        status: cafe.status,
        adminNote: cafe.adminNote,
        deliveryLinks: cafe.deliveryLinks.map(({ platform, url, verified }) => ({ platform, url, verified })),
      })),
    };
  },

  async dashboard(id) {
    const user = requireUser("owner");
    const state = await readState();
    const cafe = requireStaffCafe(state, id, user);
    if (cafe.ownerId !== user.id) throw failure("Cafe not found");
    const events = state.events.filter((event) => event.cafeId === id);
    const taps = events.filter((event) => event.type === "link_click");
    const dayKey = (value) => new Date(new Date(value).getTime() + 8 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const today = dayKey(new Date().toISOString());
    const last7Days = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(`${today}T00:00:00.000Z`);
      date.setUTCDate(date.getUTCDate() - (6 - index));
      const day = date.toISOString().slice(0, 10);
      return {
        day,
        grab: taps.filter((event) => event.platform === "grab" && dayKey(event.createdAt) === day).length,
        foodpanda: taps.filter((event) => event.platform === "foodpanda" && dayKey(event.createdAt) === day).length,
      };
    });
    const rating = ratingFor(state, id);
    const grab = taps.filter((event) => event.platform === "grab").length;
    const foodpanda = taps.filter((event) => event.platform === "foodpanda").length;
    return {
      cafe: { id: cafe.id, name: cafe.name, status: cafe.status },
      views: events.filter((event) => event.type === "view").length,
      linkTaps: { grab, foodpanda, total: grab + foodpanda },
      favorites: Object.values(state.favorites).filter((items) => items.includes(id)).length,
      ...rating,
      last7Days,
    };
  },

  async createCafe(body) {
    const user = requireUser("owner");
    if (!inIndang(body.location)) throw failure("BrewMap only lists cafes in Indang, Cavite");
    return updateState((state) => {
      const cafe = {
        id: makeId("offline-cafe"),
        name: body.name,
        address: body.address,
        description: body.description || "",
        location: body.location,
        openingHours: body.openingHours || {},
        priceRange: body.priceRange ?? null,
        amenities: { wifi: null, outlets: null, quietSpace: null, ...(body.amenities || {}) },
        attributesSource: "owner",
        menuHighlights: body.menuHighlights || [],
        photos: [],
        ownerId: user.id,
        status: "pending",
        adminNote: "",
        deliveryLinks: [],
      };
      state.cafes.push(cafe);
      return { id: cafe.id, status: cafe.status };
    });
  },

  async updateCafe(id, body) {
    const user = requireUser();
    return updateState((state) => {
      const cafe = requireStaffCafe(state, id, user);
      if (body.location && !inIndang(body.location)) throw failure("BrewMap only lists cafes in Indang, Cavite");
      for (const key of ["name", "address", "description", "priceRange", "menuHighlights"]) {
        if (body[key] !== undefined) cafe[key] = body[key];
      }
      if (body.location) cafe.location = body.location;
      if (body.openingHours) cafe.openingHours = { ...cafe.openingHours, ...body.openingHours };
      if (body.amenities) cafe.amenities = { ...cafe.amenities, ...body.amenities };
      if (body.priceRange !== undefined || body.openingHours || body.amenities) cafe.attributesSource = "owner";
      if (cafe.status === "changes_requested" && user.role === "owner") {
        cafe.status = "pending";
        cafe.adminNote = "";
      }
      return { id: cafe.id, status: cafe.status };
    });
  },

  async setLinks(id, body) {
    const user = requireUser();
    return updateState((state) => {
      const cafe = requireStaffCafe(state, id, user);
      for (const platform of ["grab", "foodpanda"]) {
        if (!Object.prototype.hasOwnProperty.call(body, platform)) continue;
        const existing = cafe.deliveryLinks.find((link) => link.platform === platform);
        if (body[platform] == null) {
          cafe.deliveryLinks = cafe.deliveryLinks.filter((link) => link.platform !== platform);
        } else {
          validateLink(body[platform]);
          if (existing) Object.assign(existing, { url: body[platform], verified: false });
          else cafe.deliveryLinks.push({ id: makeId("offline-link"), platform, url: body[platform], verified: false });
        }
      }
      return { deliveryLinks: cafe.deliveryLinks };
    });
  },

  async announce(id, body) {
    const user = requireUser();
    const title = String(body.title || "").trim();
    if (title.length < 2 || title.length > 100) throw failure("Announcement titles must be between 2 and 100 characters.");
    return updateState((state) => {
      const cafe = requireStaffCafe(state, id, user);
      const announcement = {
        id: makeId("announcement"),
        cafeId: cafe.id,
        title,
        body: body.body || "",
        createdAt: new Date().toISOString(),
        notificationWarning: "Saved on this phone; no push notifications are sent in offline demo mode.",
      };
      state.announcements.unshift(announcement);
      return announcement;
    });
  },

  async adminOverview() {
    requireUser("admin");
    const state = await readState();
    const counts = (status) => state.cafes.filter((cafe) => cafe.status === status).length;
    const clicks = new Map();
    for (const event of state.events.filter((item) => item.type === "link_click")) {
      const row = clicks.get(event.cafeId) || { cafeId: event.cafeId, grab: 0, foodpanda: 0 };
      row[event.platform] += 1;
      clicks.set(event.cafeId, row);
    }
    return {
      cafes: { approved: counts("approved"), pending: counts("pending"), rejected: counts("rejected"), changesRequested: counts("changes_requested") },
      users: DEMO_USERS.filter((user) => user.role === "user").length,
      owners: DEMO_USERS.filter((user) => user.role === "owner").length,
      pendingReviews: state.reviews.filter((review) => review.status === "pending").length,
      mostClicked: [...clicks.values()]
        .sort((a, b) => b.grab + b.foodpanda - a.grab - a.foodpanda)
        .slice(0, 5)
        .map((row) => ({ ...row, name: state.cafes.find((cafe) => cafe.id === row.cafeId)?.name || "Removed cafe", total: row.grab + row.foodpanda })),
      pendingCafes: state.cafes
        .filter((cafe) => cafe.status === "pending")
        .slice(0, 10)
        .map((cafe) => ({ id: cafe.id, name: cafe.name, address: cafe.address, ownerName: DEMO_USERS.find((user) => user.id === cafe.ownerId)?.name || "", createdAt: cafe.createdAt || "" })),
    };
  },

  async decideCafe(id, body) {
    requireUser("admin");
    return updateState((state) => {
      const cafe = getCafe(state, id);
      cafe.status = { approve: "approved", reject: "rejected", changes: "changes_requested" }[body.decision];
      cafe.adminNote = body.decision === "approve" ? "" : body.note || "";
      return { id: cafe.id, status: cafe.status };
    });
  },

  async verifyLink(id, body) {
    requireUser("admin");
    return updateState((state) => {
      const link = state.cafes.flatMap((cafe) => cafe.deliveryLinks).find((item) => item.id === id);
      if (!link) throw failure("Link not found");
      link.verified = !!body.verified;
      return { id: link.id, verified: link.verified };
    });
  },
};
