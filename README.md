# BrewMap

A mobile-based cafe discovery and management system for cafes in Indang, Cavite. Users find cafes on a map, filter them by Wi-Fi, power outlets, quiet or study-friendly space, opening hours, price range, and delivery availability, and open a cafe's Grab or foodpanda page with one tap. Cafe owners manage their own listings, and an administrator approves cafes and verifies delivery links. BrewMap does not take orders or payments.

```
server/   Express REST API, MongoDB (Mongoose), JWT login with role-based access
app/      Expo React Native app (React Navigation), 14 screens in three flows
```

## Run it

You need Node.js 22.13 or later, a MongoDB Atlas free cluster, and the Expo Go app on your phone (phone and computer on the same Wi-Fi).

**1. API**

```powershell
cd server
npm install
copy .env.example .env      # then fill in MONGODB_URI and JWT_SECRET
npm run seed:demo           # 10 real Indang cafes from OpenStreetMap, 3 labeled demo cafes, and 3 demo accounts
npm run dev                 # http://localhost:4000
```

No Atlas cluster yet? Run `npm run dev:local` instead of the last two commands. It starts the API with a temporary in-memory database that already holds the demo data; everything is lost when you stop it. The first time Node.js listens, Windows asks to allow it through the firewall: allow it on private networks, or the phone cannot reach the API.

`npm run seed` loads only the real cafes (names and locations from OpenStreetMap) and the accounts. `npm run seed:demo` adds three clearly labeled sample cafes ("Sample Cafe A (demo)") with made-up amenities, hours, and Grab and foodpanda home-page links, so the filters and the handoff can be shown. Running either script again keeps existing data. The demo accounts are `admin@brewmap.test`, `owner@brewmap.test`, and `user@brewmap.test`, with the password in `SEED_PASSWORD` (development only).

**2. App**

```powershell
cd app
npm install
npx expo start --go
```

Scan the QR code with Expo Go for the online development app. It finds the API on the same computer (port 4000). To use another server, set `EXPO_PUBLIC_API_URL` (see `app/.env.example`). If the phone cannot reach the computer, allow Node.js through the Windows firewall for private networks.

The standalone APK's `preview` profile is an offline demo and does not connect to the computer or require internet at runtime. It bundles the 10 existing Indang cafe names and locations plus 3 labeled sample cafes. Demo logins are `user@brewmap.test` (customer), `owner@brewmap.test` (cafe owner), and `admin@brewmap.test` (moderator); all use `brewmap-demo-1234`. Favorites and owner/admin edits are saved only on that phone and do not sync elsewhere. New account registration, password recovery, push notifications, photo uploads, delivery links, and the interactive map require online services and are unavailable in this offline build.

### Public online deployment

The root `render.yaml` defines a Render web service for the Express API. Before deploying it, create a MongoDB Atlas database and set its connection string when Render prompts for `MONGODB_URI`. The Blueprint generates `JWT_SECRET` and a strong `SEED_PASSWORD`, then seeds the real Indang cafes and labeled demo listings on first deploy. Find the generated seed password in Render's environment settings; all three seeded demo accounts use it.

Create a Render Blueprint from the `updated` GitHub branch. Create a MongoDB Atlas database user and configure network access for the API before deploying. After the first successful deploy, verify `https://<your-service>.onrender.com/health` returns `{"ok":true}`. Add `EXPO_PUBLIC_API_URL` to the EAS project's **Preview** environment with that HTTPS URL before building with the `online` profile:

```powershell
cd app
npx eas-cli build --platform android --profile online
```

The `online` profile produces an installable APK and fails the JS bundle if no public API URL is configured. The `preview` profile remains the offline demo. To enable the optional online features, add Cloudinary and SMTP values to the Render service's environment, and add `GOOGLE_MAPS_API_KEY` to the EAS Preview environment before building. Firebase Android config and an FCM V1 service-account key are needed for push notifications (instructions below).

Optional service setup lives in `server/.env.example` (copy it to `server/.env`; never commit real credentials):

- **Cafe photos:** Create a [Cloudinary](https://cloudinary.com/) account. Copy the cloud name, API key, and API secret from Console > Dashboard > Product Environment Credentials.
- **Password recovery:** Use an SMTP email provider such as [Brevo](https://www.brevo.com/). Copy its SMTP host, port, username, and SMTP key/password into `SMTP_*`; verify the sender address used for `SMTP_FROM`.
- **Push notifications:** Create an Android app with package ID `ph.brewmap.app` in [Firebase Console](https://console.firebase.google.com/), download its `google-services.json`, and set `expo.android.googleServicesFile` to that file in `app/app.json`. Then open Firebase Project settings > Service accounts, generate a private key, and upload it in the EAS project's Android credentials as an FCM V1 service account key. Keep the private-key JSON out of source control and `server/.env`. See [Expo's FCM V1 setup guide](https://docs.expo.dev/push-notifications/fcm-credentials/). Signed-in cafe-goers can opt in from Account, and only receive announcements from cafes they favorited.

To build the offline demo APK with EAS, run `npx eas-cli build --platform android --profile preview` from `app/`. For a hosted app, use the `online` profile after configuring `EXPO_PUBLIC_API_URL`. Download the `.apk` produced by the selected profile; an `.aab` is not an APK and cannot be installed directly.

The map works in Expo Go without additional setup. A standalone Android build needs a Google Maps API key: set `GOOGLE_MAPS_API_KEY` in the build environment before building; the app config injects it into Android. Restrict the key in Google Cloud to the Android package `ph.brewmap.app` and the build's signing certificate. Without a key, a standalone Android build keeps cafe search and the list available instead of showing the map.

Remote cafe-announcement push notifications are not supported by Expo Go on Android. They require an Android development or release build; announcements themselves remain visible on cafe profiles in Expo Go. Photo uploads and password recovery also need the server-side Cloudinary and SMTP settings described above.

Android release minification is disabled because SDK 58's R8 optimization strips WorkManager's database implementation, causing the app to crash on launch.

## Test

```powershell
cd server
npm test        # API and feature tests
```

The tests start an in-memory MongoDB, so they need no Atlas connection (the first run downloads a MongoDB binary of about 100 MB).

## What works

| Screen | |
|---|---|
| 01 Welcome / Log in | log in, create account, recover a password, continue as guest |
| 02 Explore | OpenStreetMap map, nearby cafe cards, search, distance, open now |
| 03 Filters | Wi-Fi, power outlets, quiet or study-friendly, open now, price range, delivery |
| 04 Cafe profile | details, cafe photos, hours, reviews, announcements, favorite |
| 05 and 06 Grab and foodpanda handoff | records the tap, then opens the cafe's page (app if installed, browser if not) |
| 07 Write review | saved as pending until the administrator approves it |
| 08 Favorites | saved cafes |
| 09 Dashboard | profile views, link taps, favorites, rating, 7-day taps |
| 10 Edit cafe info | register or edit the cafe, upload up to 8 photos; a new cafe waits for approval |
| 11 Delivery links | add, test, and update the Grab and foodpanda links |
| 12 New announcement | publish an announcement or promo and notify opted-in users who favorited the cafe |
| 13 Admin overview | counts, pending approvals, most-clicked links |
| 14 Review cafe | checklist, link check and verification, approve, request changes, reject |

Rules the API enforces: only cafes inside the Indang boundary can be registered, a cafe is public only after approval, a delivery link must be an https link on grab.com or foodpanda.ph/.com and must be verified again after a change, a disabled account stops working at once, and an administrator cannot be created through registration.

## Not built yet

These are the planned later features, and some pieces of the Chapter 1 requirements that are not in this first version:

- an administrator screen for review moderation and for managing users (the API for both already exists);
- deployment of the API to Render.

## Notes

- The cafe listings from OpenStreetMap have a name and a location only. Their amenities, hours, and prices are not invented; they stay "not declared" until an owner declares them.
- The map uses CARTO's Voyager tiles, which are drawn from OpenStreetMap data. The public OpenStreetMap tile server (`tile.openstreetmap.org`) refused the app's requests (a 403 "not following the tile usage policy" tile). CARTO's tiles are free for light use with attribution; for heavy or commercial use, get a tile provider key.
- The brand colors in `app/src/theme.js` are close matches to the Figma prototype; change them there if the Figma variables differ.
- This folder is inside OneDrive. `node_modules` has thousands of files, so consider moving the project outside OneDrive or pausing sync while you run `npm install`.
