import fs from "node:fs";
const P = (file, pairs) => { let s = fs.readFileSync(file, "utf8"); for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(file + " anchor missing: " + a.slice(0, 80)); s = s.replace(a, () => b); } fs.writeFileSync(file, s); };
P("content_ch2.mjs", [
  ["More exposure raised clicks and visit intentions, most for geographically disadvantaged restaurants; richer digital information improved conversion", "More exposure raised clicks and visit intentions, most for geographically disadvantaged restaurants; conversion was stronger with richer digital information"],
  ["Studies a large recommendation platform, not a local cafe directory", "Studies a large platform, not a local cafe directory"],
  ["\"Student users in Malang, Indonesia\"", "\"Students in Malang, Indonesia (target users)\""],
  ["widths: [1250, 1350, 1500, 1356, 1700, 1150], fontSize: 8,", "widths: [1200, 1300, 1450, 1350, 1700, 1306], fontSize: 8,"],
  ["This limitation is significant because customers who already use delivery platforms must otherwise leave the finder and search again, and small cafes that are hard to find and hard to order from lose visibility (Asian Development Bank, 2025; Grab Philippines, 2024; Han et al., 2026).",
   "This limitation is significant because customers who already use delivery platforms must otherwise leave the finder and search again, and small cafes that are hard to find and hard to order from may lose visibility and orders, a concern that is consistent with the role of delivery platforms in discovery (Grab Philippines, 2024) and with the benefit of location-based exposure for geographically disadvantaged restaurants (Han et al., 2026)."],
]);
console.log("Chapter 2 wording and table widths fixed");
