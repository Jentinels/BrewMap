# BrewMap Figma prototype: status and click map

File: https://www.figma.com/design/wuYtMJTiKNPrkK1bNUNrdh

Play it (start on 01 Welcome): https://www.figma.com/proto/wuYtMJTiKNPrkK1bNUNrdh/BrewMap-%E2%80%93-Mobile-App-Prototype?node-id=5-4&starting-point-node-id=5-4

Play the admin flow directly: https://www.figma.com/proto/wuYtMJTiKNPrkK1bNUNrdh/BrewMap-%E2%80%93-Mobile-App-Prototype?node-id=27-611&starting-point-node-id=27-611

All 14 screens are built and every link below is wired. There are three flow starting points: **User flow** (01 Welcome), **Cafe owner flow** (09 Owner dashboard) and **Admin flow** (13 Admin overview).

## User flow

| From | Tap | Goes to |
|---|---|---|
| 01 Welcome | Log in, Continue as guest | 02 Explore (map) |
| 02 Explore | filter button | 03 Filters (sheet) |
| 02 Explore | cafe card | 04 Cafe profile |
| 03 Filters | close, Apply | 02 Explore |
| 04 Cafe profile | back | 02 Explore |
| 04 Cafe profile | Order via Grab / foodpanda | 05 Order handoff sheet |
| 04 Cafe profile | Write a review | 06 Write review |
| 05 Order handoff | Continue, Cancel | 04 Cafe profile |
| 06 Write review | back, Submit review | 04 Cafe profile |
| 07 Favorites | any cafe card | 04 Cafe profile |
| 08 Account | Cafe owner dashboard | 09 Owner dashboard |
| 08 Account | Admin console | 13 Admin overview |
| 08 Account | Log out | 01 Welcome |
| Bottom nav (user) | Explore, Favorites, Account | 02, 07, 08 |

## Cafe owner flow

| From | Tap | Goes to |
|---|---|---|
| 09 Owner dashboard | Exit | 08 Account |
| 09 Owner dashboard | Edit cafe info, Manage delivery links, New announcement | 10, 11, 12 |
| 10, 11, 12 | back, Save / Publish | 09 Owner dashboard |
| Bottom nav (owner) | Dashboard, My cafe, Promos | 09, 10, 12 |

## Admin flow

| From | Tap | Goes to |
|---|---|---|
| 13 Admin overview | Review (either pending cafe) | 14 Review cafe |
| 13 Admin overview | Exit | 08 Account |
| 14 Review cafe | back, Approve cafe, Request changes, Reject submission | 13 Admin overview |
| Bottom nav (admin) | Cafes (from Overview) / Overview (from Cafes) | 14 / 13 |

## Known limits (prototype only)

- All four Favorites cards, and every cafe card on Explore, open the same cafe profile (Tambayan Coffee Co.). There is one profile screen.
- Admin bottom nav: the Users tab has no screen. Approve, Request changes and Reject all return to the overview without changing the list.
- The foodpanda and Grab "Continue" buttons return to the cafe profile. They do not open the real apps.
- Welcome has no sign-up or forgot-password screen.
