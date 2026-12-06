// Single source of truth for BrewMap Chapter 1 (feeds the DOCX and the PDF builds).
// Inline markup: **bold**, *italic*. Plain https:// URLs become hyperlinks.
// Scope: cafes in and around Indang, Cavite (narrowed from the whole province on 2026-11-18).

export const cover = {
  students: [
    "Baluyot, John Jerard B.",
    "Casama, Charlize Lheyn P.",
    "Watanabe, Rey Yuki B.",
  ],
  title: [
    "BrewMap: A Local Cafe Discovery App with Grab",
    "and Foodpanda Ordering Links",
  ],
  course: "Application Development and Emerging Technologies",
  chapter: "CHAPTER 1: INTRODUCTION",
  date: "November 2026",
};

export const sections = [
  // ------------------------------------------------------------ BACKGROUND
  {
    heading: "Background of the Study",
    blocks: [
      { t: "p", x: `Cafes have become more than places to buy coffee. Oldenburg (1999) describes cafes and similar venues as “third places,” informal gathering spots outside the home and the workplace, and Waxman (2006) identified physical and social characteristics of coffee shops that contribute to patrons’ place attachment. As work and study become more flexible, libraries and coffee shops are increasingly used as temporary workplaces (Di Marino & Lapintie, 2017), and wireless Internet access has changed how people use cafes as semi-public spaces (Hampton & Gupta, 2008). The same pattern appears among Filipino students. Ocampo (2024) reported that product quality, service quality, price, operating hours, and amenities significantly affected how satisfied University of the Philippines Los Baños students were with off-campus coffee shops, and noted that unreliable Wi-Fi and uncomfortable study conditions in dormitories motivated students to choose these venues. For students and remote workers, then, the amenities and opening hours of a cafe are practical information that they need before deciding where to go.` },
      { t: "p", x: `The digital conditions for finding and ordering from cafes are also in place. By October 2025, the Philippines had about 98.0 million Internet users (83.8% of the population) and 137 million cellular mobile connections (Kemp, 2025). Food delivery platforms have become part of everyday consumer behavior. Grab Philippines (2024) reported that 89% of Filipino Grab users use the app to find restaurants and stores they have not tried, and that food delivery apps rank second among the ways Filipinos discover new food and beverage outlets. A survey of Metro Manila residents likewise found that GrabFood and foodpanda led in awareness and usage, and that convenience was the main reason for using online food delivery (Ardieta, 2023). These platforms are therefore both ordering channels and discovery channels for cafes.` },
      { t: "p", x: `This study focuses on Indang, a municipality in Cavite with 36 barangays and a 2020 census population of 68,699 (PhilAtlas, n.d.). Indang is the site of the main campus of Cavite State University (Cavite State University, n.d.), so students form part of the local community that may look for places to study, work, and meet. Indang also borders Amadeo (PhilAtlas, n.d.), a town with 4,790 hectares planted to coffee that has worked to restore its reputation as the country’s coffee capital (Bolido, 2019), and coffee is grown in Indang itself. Paller (2016) compared 30 randomly selected coffee farmers in each of the two municipalities and reported that the farmers in Indang used fewer inputs but were more economically efficient in producing dried coffee beans.` },
      { t: "p", x: `Despite these conditions, finding a cafe and ordering from it remain separate tasks. Based on the proponents’ observation, people in and around Indang usually find cafes through general map applications, social media posts, or word of mouth; details such as location, opening hours, price range, and amenities are scattered and often outdated; and customers who want to order must leave their map or social media page, open Grab or foodpanda, and search again for the same shop by name. This matters for small local cafes, which are micro, small, or medium enterprises (MSMEs). MSMEs made up 99.6% of registered establishments in the Philippines and employed about 66.6% of the national workforce (Asian Development Bank [ADB], 2025). For these businesses, being hard to find and hard to order from limits their visibility and potential orders.` },
      { t: "p", x: `Cafe-finding tools do exist. HanapKape (Quito, 2026) uses GPS to show nearby cafes, and Kapean.ph (2026) lists more than 18,600 Philippine cafes with a focus on work-friendly spaces, Wi-Fi, and outlets. In their publicly available descriptions, however, neither mentions a link from a cafe’s profile to its Grab or foodpanda page or administrator verification of owner-registered listings. GPS-based cafe finders have also been built abroad. Ramadhan et al. (2020) developed an Android cafe recommendation app for Malang, Indonesia, and Abdul Mutalib (2025) built Aroma Atlas, an Android app for the Machang, Kelantan area in Malaysia. Both were reported as usable, but each serves a single locality, and the literature reviewed by the proponents did not include a cafe finder focused on Indang.` },
      { t: "p", x: `Taken together, the reviewed works show that cafes matter as places to study and work (Di Marino & Lapintie, 2017; Ocampo, 2024), that delivery platforms are major discovery channels (Grab Philippines, 2024), and that GPS-based cafe finders are technically feasible and have been rated usable (Abdul Mutalib, 2025; Ramadhan et al., 2020). However, none of the sources reviewed describes a cafe finder that combines cafe-specific filters, listings that owners manage and an administrator verifies, and one-tap links to a cafe’s Grab or foodpanda page, and none focuses on Indang. This gap is significant because being found and reached by customers who already use these platforms affects the visibility of small local cafes (ADB, 2025; Grab Philippines, 2024).` },
      { t: "p", x: `This study therefore proposes BrewMap, a mobile application that shows registered cafes in and around Indang on an interactive map with cafe-specific filters such as Wi-Fi, power outlets, opening hours, and price range, and that adds one-tap buttons from each cafe profile to the cafe’s Grab or foodpanda page. Cafe owners register and manage their own listings and delivery links, and an administrator verifies new cafes and monitors the platform. BrewMap does not process orders or payments; these are completed on Grab or foodpanda. A mobile application suits this purpose because it can use the phone’s GPS to show nearby cafes and distances, open a cafe’s Grab or foodpanda page through links, send push notifications about new cafes and promos, and let cafe owners take and upload photos with the phone camera. The study falls under Mobile Computing Systems, one of the suggested capstone areas for Information Technology in CHED Memorandum Order No. 25, series of 2015 (Commission on Higher Education [CHED], 2015).` },
    ],
  },

  // ------------------------------------------------------ STATEMENT OF THE PROBLEM
  {
    heading: "Statement of the Problem",
    blocks: [
      { t: "p", x: `Finding a cafe in and around Indang and reaching its online ordering channel are currently fragmented tasks. Based on the proponents’ observation, cafe information is scattered across social media pages, map listings, and word of mouth; general map applications offer few filters for study-related attributes such as Wi-Fi, power outlets, and quiet space, even though amenities and operating hours significantly affect how satisfied students are with coffee shops (Ocampo, 2024); and customers must leave their map or social media page and search again on Grab or foodpanda to order, even though these platforms are where many Filipinos discover and order from food and beverage outlets (Ardieta, 2023; Grab Philippines, 2024). Small cafes, in turn, have no simple way to direct customers from where they are found to where they can order. The proponents will validate these problems through the requirements survey and interviews described in the methodology.` },
      { t: "h2", x: "General Problem" },
      { t: "p", x: `How can a mobile application be designed, developed, and evaluated so that students, young professionals, remote workers, and coffee lovers in and around Indang can discover local cafes through a map and cafe-specific filters and reach each cafe’s Grab or foodpanda page in one tap, while local cafe owners gain better visibility?` },
      { t: "h2", x: "Specific Problems" },
      { t: "p0", x: `This study seeks to answer the following questions:` },
      { t: "ol", ref: "problems", items: [
        { x: `What difficulties do users and cafe owners in and around Indang currently experience in finding cafes and reaching their online ordering channels, specifically in terms of`, sub: [
          `scattered and incomplete cafe information,`,
          `lack of cafe-specific search filters, and`,
          `disconnected online ordering?`,
        ] },
        `What features should BrewMap provide for users, cafe owners, and the administrator to address these difficulties?`,
        `How can BrewMap be designed and developed in terms of system architecture, database, user interface, and functionality?`,
        `How can BrewMap be tested for functionality and correctness?`,
        `What is the level of acceptability of BrewMap in terms of the ISO/IEC 25010 product quality characteristics (International Organization for Standardization & International Electrotechnical Commission [ISO/IEC], 2011), as assessed by IT experts and end users?`,
        `What is the usability score of BrewMap as measured by the System Usability Scale (SUS; Brooke, 1996)?`,
        `How do users and cafe owners perceive the usefulness of BrewMap for finding cafes, reaching their ordering pages, and making local cafes more visible?`,
        `What improvements do the respondents recommend for BrewMap?`,
      ] },
    ],
  },

  // ------------------------------------------------------------- OBJECTIVES
  {
    heading: "Objectives of the Study",
    blocks: [
      { t: "h2", x: "General Objective" },
      { t: "p", x: `To design, develop, and evaluate BrewMap, a mobile cafe discovery application for cafes in and around Indang, Cavite with one-tap links to Grab and foodpanda ordering pages, so that local cafes can be found and reached by customers online, in support of SDG 8 (Target 8.3) and SDG 9 (Target 9.3).` },
      { t: "h2", x: "Specific Objectives" },
      { t: "p0", x: `Specifically, the study aims to:` },
      { t: "ol", ref: "objectives", items: [
        `identify the information needs, search practices, and ordering difficulties of students, young professionals, remote workers, coffee lovers, and cafe owners in and around Indang;`,
        `determine the features that BrewMap should provide for its three roles: users, cafe owners, and the administrator;`,
        `design and develop BrewMap using React Native, a Node.js and Express REST API, MongoDB Atlas with GeoJSON locations, Cloudinary image storage, OpenStreetMap-based maps, deep linking, and push notifications;`,
        `test the application for functionality and correctness through unit, API, and black-box testing, and fix the defects found;`,
        `evaluate the quality of BrewMap using the ISO/IEC 25010 product quality characteristics as rated by IT experts and end users;`,
        `measure the usability of BrewMap using the System Usability Scale (SUS);`,
        `determine how users and cafe owners perceive the usefulness of BrewMap in helping people find cafes and reach their ordering pages and in making local cafes more visible, as an indication of its contribution to SDG 8 and SDG 9; and`,
        `gather the respondents’ recommendations for improving the application.`,
      ] },
      { t: "p0", x: `Each specific objective answers the specific problem that has the same number in the Statement of the Problem.` },
    ],
  },

  // ----------------------------------------------------------- SIGNIFICANCE
  {
    heading: "Significance of the Study",
    blocks: [
      { t: "p0", x: `The results of this study will be beneficial to the following:` },
      { t: "ul", items: [
        `**Students, young professionals, remote workers, and coffee lovers.** They can find cafes in and around Indang that fit their needs by filtering for Wi-Fi, power outlets, quiet or study-friendly space, late hours, and price range, see which cafes are nearby, and move to ordering without searching again, saving time and avoiding trips to unsuitable places. They can also save favorites, read and leave reviews, and receive alerts about new cafes and promos.`,
        `**Local cafe owners.** As MSMEs, they gain a visible profile on a map, control over their own information, photos, and delivery links, and a channel for announcements and promos, which supports their growth in line with SDG 8 (Target 8.3).`,
        `**The system administrator.** Verification and moderation tools and analytics on registered cafes, active users, most-viewed cafes, and most-clicked order links help keep the data reliable and show how the platform is used.`,
        `**The local community of Indang.** The study encourages local cafes and coffee culture and supports the participation of small enterprises in Indang in the digital economy (SDG 8 and SDG 9).`,
        `**Cavite State University and the Department of Information Technology.** A completed and evaluated mobile application developed for the community around the university may serve as a reference for future capstone and research projects.`,
        `**Future researchers and developers.** The documented design, technology stack, and evaluation results can serve as a basis for extending the system to other localities, adding features, or studying cafe-related applications.`,
        `**The proponents.** The study gives them practice in requirements management, interface design, usability, testing, and deployment in building a complete mobile application (CHED, 2015).`,
      ] },
      { t: "p", x: `The study also supports the United Nations Sustainable Development Goals (United Nations, 2015). It contributes to **SDG 8 (Decent Work and Economic Growth)**, particularly Target 8.3, which calls for supporting entrepreneurship, creativity, and innovation and encouraging the growth of micro-, small-, and medium-sized enterprises, by giving local cafes in and around Indang a simple way to be discovered and reached by online customers. It also supports **SDG 9 (Industry, Innovation and Infrastructure)**, particularly Target 9.3, which calls for greater integration of small enterprises into value chains and markets, by connecting small cafes to existing online ordering channels without requiring them to build an ordering system of their own.` },
    ],
  },

  // ------------------------------------------------------ SCOPE AND LIMITATIONS
  {
    heading: "Scope and Limitations of the Study",
    blocks: [
      { t: "h2", x: "Scope" },
      { t: "p", x: `This study covers the design, development, and evaluation of BrewMap, a cross-platform (Android and iOS) mobile application for discovering cafes in and around Indang, Cavite. Only cafes located in this area are registered and shown in the application. BrewMap serves three roles:` },
      { t: "ul", items: [
        `**Users:** registration, login, profile management, and password recovery; a map of registered cafes with distance from the device’s GPS position and an “open now” indicator; search by cafe name or area with filters for Wi-Fi, outlets, quiet or study-friendly space, late hours, price range, and delivery availability; cafe profiles (photos, hours, address, price range, menu highlights, and delivery platforms); one-tap buttons to a cafe’s Grab or foodpanda page; and favorites, ratings, and short reviews.`,
        `**Cafe owners:** cafe registration and profile management (location, hours, features, price range, and photos), management of Grab and foodpanda links, and announcements and promos that can trigger notifications to followers.`,
        `**The administrator:** management of user and cafe owner accounts, review and approval of new cafe registrations, editing or removal of listings, verification of ordering links, moderation of reviews, and analytics and reports on registered cafes, active users, most-viewed cafes, and most-clicked order links.`,
      ] },
      { t: "p", x: `The data collected by the application are account details, cafe information entered by owners, reviews and favorites, view and click records, and, with the user’s permission, the device’s location. The system is evaluated by purposively selected respondents (Etikan et al., 2016): end users, namely students, young professionals, remote workers, and coffee lovers in and around Indang; cafe owners or their representatives; and IT experts. The number of respondents per group will be finalized with the adviser; the proponents propose at least 30 end users, 5 cafe owners or representatives, and 5 IT experts. The study does not cover:` },
      { t: "ul", items: [
        `ordering, payment, delivery, and customer support, which remain with Grab and foodpanda;`,
        `cafes outside Indang and its surrounding area;`,
        `measurement of Wi-Fi speed, noise level, or seat availability;`,
        `an offline mode; and`,
        `a public release on an app store.`,
      ] },
      { t: "h2", x: "Limitations" },
      { t: "ul", items: [
        `BrewMap does not process orders, payments, or deliveries and does not use Grab or foodpanda ordering interfaces. It only opens the cafe’s page through links, so ordering, payment, delivery, and customer support remain with those platforms and follow their terms.`,
        `The links depend on the URL formats and app behavior of Grab and foodpanda and on the cafe being listed there. Not every cafe in and around Indang may be listed on these platforms, and their service coverage of the area is outside the proponents’ control. If the formats change, a link may stop working; the administrator verifies links but cannot guarantee them permanently. When the Grab or foodpanda app is not installed, the link is expected to open in the browser.`,
        `Only registered and administrator-approved cafes in and around Indang appear in the app, so the listings will not cover every cafe, and the accuracy of the information depends on the owners’ updates.`,
        `Labels such as Wi-Fi, outlets, and quiet or study-friendly are declared by owners and may be checked against user reviews; BrewMap does not measure Wi-Fi speed, noise level, or seat availability.`,
        `Nearby search and distance require an Internet connection and the device’s GPS permission, and their accuracy depends on the device and signal. Push notifications rely on Expo’s push notification service and are subject to device settings, operating system restrictions, and network availability.`,
        `Deployment is limited to testing and the final demonstration through Expo Go or an EAS build and is not a public app store release. Hosting and third-party services (Render, MongoDB Atlas, Cloudinary, and Expo) may have usage limits depending on the plan used.`,
        `The evaluation uses a purposive sample, so the findings describe the respondents and are not statistically generalizable to all cafe-goers or cafe owners.`,
      ] },
    ],
  },

  // ------------------------------------------------------ CONCEPTUAL FRAMEWORK
  {
    heading: "Conceptual Framework of the Study",
    blocks: [
      { t: "p", x: `The conceptual framework shows how the main components of the study are related. Because this is a system-development study, a process-oriented Input–Process–Output (IPO) framework is used, as shown in Figure 1.` },
      { t: "p", x: `**Input.** The input consists of the knowledge, software, and hardware requirements for developing BrewMap. The knowledge requirements are the difficulties of users and cafe owners in finding cafes and ordering, gathered through a survey and interviews; the cafe attributes that users search by, such as Wi-Fi, outlets, opening hours, and price; the ISO/IEC 25010 product quality model and the System Usability Scale used for evaluation; and the Data Privacy Act of 2012 (Republic Act No. 10173, 2012). The software requirements are React Native with Expo, Node.js and Express, MongoDB Atlas, Cloudinary, OpenStreetMap-based maps, Figma, Git and GitHub, Postman, and Render. The hardware requirements are development computers and Android and iOS smartphones with GPS and an Internet connection for testing.` },
      { t: "p", x: `**Process.** BrewMap is developed using Agile, specifically Scrum, in which work is organized into sprints that each produce a usable increment (Schwaber & Sutherland, 2020). The process has six activities: (1) requirements gathering and analysis, (2) design of the prototype, database, and REST API, (3) development of the mobile app and API sprint by sprint, (4) testing, (5) deployment, and (6) evaluation by IT experts, end users, and cafe owners.` },
      { t: "p", x: `**Output.** The output is the BrewMap mobile application with its user, cafe owner, and administrator modules, together with the evaluation results: the ISO/IEC 25010 ratings, the SUS usability score, the perceived usefulness reported by users and cafe owners, and the respondents’ recommendations. The recommendations and test results feed back into the process as revisions to the application.` },
      { t: "figure", file: "fig1_ipo.png", w: 5.7, ratio: 1.0, caption: "Figure 1. Input–Process–Output conceptual framework of BrewMap", alt: "Input-Process-Output framework: inputs (knowledge, software, and hardware requirements), the six-step development process, and the outputs (the BrewMap application and its evaluation results), with a feedback arrow from output to process." },
    ],
  },

  // ----------------------------------------------------- DEFINITION OF TERMS
  {
    heading: "Definition of Terms",
    blocks: [
      { t: "p0", x: `The following terms are defined as they are used in this study.` },
      { t: "term", term: "Administrator", x: `the role that verifies and approves new cafe registrations, manages accounts and listings, moderates reviews, and views analytics in BrewMap.` },
      { t: "term", term: "BrewMap", x: `the cross-platform mobile application proposed in this study that shows cafes in and around Indang on a map, lets users filter cafes, and links each cafe profile to its Grab or foodpanda page.` },
      { t: "term", term: "Cafe", x: `a coffee shop or similar establishment in and around Indang that serves coffee and other beverages and has been registered in BrewMap by its owner and approved by the administrator.` },
      { t: "term", term: "Cafe owner", x: `the person or representative who registers a cafe in BrewMap and manages its profile, delivery links, and announcements.` },
      { t: "term", term: "Delivery link", x: `a web address that opens a cafe’s page on Grab or foodpanda, either in the installed app or in the browser.` },
      { t: "term", term: "Food delivery platform", x: `a third-party service, such as Grab and foodpanda, through which customers order and pay for food and beverages; BrewMap only links to these platforms.` },
      { t: "term", term: "ISO/IEC 25010", x: `the international standard that defines a product quality model for software, whose characteristics are used to evaluate BrewMap (ISO/IEC, 2011).` },
      { t: "term", term: "Micro, small, and medium enterprises (MSMEs)", x: `small businesses, such as the local cafes listed in BrewMap.` },
      { t: "term", term: "Mobile application", x: `software that is installed and run on a smartphone, as opposed to a website or web application that is opened in a browser.` },
      { t: "term", term: "REST API", x: `the server-side interface, built with Node.js and Express, through which the mobile application reads and writes data in the database.` },
      { t: "term", term: "System Usability Scale (SUS)", x: `a 10-item questionnaire that gives a usability score from 0 to 100 (Brooke, 1996).` },
      { t: "term", term: "User", x: `the end-user role in BrewMap: students, young professionals, remote workers, and coffee lovers who use the application to find cafes.` },
    ],
  },
];

export const references = [
  `Abdul Mutalib, A. H. (2025). *Aroma Atlas: A mobile application for personalized recommendation café finder using global positioning system* [Unpublished undergraduate project, Universiti Teknologi MARA, Kelantan, Machang Campus]. UiTM Institutional Repository. https://ir.uitm.edu.my/id/eprint/121310`,
  `Ardieta, S. C. D. (2023). *Choice, usage, and perceived value of online food delivery services among Metro Manila residents* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/11739/`,
  `Asian Development Bank. (2025). *Asia small and medium-sized enterprise monitor 2025: Global uncertainty, trade, and private sector businesses in Asia and the Pacific*. https://doi.org/10.22617/SGP250456-2`,
  `Bolido, L. B. (2019, February 10). Coffee capital perks up. *Philippine Daily Inquirer*. https://philcoffeeboard.com/coffee-capital-perks-up/`,
  `Brooke, J. (1996). SUS: A “quick and dirty” usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation in industry* (pp. 189–194). Taylor & Francis.`,
  `Cavite State University. (n.d.). *History*. Retrieved November 18, 2026, from https://cvsu.edu.ph/history/`,
  `Commission on Higher Education. (2015). *CHED memorandum order (CMO) No. 25, series of 2015: Revised policies, standards, and guidelines for Bachelor of Science in Computer Science (BSCS), Bachelor of Science in Information Systems (BSIS), and Bachelor of Science in Information Technology (BSIT) programs*. https://archive.org/details/ched-bsis-bsit-bscs`,
  `Di Marino, M., & Lapintie, K. (2017). Emerging workplaces in post-functionalist cities. *Journal of Urban Technology, 24*(3), 5–25. https://doi.org/10.1080/10630732.2017.1297520`,
  `Etikan, I., Musa, S. A., & Alkassim, R. S. (2016). Comparison of convenience sampling and purposive sampling. *American Journal of Theoretical and Applied Statistics, 5*(1), 1–4. https://doi.org/10.11648/j.ajtas.20160501.11`,
  `Grab Philippines. (2024, January 12). *Filipinos increase adoption of online-to-offline dining solutions: Grab 2023 report* [Press release]. https://www.grab.com/ph/press/others/filipinos-increase-adoption-of-online-to-offline-dining-solutions-grab-2023-report/`,
  `Hampton, K. N., & Gupta, N. (2008). Community and social interaction in the wireless city: Wi-fi use in public and semi-public spaces. *New Media & Society, 10*(6), 831–850. https://doi.org/10.1177/1461444808096247`,
  `International Organization for Standardization & International Electrotechnical Commission. (2011). *Systems and software engineering—Systems and software quality requirements and evaluation (SQuaRE)—System and software quality models* (ISO/IEC Standard No. 25010:2011). https://www.iso.org/standard/35733.html`,
  `Kapean.ph. (2026). *Kapean.ph* [Product listing]. Product Hunt. https://www.producthunt.com/products/kapean-ph`,
  `Kemp, S. (2025, November 5). *Digital 2026: The Philippines*. DataReportal. https://datareportal.com/reports/digital-2026-philippines`,
  `Ocampo, A. E. M. (2024). *Beyond campus gates: Investigating customer satisfaction and revisit intentions among undergraduate UPLB students in off-campus coffee shops and co-working spaces* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/11440`,
  `Oldenburg, R. (1999). *The great good place: Cafés, coffee shops, bookstores, bars, hair salons, and other hangouts at the heart of a community*. Marlowe & Company. (Original work published 1989)`,
  `Paller, J. A. (2016). *Comparative economic analysis of coffee production in Amadeo and Indang, Cavite, 2016* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/5539`,
  `PhilAtlas. (n.d.). *Indang, Province of Cavite*. Retrieved November 18, 2026, from https://www.philatlas.com/luzon/r04a/cavite/indang.html`,
  `Quito, J. (2026, May 24). Need your caffeine fix? This Pinoy-built web app helps you find coffee shops near you. *PhilSTAR Life*. https://philstarlife.com/living/906000-hanap-kape-pinoy-built-app-coffee-shops-near-you`,
  `Ramadhan, M. A., Dewi, R. K., & Akbar, M. A. (2020). Pengembangan aplikasi Android rekomendasi kafe di Kota Malang dengan Group Decision Support System (GDSS) dan Location Based Service (LBS) [Development of an Android cafe recommendation application in Malang City using a Group Decision Support System (GDSS) and Location-Based Service (LBS)]. *Jurnal Pengembangan Teknologi Informasi dan Ilmu Komputer, 4*(3). http://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/7086`,
  `Republic Act No. 10173. (2012). *An act protecting individual personal information in information and communications systems in the government and the private sector, creating for this purpose a National Privacy Commission, and for other purposes* [Data Privacy Act of 2012]. https://privacy.gov.ph/wp-content/uploads/2017/03/DPA-of-2012.pdf`,
  `Schwaber, K., & Sutherland, J. (2020). *The Scrum guide: The definitive guide to Scrum: The rules of the game*. https://scrumguides.org/scrum-guide.html`,
  `United Nations. (2015). *Transforming our world: The 2030 Agenda for Sustainable Development* (A/RES/70/1). https://sdgs.un.org/2030agenda`,
  `Waxman, L. (2006). The coffee shop: Social and physical factors influencing place attachment. *Journal of Interior Design, 31*(3), 35–53. https://doi.org/10.1111/j.1939-1668.2006.tb00530.x`,
];
