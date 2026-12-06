// Updates the BrewMap rationale (content.mjs) from "Cavite" to "in and around Indang" and fixes the errors found in the double-check.
import fs from "node:fs";

const ch1 = await import("file:///C:/bmw/content_ch1.mjs");
const sec = (h) => ch1.sections.find((s) => s.heading === h);
const problems = sec("Statement of the Problem").blocks.find((b) => b.t === "ol" && b.ref === "problems").items;
const objectives = sec("Objectives of the Study").blocks.find((b) => b.t === "ol" && b.ref === "objectives").items;
const generalObjective = sec("Objectives of the Study").blocks.find((b) => b.t === "p").x;

let s = fs.readFileSync("C:/bmw/content.mjs", "utf8");
const rep = (a, b, label) => {
  if (!s.includes(a)) throw new Error("anchor missing [" + label + "]: " + a.slice(0, 90));
  if (s.split(a).length > 2) throw new Error("anchor not unique [" + label + "]: " + a.slice(0, 90));
  s = s.replace(a, () => b);
};

// ---------------------------------------------------------------- Rationale
{
  const start = s.indexOf("      { t: \"p\", x: `Cavite is a fitting setting");
  if (start < 0) throw new Error("setting paragraph missing");
  const end = s.indexOf("\n", start) + 1;
  const para = "Indang, Cavite is a fitting setting for a tool that helps people find such places. The municipality has 36 barangays and a 2020 census population of 68,699 (PhilAtlas, n.d.), and it is the site of the main campus of Cavite State University (Cavite State University, n.d.-a), so students are part of the local community. Indang also borders Amadeo (PhilAtlas, n.d.), a town with 4,790 hectares planted to coffee that has worked to restore its reputation as the country’s coffee capital (Bolido, 2019), and coffee is grown in Indang itself. Paller (2016) compared 30 randomly selected coffee farmers in each of the two municipalities and reported that the farmers in Indang used fewer inputs but were more economically efficient in producing dried coffee beans.";
  s = s.slice(0, start) + "      { t: \"p\", x: `" + para + "` },\n" + s.slice(end);
}
rep("people in Cavite usually find cafes through general map applications", "people in and around Indang usually find cafes through general map applications", "p4 area");
rep("employed about 66.6% of the national workforce at the end of 2024 (Asian Development Bank [ADB], 2025)", "employed about 66.6% of the national workforce (Asian Development Bank [ADB], 2025)", "ADB year");
rep("In their publicly available descriptions, however, neither links a cafe’s profile to its Grab or foodpanda page or explains how listings are verified.", "In their publicly available descriptions, however, neither mentions a link from a cafe’s profile to its Grab or foodpanda page or administrator verification of owner-registered listings.", "HanapKape claim");
rep("did not include one focused on Cavite.", "did not include a cafe finder focused on Indang.", "p5 gap");
rep("shows registered Cavite cafes on an interactive map", "shows registered cafes in and around Indang on an interactive map", "p6 area");
rep("Industrial Competitiveness of Cavite State University (Cavite State University, n.d.).", "Industrial Competitiveness of Cavite State University (Cavite State University, n.d.-b).", "research center cite");

// ----------------------------------------------------------- Research Problem
rep("Discovering a cafe in Cavite and reaching", "Discovering a cafe in and around Indang and reaching", "problem intro");
rep("general map applications do not let users filter cafes by what matters to students and remote workers;", "general map applications offer few filters for study-related attributes such as Wi-Fi, power outlets, and quiet space;", "map filter claim");
rep("and coffee lovers in Cavite can discover local cafes", "and coffee lovers in and around Indang can discover local cafes", "general problem");
{
  const a = s.indexOf("      { t: \"ol\", ref: \"problems\", items: [");
  const b = s.indexOf("\n      ] },\n", a);
  if (a < 0 || b < 0) throw new Error("problems block missing");
  s = s.slice(0, a) + "      { t: \"ol\", ref: \"problems\", items: " + JSON.stringify(problems, null, 2) + " },\n" + s.slice(b + "\n      ] },\n".length);
}

// ------------------------------------------------------------------- Purpose
rep("information about local cafes in Cavite", "information about local cafes in and around Indang", "purpose");

// ---------------------------------------------------------------- Objectives
rep("To design, develop, and evaluate BrewMap, a mobile cafe discovery application for Cavite with one-tap links to Grab and foodpanda ordering pages.", generalObjective, "general objective");
{
  const a = s.indexOf("      { t: \"ol\", ref: \"objectives\", items: [");
  const b = s.indexOf("\n      ] },\n", a);
  if (a < 0 || b < 0) throw new Error("objectives block missing");
  s = s.slice(0, a) + "      { t: \"ol\", ref: \"objectives\", items: " + JSON.stringify(objectives, null, 2) + " },\n      { t: \"p0\", x: `Each specific objective answers the specific problem that has the same number under Research Problem.` },\n" + s.slice(b + "\n      ] },\n".length);
}

// --------------------------------------------------------------- Significance
rep("**The local community.** The study encourages local cafes and coffee culture and supports the participation of small enterprises in Cavite in the digital economy (SDG 8 and SDG 9).", "**The local community of Indang.** The study encourages local cafes and coffee culture and supports the participation of small enterprises in Indang in the digital economy (SDG 8 and SDG 9).", "significance community");

// ----------------------------------------------------------------- Scope/Limits
rep("mobile application for discovering cafes in the province of Cavite. It serves three roles:", "mobile application for discovering cafes in and around Indang, Cavite. Only cafes located in this area are registered and shown in the application. It serves three roles:", "scope intro");
rep("and on the cafe being listed there. If these change", "and on the cafe being listed there. Not every cafe in and around Indang may be listed on these platforms, and their service coverage of the area is outside the proponents’ control. If these change", "limitation links");
rep("Only registered and administrator-approved cafes in Cavite appear in the app", "Only registered and administrator-approved cafes in and around Indang appear in the app", "limitation listings");

// --------------------------------------------------------------- Methodology
rep("and coffee lovers in Cavite;", "and coffee lovers in and around Indang;", "respondents");
rep("(Likert, 1932), covering functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, and portability;", "(Likert, 1932), covering functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, and portability, together with a short set of statements on perceived usefulness for finding cafes, reaching ordering pages, and making local cafes more visible, rated on the same scale;", "usefulness instrument");
rep("for each ISO/IEC 25010 characteristic and for the overall rating", "for each ISO/IEC 25010 characteristic, for the overall rating, and for the perceived usefulness statements", "usefulness analysis");

// ------------------------------------------------------------------ RRL / gap
rep("and about 1.2 million MSMEs at the end of 2024, representing", "and about 1.2 million MSMEs, representing", "RRL ADB year");
rep("Neither description mentions links to Grab or foodpanda or explains how listings are verified.", "Neither description mentions links to Grab or foodpanda or administrator verification of owner-registered listings.", "RRL HanapKape");
rep("\"Philippines\", \"Philippines\", \"Cavite, Philippines\"]", "\"Philippines\", \"Philippines\", \"Indang, Cavite, Philippines\"]", "table 2 area");
rep("no reviewed system combines these elements for Cavite and evaluates them formally.", "no reviewed system combines these elements for Indang and evaluates them formally.", "gap intro");
{
  const a = s.indexOf("        `**No Cavite-focused cafe directory was found.**");
  if (a < 0) throw new Error("gap 3 missing");
  const b = s.indexOf("\n", a) + 1;
  const item = "        `**No Indang-focused cafe finder was found.** The foreign systems serve single localities (Malang and Machang), and the Philippine tools are national in scope, although Indang is the site of the main campus of Cavite State University (Cavite State University, n.d.-a) and borders Amadeo, a recognized coffee-producing town (Bolido, 2019; PhilAtlas, n.d.). BrewMap focuses on cafes in and around Indang.`,\n";
  s = s.slice(0, a) + item + s.slice(b);
}

// ----------------------------------------------------------------- References
rep("  `Aquino, J. (2021, July 8). Cavite population hits 4.3 million in 2020. *The Cavite Rising*. https://thecaviterising.com/cavite-population-hits-4-3-million-in-2020/`,\n", "", "remove Aquino");
rep("  `Cavite State University. (n.d.). *Research center*. Retrieved November 4, 2026, from https://cvsu.edu.ph/research-center/`,\n",
    "  `Cavite State University. (n.d.-a). *History*. Retrieved November 18, 2026, from https://cvsu.edu.ph/history/`,\n  `Cavite State University. (n.d.-b). *Research center*. Retrieved November 4, 2026, from https://cvsu.edu.ph/research-center/`,\n", "CvSU refs");
rep("  `Pandey, S., Chawla, D., & Puri, S. (2022).",
    "  `Paller, J. A. (2016). *Comparative economic analysis of coffee production in Amadeo and Indang, Cavite, 2016* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/5539`,\n  `Pandey, S., Chawla, D., & Puri, S. (2022).", "Paller ref");
rep("  `Quiambao, J. (2025, October 12).",
    "  `PhilAtlas. (n.d.). *Indang, Province of Cavite*. Retrieved November 18, 2026, from https://www.philatlas.com/luzon/r04a/cavite/indang.html`,\n  `Quiambao, J. (2025, October 12).", "PhilAtlas ref");

fs.writeFileSync("C:/bmw/content.mjs", s);
console.log("rationale content updated");
