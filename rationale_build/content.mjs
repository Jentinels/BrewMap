// Single source of truth for the BrewMap rationale (feeds both the DOCX and the PDF builds).
// Inline markup: **bold**, *italic*. Plain https:// URLs become hyperlinks.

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
  area: [
    "Information Technology – Software Development:",
    "Mobile Computing Systems (CMO No. 25, s. 2015)",
  ],
  agenda: [
    "Smart Engineering, Information and Communication",
    "Technology (ICT), and Industrial Competitiveness",
  ],
  sdg: [
    "SDG 8: Decent Work and Economic Growth (Target 8.3)",
    "SDG 9: Industry, Innovation and Infrastructure (Target 9.3)",
  ],
};

export const sections = [
  // ---------------------------------------------------------------- RATIONALE
  {
    heading: "Rationale",
    blocks: [
      { t: "p", x: `Cafes have become more than places to buy coffee. Oldenburg (1999) describes cafes and similar venues as “third places,” informal gathering spots outside the home and the workplace, and Waxman (2006) identified physical and social characteristics of coffee shops that contribute to patrons’ place attachment. As work and study become more flexible, libraries and coffee shops are increasingly used as temporary workplaces (Di Marino & Lapintie, 2017), and wireless Internet access has changed how people use cafes as semi-public spaces (Hampton & Gupta, 2008). The same pattern appears among Filipino students. Ocampo (2024) reported that product quality, service quality, price, operating hours, and amenities significantly affected how satisfied University of the Philippines Los Baños students were with off-campus coffee shops, and noted that unreliable Wi-Fi and uncomfortable study conditions in dormitories motivated students to choose these venues.` },
      { t: "p", x: `Indang, Cavite is a fitting setting for a tool that helps people find such places. The municipality has 36 barangays and a 2020 census population of 68,699 (PhilAtlas, n.d.), and it is the site of the main campus of Cavite State University (Cavite State University, n.d.-a), so students are part of the local community. Indang also borders Amadeo (PhilAtlas, n.d.), a town with 4,790 hectares planted to coffee that has worked to restore its reputation as the country’s coffee capital (Bolido, 2019), and coffee is grown in Indang itself. Paller (2016) compared 30 randomly selected coffee farmers in each of the two municipalities and reported that the farmers in Indang used fewer inputs but were more economically efficient in producing dried coffee beans.` },
      { t: "p", x: `The digital conditions are also in place. By October 2025, the Philippines had about 98.0 million Internet users (83.8% of the population) and 137 million cellular mobile connections (Kemp, 2025). Food delivery platforms have become part of everyday consumer behavior. Grab Philippines (2024) reported that 89% of Filipino Grab users use the app to find restaurants and stores they have not tried, and that food delivery apps rank second among the ways Filipinos discover new food and beverage outlets. A survey of Metro Manila residents likewise found that GrabFood and foodpanda led in awareness and usage, and that convenience was the main reason for using online food delivery (Ardieta, 2023).` },
      { t: "p", x: `Despite these conditions, finding a cafe and ordering from it remain separate tasks. Based on the proponents’ observation, people in and around Indang usually find cafes through general map applications, social media posts, or word of mouth; details such as location, opening hours, price range, and amenities are scattered and often outdated; and customers who want to order must leave their map or social media page, open Grab or foodpanda, and search again for the same shop by name. This matters for small local cafes, which are micro, small, or medium enterprises (MSMEs). MSMEs made up 99.6% of registered establishments in the Philippines and employed about 66.6% of the national workforce (Asian Development Bank [ADB], 2025). For these businesses, being hard to find and hard to order from limits their visibility and potential orders.` },
      { t: "p", x: `Cafe-finding tools do exist. HanapKape (Quito, 2026) uses GPS to show nearby cafes, and Kapean.ph (2026) lists more than 18,600 Philippine cafes with a focus on work-friendly spaces, Wi-Fi, and outlets. In their publicly available descriptions, however, neither mentions a link from a cafe’s profile to its Grab or foodpanda page or administrator verification of owner-registered listings. GPS-based cafe finders have also been built abroad (Abdul Mutalib, 2025; Ramadhan et al., 2020), but they serve single localities, and the literature reviewed by the proponents did not include a cafe finder focused on Indang.` },
      { t: "p", x: `This study therefore proposes BrewMap, a mobile application that shows registered cafes in and around Indang on an interactive map with cafe-specific filters such as Wi-Fi, power outlets, opening hours, and price range, and that adds one-tap buttons from each cafe profile to the cafe’s Grab or foodpanda page. Cafe owners register and manage their own listings and delivery links, and an administrator verifies new cafes and monitors the platform. BrewMap does not process orders or payments; these are completed on Grab or foodpanda. A mobile application suits this purpose because it can use the phone’s GPS to show nearby cafes and distances, open a cafe’s Grab or foodpanda page through links, send push notifications about new cafes and promos, and let cafe owners take and upload photos with the phone camera. The study falls under Mobile Computing Systems, one of the suggested capstone areas for Information Technology in CHED Memorandum Order No. 25, series of 2015 (Commission on Higher Education [CHED], 2015), and under the research thematic area of Smart Engineering, Information and Communication Technology (ICT), and Industrial Competitiveness of Cavite State University (Cavite State University, n.d.-b).` },
      { t: "p", x: `The study is also aligned with the United Nations Sustainable Development Goals (United Nations, 2015). It contributes to **SDG 8 (Decent Work and Economic Growth)**, particularly Target 8.3, which calls for supporting entrepreneurship, creativity, and innovation and encouraging the growth of micro-, small-, and medium-sized enterprises, by giving local cafes a simple way to be discovered and reached by online customers. It also supports **SDG 9 (Industry, Innovation and Infrastructure)**, particularly Target 9.3, which calls for greater integration of small enterprises into value chains and markets, by connecting small cafes to existing online ordering channels without requiring them to build an ordering system of their own.` },
    ],
  },

  // ------------------------------------------------------------ RESEARCH PROBLEM
  {
    heading: "Research Problem",
    blocks: [
      { t: "p", x: `Discovering a cafe in and around Indang and reaching its online ordering channel are currently fragmented tasks. Cafe information is scattered across social media pages, map listings, and word of mouth; general map applications offer few filters for study-related attributes such as Wi-Fi, power outlets, and quiet space; and customers must leave their map or social media page and search again on Grab or foodpanda to order. Small cafes, in turn, have no simple way to direct customers to their online ordering channels.` },
      { t: "h2", x: "General Problem" },
      { t: "p", x: `How can a mobile application be designed, developed, and evaluated so that students, young professionals, remote workers, and coffee lovers in and around Indang can discover local cafes through a map and cafe-specific filters and reach each cafe’s Grab or foodpanda page in one tap, while local cafe owners gain better visibility?` },
      { t: "h2", x: "Specific Problems" },
      { t: "p0", x: `This study seeks to answer the following questions:` },
      { t: "ol", ref: "problems", items: [
  {
    "x": "What difficulties do users and cafe owners in and around Indang currently experience in finding cafes and reaching their online ordering channels, specifically in terms of",
    "sub": [
      "scattered and incomplete cafe information,",
      "lack of cafe-specific search filters, and",
      "disconnected online ordering?"
    ]
  },
  "What features should BrewMap provide for users, cafe owners, and the administrator to address these difficulties?",
  "How can BrewMap be designed and developed in terms of system architecture, database, user interface, and functionality?",
  "How can BrewMap be tested for functionality and correctness?",
  "What is the level of acceptability of BrewMap in terms of the ISO/IEC 25010 product quality characteristics (International Organization for Standardization & International Electrotechnical Commission [ISO/IEC], 2011), as assessed by IT experts and end users?",
  "What is the usability score of BrewMap as measured by the System Usability Scale (SUS; Brooke, 1996)?",
  "How do users and cafe owners perceive the usefulness of BrewMap for finding cafes, reaching their ordering pages, and making local cafes more visible?",
  "What improvements do the respondents recommend for BrewMap?"
] },
    ],
  },

  // ----------------------------------------------------------- PURPOSE OF THE STUDY
  {
    heading: "Purpose of the Study",
    blocks: [
      { t: "p", x: `The purpose of this study is to design, develop, and evaluate BrewMap, a mobile application that brings together information about local cafes in and around Indang, lets users find cafes that match their needs (such as Wi-Fi, power outlets, opening hours, and price range), and connects each cafe profile directly to its Grab or foodpanda page. The study seeks to save users the time they spend checking scattered sources, to give local cafe owners a simple way to be seen and reached by online customers, and to give the platform administrator a way to keep listings reliable. BrewMap is intended as a discovery tool and a gateway only; it does not take orders or payments. Through this work, the proponents also aim to apply the competencies expected in applications development and emerging technologies, namely requirements management, interface design, usability, testing, and deployment, including ethical and legal considerations (CHED, 2015).` },
    ],
  },

  // ---------------------------------------------------------- RESEARCH OBJECTIVES
  {
    heading: "Research Objectives",
    blocks: [
      { t: "h2", x: "General Objective" },
      { t: "p", x: `To design, develop, and evaluate BrewMap, a mobile cafe discovery application for cafes in and around Indang, Cavite with one-tap links to Grab and foodpanda ordering pages, so that local cafes can be found and reached by customers online, in support of SDG 8 (Target 8.3) and SDG 9 (Target 9.3).` },
      { t: "h2", x: "Specific Objectives" },
      { t: "p0", x: `Specifically, the study aims to:` },
      { t: "ol", ref: "objectives", items: [
  "identify the information needs, search practices, and ordering difficulties of students, young professionals, remote workers, coffee lovers, and cafe owners in and around Indang;",
  "determine the features that BrewMap should provide for its three roles: users, cafe owners, and the administrator;",
  "design and develop BrewMap using React Native, a Node.js and Express REST API, MongoDB Atlas with GeoJSON locations, Cloudinary image storage, OpenStreetMap-based maps, deep linking, and push notifications;",
  "test the application for functionality and correctness through unit, API, and black-box testing, and fix the defects found;",
  "evaluate the quality of BrewMap using the ISO/IEC 25010 product quality characteristics as rated by IT experts and end users;",
  "measure the usability of BrewMap using the System Usability Scale (SUS);",
  "determine how users and cafe owners perceive the usefulness of BrewMap in helping people find cafes and reach their ordering pages and in making local cafes more visible, as an indication of its contribution to SDG 8 and SDG 9; and",
  "gather the respondents’ recommendations for improving the application."
] },
      { t: "p0", x: `Each specific objective answers the specific problem that has the same number under Research Problem.` },
    ],
  },

  // ------------------------------------------------------- SIGNIFICANCE OF THE STUDY
  {
    heading: "Significance of the Study",
    blocks: [
      { t: "p0", x: `The results of this study will be beneficial to the following:` },
      { t: "ul", items: [
        `**Students, young professionals, remote workers, and coffee lovers.** They can find cafes that fit their needs by filtering for Wi-Fi, power outlets, quiet or study-friendly space, late hours, and price range, see which cafes are nearby, and move to ordering without searching again, saving time and avoiding trips to unsuitable places. They can also save favorites, read and leave reviews, and receive alerts about new cafes and promos.`,
        `**Local cafe owners.** As MSMEs, they gain a visible profile on a map, control over their own information, photos, and delivery links, and a channel for announcements and promos, which supports their growth in line with SDG 8 (Target 8.3).`,
        `**The system administrator.** Verification and moderation tools and analytics on registered cafes, active users, most-viewed cafes, and most-clicked order links help keep the data reliable and show how the platform is used.`,
        `**The local community of Indang.** The study encourages local cafes and coffee culture and supports the participation of small enterprises in Indang in the digital economy (SDG 8 and SDG 9).`,
        `**Cavite State University and the Department of Information Technology.** A completed and evaluated mobile application contributes to the university’s research thematic area on ICT and may serve as a reference for future capstone and research projects.`,
        `**Future researchers and developers.** The documented design, technology stack, and evaluation results can serve as a basis for extending the system to other localities, adding features, or studying cafe-related applications.`,
        `**The proponents.** The study gives them practice in requirements management, interface design, usability, testing, and deployment in building a complete mobile application (CHED, 2015).`,
      ] },
    ],
  },

  // -------------------------------------------------------- SCOPE AND LIMITATIONS
  {
    heading: "Scope and Limitations",
    blocks: [
      { t: "h2", x: "Scope" },
      { t: "p", x: `This study covers the design, development, and evaluation of BrewMap, a cross-platform (Android and iOS) mobile application for discovering cafes in and around Indang, Cavite. Only cafes located in this area are registered and shown in the application. It serves three roles:` },
      { t: "ul", items: [
        `**Users:** registration, login, profile management, and password recovery; a map of registered cafes with distance from the device’s GPS position and an “open now” indicator; search by cafe name or area with filters for Wi-Fi, outlets, quiet or study-friendly space, late hours, price range, and delivery availability; cafe profiles (photos, hours, address, price range, menu highlights, and delivery platforms); one-tap buttons to a cafe’s Grab or foodpanda page; and favorites, ratings, and short reviews.`,
        `**Cafe owners:** cafe registration and profile management (location, hours, features, price range, and photos), management of Grab and foodpanda links, and announcements and promos that can trigger notifications to followers.`,
        `**The administrator:** management of user and cafe owner accounts, review and approval of new cafe registrations, editing or removal of listings, verification of ordering links, moderation of reviews, and analytics and reports on registered cafes, active users, most-viewed cafes, and most-clicked order links.`,
      ] },
      { t: "p", x: `The system will be built with the technologies described under the Proposed Methodology and evaluated by IT experts, end users, and cafe owners using the ISO/IEC 25010 product quality characteristics and the System Usability Scale.` },
      { t: "h2", x: "Limitations" },
      { t: "ul", items: [
        `BrewMap does not process orders, payments, or deliveries and does not use Grab or foodpanda ordering interfaces. It only opens the cafe’s page through links, so ordering, payment, delivery, and customer support remain with those platforms and follow their terms.`,
        `The links depend on the URL formats and app behavior of Grab and foodpanda and on the cafe being listed there. Not every cafe in and around Indang may be listed on these platforms, and their service coverage of the area is outside the proponents’ control. If these change, a link may stop working; the administrator verifies links but cannot guarantee them permanently. When the Grab or foodpanda app is not installed, the link is expected to open in the browser.`,
        `Only registered and administrator-approved cafes in and around Indang appear in the app, so the listings will not cover every cafe, and the accuracy of the information depends on the owners’ updates.`,
        `Labels such as Wi-Fi, outlets, and quiet or study-friendly are declared by owners and may be checked against user reviews; BrewMap does not measure Wi-Fi speed, noise level, or seat availability.`,
        `Nearby search and distance require an Internet connection and the device’s GPS permission, and their accuracy depends on the device and signal; there is no offline mode. Push notifications rely on Expo’s push notification service and are subject to device settings, operating system restrictions, and network availability.`,
        `Deployment is limited to testing and the final demonstration through Expo Go or an EAS build and is not a public app store release. Hosting and third-party services (Render, MongoDB Atlas, Cloudinary, and Expo) may have usage limits depending on the plan used.`,
        `The evaluation uses a purposive sample, so the findings describe the respondents and are not statistically generalizable to all cafe-goers or cafe owners.`,
      ] },
    ],
  },

  // ------------------------------------------------------------ PROPOSED METHODOLOGY
  {
    heading: "Proposed Methodology",
    blocks: [
      { t: "p", x: `**Research design.** The study uses a developmental research design, in the sense of design and development research, which covers the design, development, and evaluation of a product (Richey & Klein, 2007), together with a descriptive-quantitative evaluation of the product’s quality and usability. This fits the CHED guideline that an Information Technology capstone project should address an existing problem or need through the application, infrastructure, or processes involved in introducing a computing solution (CHED, 2015).` },
      { t: "p", x: `**Development model.** BrewMap will be developed using Agile, specifically Scrum. Agile development favors delivering working software frequently and welcoming changing requirements (Beck et al., 2001), and Scrum organizes the work into fixed-length sprints of one month or less, each of which should produce a usable increment (Schwaber & Sutherland, 2020). The team roles are project manager and backend developer, UI/UX designer and quality assurance tester, and mobile application developer. The activities are:` },
      { t: "ol", ref: "phases", items: [
        `**Requirements gathering and analysis.** A short survey and informal interviews with target users and cafe owners will validate the three problems and prioritize features, supported by a review of existing cafe-finding apps.`,
        `**Design.** Figma wireframes and a clickable prototype of the main screens, the database schema, and the REST API design.`,
        `**Development.** Implementation of the mobile app and API sprint by sprint, tracked with Git and GitHub.`,
        `**Testing.** Unit and API testing with Postman, source code inspection, and black-box functional testing, with a documented set of test data, expected results, and actual results (CHED, 2015).`,
        `**Deployment.** The API is hosted on Render, and the app is installed on devices through Expo Go or an EAS build for testing and the final demonstration.`,
        `**Evaluation.** IT experts, end users, and cafe owners use the application and answer the evaluation instruments described below.`,
      ] },
      { t: "p", x: `**Respondents and sampling.** Purposive sampling, in which participants are deliberately selected for their relevant qualities, knowledge, or experience (Etikan et al., 2016), will be used. The proponents plan to recruit respondents who match the target audience: (a) end users, namely students, young professionals, remote workers, and coffee lovers in and around Indang; (b) cafe owners or their representatives, who will test the cafe owner module; and (c) IT experts, such as faculty members or software development practitioners, who will assess technical quality. The number of respondents per group will be finalized with the adviser; the proponents propose at least 30 end users, 5 cafe owners or representatives, and 5 IT experts.` },
      { t: "p", x: `**Research instruments.** The study will use (1) a requirements survey and interview guide; (2) an evaluation questionnaire based on the ISO/IEC 25010 product quality model and answered on a five-point Likert scale (Likert, 1932), covering functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, and portability, together with a short set of statements on perceived usefulness for finding cafes, reaching ordering pages, and making local cafes more visible, rated on the same scale; and (3) the 10-item System Usability Scale (Brooke, 1996), answered by end users after they complete typical tasks such as finding a nearby cafe, applying filters, opening a delivery link, and saving a favorite. These characteristic names follow the 2011 edition of the standard (International Organization for Standardization & International Electrotechnical Commission [ISO/IEC], 2011), the edition cited in an earlier Philippine application study (Lausa & Algara, 2018). The 2023 edition (ISO/IEC, 2023) renames usability as interaction capability and portability as flexibility and adds safety, which does not apply to BrewMap.` },
      { t: "p", x: `**Data gathering procedure.** Permission and informed consent will be obtained before data gathering. Respondents will be oriented on the purpose of the study and given time to use the application on a device. Cafe owners will register a test cafe and update its details and links, and IT experts will inspect and test the system. All respondents then answer the questionnaires, and open-ended comments are collected for recommendations.` },
      { t: "p", x: `**Data analysis.** The weighted mean and standard deviation will be computed for each ISO/IEC 25010 characteristic, for the overall rating, and for the perceived usefulness statements, and interpreted using the scale in Table 1. SUS responses will be converted to a 0–100 score per respondent and averaged; the result will be compared with the commonly cited benchmark of 68 (Hyzy et al., 2022; Sauro & Lewis, 2016). SUS collects users’ subjective usability ratings (Bangor et al., 2008), so its result describes perceived usability. Open-ended comments will be grouped into themes and reported as recommendations.` },
      { t: "table", id: "scale", widths: [2300, 3400], header: ["Mean range", "Verbal interpretation"], rows: [
        ["4.21–5.00", "Excellent"],
        ["3.41–4.20", "Very Good"],
        ["2.61–3.40", "Good"],
        ["1.81–2.60", "Fair"],
        ["1.00–1.80", "Poor"],
      ], caption: "Table 1. Interpretation of the five-point Likert scale", center: true },
      { t: "p", x: `**System architecture and technology.** BrewMap follows a client-server architecture. The React Native (Expo) mobile app, built with React Navigation, Axios, Expo Location, and expo-image-picker, communicates over HTTPS with a Node.js and Express REST API secured with JSON Web Tokens (Jones et al., 2015), bcrypt password hashing, and role-based access control for three roles (user, cafe owner, and admin). MongoDB Atlas with Mongoose stores users, cafes with daily opening hours, delivery links, announcements, reviews, favorites, and view and click events; cafe locations are stored as GeoJSON points with a 2dsphere index to support nearby-cafe queries (MongoDB, Inc., n.d.). Cafe and menu photos are stored in Cloudinary through Multer. Cafes are displayed with react-native-maps using tiles from OpenStreetMap, a collaboratively edited map whose data can be reused (Haklay & Weber, 2008), and the user’s position comes from Expo Location. The React Native Linking API opens the cafe’s Grab or foodpanda link with an installed app that can handle it (Meta Platforms, Inc., n.d.); a web link opens in the browser when no other app handles it. Expo Notifications delivers new-cafe and promo alerts, and Nodemailer sends password-reset emails. A single React Native codebase targets both Android and iOS, a cross-platform approach of the kind surveyed by Biørn-Hansen et al. (2018). Figma is used for design, Git and GitHub for version control, and Postman and Visual Studio Code for development and API testing.` },
      { t: "p", x: `**Recommended infrastructure.** Users and cafe owners need an Android or iOS smartphone with GPS and an Internet connection, while the system needs a cloud-hosted API and database; no additional hardware is required. BrewMap only links to Grab and foodpanda and does not integrate with their systems, so it has no implications for those platforms’ infrastructure (CHED, 2015).` },
      { t: "p", x: `**Ethical considerations.** Participation is voluntary, with informed consent, and respondents may withdraw at any time. Data will be used only for this study and handled in accordance with the Data Privacy Act of 2012 (Republic Act No. 10173, 2012): the app will collect only the personal data it needs (account details and, with permission, device location), passwords will be hashed, and no payment information will be collected because BrewMap does not process payments. The names and links of Grab and foodpanda will be used only to direct users to their pages, and their content will not be copied.` },
    ],
  },

  // ------------------------------------------- RELATED LITERATURE / STUDIES / GAP
  {
    heading: "Related Literature/Studies or Research Gap",
    blocks: [
      { t: "p", x: `This section reviews literature and studies on cafes as places to study and work, small businesses and food delivery platforms in the Philippines, search and filter design, supporting technologies, and existing cafe-finding systems. It ends with a synthesis and the research gap that BrewMap addresses.` },

      { t: "h2", x: "Related Literature" },
      { t: "h3", x: "Cafes as third places and as study or work spaces" },
      { t: "p", x: `Oldenburg (1999) popularized the idea of the “third place,” an informal public gathering place distinct from home and work, and named cafes and coffee shops among its typical examples. Waxman (2006), using observation, interviews, and a survey of patrons in selected coffee shops, found that each shop had a unique social climate and identified physical and social characteristics that contribute to place attachment; the survey also showed a positive correlation between length of patronage and patrons’ sense of attachment to their community. In an exploratory ethnographic study of four paid and free Wi-Fi cafe settings in Boston and Seattle, Hampton and Gupta (2008) examined how Wi-Fi use influenced social interaction and reported divergent uses with competing implications for community. Di Marino and Lapintie (2017) observed that flexible work arrangements and information and communication technology have produced new kinds of workplaces and that third places such as libraries and coffee shops are increasingly used as temporary workplaces, but they noted that little research had examined the spatial characteristics and social features of these places. Their own study, based on observation and interviews at three sites in central Helsinki, found new ways of appropriating public and semi-public spaces for work.` },
      { t: "p", x: `In the Philippines, Ocampo (2024) studied University of the Philippines Los Baños students who use off-campus coffee shops and co-working spaces. Using logistic regression, the study found that product quality, service quality, price, operating hours, and amenities significantly affected satisfaction with coffee shops, and that satisfied customers were 3.69 times more likely to revisit coffee shops than dissatisfied ones. The study also noted that unreliable Wi-Fi and uncomfortable study conditions in dormitories motivate students to choose these venues. Operating hours and amenities are among the attributes that BrewMap lets users filter.` },

      { t: "h3", x: "Small businesses and food delivery platforms in the Philippines" },
      { t: "p", x: `Kemp (2025) and the Asian Development Bank (2025) show the scale of both the mobile audience and the small-business base: about 98.0 million Internet users and 137 million cellular mobile connections by October 2025, and about 1.2 million MSMEs, representing 99.6% of registered establishments and employing about 6.3 million people (66.6% of the national workforce). The United Nations (2015) names the growth of such enterprises and their integration into markets as targets under SDG 8 and SDG 9, respectively. On food delivery, Pandey et al. (2022), in a qualitative study using focus groups and interviews in India and the Philippines, found that the adoption of food delivery apps is shaped by social, technological, and cultural context; Filipino participants cited food packaging, cheaper options from local convenience stores, and limited food variety as country-specific concerns. Ardieta (2023) found that GrabFood and foodpanda led in awareness and usage among Metro Manila residents, that younger respondents dominated, and that convenience was the main reason for use and the attribute rated most important. In a company report, Grab Philippines (2024) stated that food delivery apps are the second most popular way Filipinos discover new food and beverage outlets, and Quiambao (2025) reported more than 50,000 foodpanda partner restaurants nationwide. Together, these sources show that delivery platforms are both ordering and discovery channels in the Philippines, which supports linking a local cafe directory to them instead of replacing them.` },

      { t: "h3", x: "Search interfaces, mobile technology, and open maps" },
      { t: "p", x: `Hearst (2009) discusses interfaces that integrate navigation with search, including the use of categories to sort, filter, and group results and faceted navigation. Choosing a cafe is a case of this kind of exploratory search because users weigh several criteria at once, such as Wi-Fi, outlets, quietness, hours, and price, which is the basis for BrewMap’s cafe-specific filters. Biørn-Hansen et al. (2018) surveyed the academic literature on cross-platform mobile development, covering user experience, device features, performance, and security, and noted that many claims still need empirical verification. Haklay and Weber (2008) describe OpenStreetMap as a collaboratively built, user-generated street map, which BrewMap uses as its map data source.` },

      { t: "h2", x: "Related Studies" },
      { t: "h3", x: "Foreign studies" },
      { t: "p", x: `Ramadhan et al. (2020) developed an Android cafe recommendation app for Malang, Indonesia, motivated by the difficulty that students face in choosing among many cafes. The app combined a Group Decision Support System with a Location-Based Service and ranked cafes using the TOPSIS and Borda methods on average price, distance, atmosphere, comfort, and rating. Black-box testing showed 100% functional validity, and a usability test averaged 75.1, rated “Good.” Abdul Mutalib (2025) built Aroma Atlas, an Android app for customers, business owners, and administrators that uses GPS to find cafes near the user and recommends them by preferred drinks and coffee beans. It was developed with Agile Scrum, Firebase, and Google Maps and includes ratings and reviews, booking and order management, an owner dashboard, and an admin panel for approvals and analytics. The System Usability Scale and user acceptance testing indicated that it was usable and functionally reliable, but it was limited to the Machang, Kelantan area. Weber et al. (2025) designed, implemented, and evaluated Rendezfood with customers and restaurateurs, a platform that aims to increase the visibility of nearby restaurants through their dishes. They reported the potential of combining location-based systems with conversational agents but also the difficulty of creating content for such platforms. This difficulty is a reminder that owner-submitted content must be easy to maintain; letting owners manage their own listings with administrator verification is the proponents’ design choice and not a finding of that study.` },
      { t: "h3", x: "Local studies" },
      { t: "p", x: `Lausa and Algara (2018) developed an Android student e-handbook for the Northern Negros State College of Science and Technology and evaluated it with faculty and students against the ISO/IEC 25010 (2011) characteristics of functionality, reliability, usability, efficiency, maintainability, and portability; it was rated very good in user acceptance and expert testing. Javier et al. (2022) evaluated MangngalApp, a mobile-responsive application for rural development, using a descriptive design with the Technology Acceptance Model and ISO 25010, and found it very acceptable and usable and largely compliant with the ISO 25010 characteristics. These studies are examples of evaluating an application against ISO/IEC 25010 in the Philippines, an approach that BrewMap adopts with IT experts and end users. Ocampo (2024) and Ardieta (2023), discussed above, provide local evidence on student use of coffee shops and on online food delivery, respectively.` },
      { t: "h3", x: "Existing cafe-finding applications in the Philippines" },
      { t: "p", x: `Quito (2026) reports that HanapKape, a web app by a Filipino developer, began as a coffee price list and now uses GPS to show nearby cafes with distance, estimated travel time, and navigation. Users can filter by open shops, brand, drink type, and price, and small coffee businesses can register their shops; Wi-Fi and pet-friendly filters are planned. Kapean.ph (2026) is a cafe discovery platform listing more than 18,600 cafes and coffee shops and highlighting work-friendly spaces, Wi-Fi, and outlets; its maker describes community contributions as a future goal. Neither description mentions links to Grab or foodpanda or administrator verification of owner-registered listings.` },

      { t: "h2", x: "Synthesis" },
      { t: "p", x: `The reviewed works show that (1) cafes are valued as places to study and work and that amenities and operating hours matter to their customers; (2) delivery platforms are major ordering and discovery channels in the Philippines; (3) GPS-based cafe finders are technically feasible and have been rated usable; and (4) Philippine cafe finders already exist but are described mainly in news and product pages. Table 2 compares BrewMap with the cafe-finding systems reviewed.` },
      { t: "table", id: "compare", widths: [2026, 1400, 1400, 1400, 1400, 1400], fontSize: 8, header: ["Feature", "Ramadhan et al. (2020)", "Abdul Mutalib (2025)", "HanapKape (Quito, 2026)", "Kapean.ph (2026)", "BrewMap (proposed)"], rows: [
        ["GPS and nearby search", "Yes", "Yes", "Yes", "Not stated", "Yes"],
        ["Cafe-specific filters or criteria", "Ranking by price, distance, atmosphere, comfort, rating", "Drink and coffee bean preferences", "Open now, brand, drink type, price (Wi-Fi planned)", "Work-friendly, Wi-Fi, outlets", "Wi-Fi, outlets, study-friendly, open late, price, delivery"],
        ["Owner-managed listings", "Not stated", "Yes (owner dashboard)", "Shop registration", "Not stated (future goal)", "Yes"],
        ["Administrator verification", "Not stated", "Yes (approvals)", "Not stated", "Not stated", "Yes"],
        ["One-tap link to Grab or foodpanda page", "Not stated", "Not stated", "Not stated", "Not stated", "Yes"],
        ["Area covered", "Malang, Indonesia", "Machang, Kelantan, Malaysia", "Philippines", "Philippines", "Indang, Cavite, Philippines"],
        ["Evaluation reported", "Black-box test; usability score 75.1", "SUS and user acceptance testing", "None reported", "None reported", "ISO/IEC 25010 and SUS (planned)"],
      ], caption: "Table 2. Comparison of BrewMap with the cafe-finding systems reviewed", note: "Note. “Not stated” means that the cited description does not mention the feature; it does not mean that the feature is absent." },

      { t: "h2", x: "Research Gap" },
      { t: "p0", x: `Based on the sources the proponents reviewed, BrewMap addresses the following gaps. The point is not that cafe finders are new, but that no reviewed system combines these elements for Indang and evaluates them formally.` },
      { t: "ol", ref: "gaps", items: [
        `**Discovery and ordering remain separate.** Delivery platforms are major discovery channels (Grab Philippines, 2024) and convenience is the main reason people use them (Ardieta, 2023), yet none of the cafe-finding tools reviewed describes linking a cafe’s profile to its Grab or foodpanda page. BrewMap adds one-tap links without replacing the platforms or processing orders.`,
        `**Work and study attributes are not paired with verified, owner-managed data.** Amenities and operating hours significantly affect customer satisfaction with coffee shops, and unreliable Wi-Fi is one reason students turn to them (Ocampo, 2024); physical and social characteristics also contribute to place attachment (Waxman, 2006). Yet HanapKape lists a Wi-Fi filter as a future plan, the available description of Kapean.ph does not explain how listings are verified, and Weber et al. (2025) report difficulty in creating content for location-based platforms. BrewMap pairs cafe-specific filters with listings that owners manage and an administrator verifies.`,
        `**No Indang-focused cafe finder was found.** The foreign systems serve single localities (Malang and Machang), and the Philippine tools are national in scope, although Indang is the site of the main campus of Cavite State University (Cavite State University, n.d.-a) and borders Amadeo, a recognized coffee-producing town (Bolido, 2019; PhilAtlas, n.d.). BrewMap focuses on cafes in and around Indang.`,
        `**Formal evaluation is missing for local cafe finders.** The Philippine cafe-finding tools reviewed are described in news or product pages without reported software quality or usability results, whereas ISO/IEC 25010 and SUS have been used to evaluate applications in Philippine and foreign studies (Abdul Mutalib, 2025; Javier et al., 2022; Lausa & Algara, 2018). BrewMap will be evaluated with ISO/IEC 25010 and SUS.`,
      ] },
    ],
  },
];

export const references = [
  `Abdul Mutalib, A. H. (2025). *Aroma Atlas: A mobile application for personalized recommendation café finder using global positioning system* [Unpublished undergraduate project, Universiti Teknologi MARA, Kelantan, Machang Campus]. UiTM Institutional Repository. https://ir.uitm.edu.my/id/eprint/121310`,
  `Ardieta, S. C. D. (2023). *Choice, usage, and perceived value of online food delivery services among Metro Manila residents* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/11739/`,
  `Asian Development Bank. (2025). *Asia small and medium-sized enterprise monitor 2025: Global uncertainty, trade, and private sector businesses in Asia and the Pacific*. https://doi.org/10.22617/SGP250456-2`,
  `Bangor, A., Kortum, P. T., & Miller, J. T. (2008). An empirical evaluation of the System Usability Scale. *International Journal of Human–Computer Interaction, 24*(6), 574–594. https://doi.org/10.1080/10447310802205776`,
  `Beck, K., Beedle, M., van Bennekum, A., Cockburn, A., Cunningham, W., Fowler, M., Grenning, J., Highsmith, J., Hunt, A., Jeffries, R., Kern, J., Marick, B., Martin, R. C., Mellor, S., Schwaber, K., Sutherland, J., & Thomas, D. (2001). *Manifesto for agile software development*. https://agilemanifesto.org/`,
  `Biørn-Hansen, A., Grønli, T.-M., & Ghinea, G. (2018). A survey and taxonomy of core concepts and research challenges in cross-platform mobile development. *ACM Computing Surveys, 51*(5), 1–34. https://doi.org/10.1145/3241739`,
  `Bolido, L. B. (2019, February 10). Coffee capital perks up. *Philippine Daily Inquirer*. https://philcoffeeboard.com/coffee-capital-perks-up/`,
  `Brooke, J. (1996). SUS: A “quick and dirty” usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & I. L. McClelland (Eds.), *Usability evaluation in industry* (pp. 189–194). Taylor & Francis.`,
  `Cavite State University. (n.d.-a). *History*. Retrieved November 18, 2026, from https://cvsu.edu.ph/history/`,
  `Cavite State University. (n.d.-b). *Research center*. Retrieved November 4, 2026, from https://cvsu.edu.ph/research-center/`,
  `Commission on Higher Education. (2015). *CHED memorandum order (CMO) No. 25, series of 2015: Revised policies, standards, and guidelines for Bachelor of Science in Computer Science (BSCS), Bachelor of Science in Information Systems (BSIS), and Bachelor of Science in Information Technology (BSIT) programs*. https://archive.org/details/ched-bsis-bsit-bscs`,
  `Di Marino, M., & Lapintie, K. (2017). Emerging workplaces in post-functionalist cities. *Journal of Urban Technology, 24*(3), 5–25. https://doi.org/10.1080/10630732.2017.1297520`,
  `Etikan, I., Musa, S. A., & Alkassim, R. S. (2016). Comparison of convenience sampling and purposive sampling. *American Journal of Theoretical and Applied Statistics, 5*(1), 1–4. https://doi.org/10.11648/j.ajtas.20160501.11`,
  `Grab Philippines. (2024, January 12). *Filipinos increase adoption of online-to-offline dining solutions: Grab 2023 report* [Press release]. https://www.grab.com/ph/press/others/filipinos-increase-adoption-of-online-to-offline-dining-solutions-grab-2023-report/`,
  `Haklay, M., & Weber, P. (2008). OpenStreetMap: User-generated street maps. *IEEE Pervasive Computing, 7*(4), 12–18. https://doi.org/10.1109/MPRV.2008.80`,
  `Hampton, K. N., & Gupta, N. (2008). Community and social interaction in the wireless city: Wi-fi use in public and semi-public spaces. *New Media & Society, 10*(6), 831–850. https://doi.org/10.1177/1461444808096247`,
  `Hearst, M. A. (2009). *Search user interfaces*. Cambridge University Press. https://doi.org/10.1017/CBO9781139644082`,
  `Hyzy, M., Bond, R., Mulvenna, M., Bai, L., Dix, A., Leigh, S., & Hunt, S. (2022). System Usability Scale benchmarking for digital health apps: Meta-analysis. *JMIR mHealth and uHealth, 10*(8), Article e37290. https://doi.org/10.2196/37290`,
  `International Organization for Standardization & International Electrotechnical Commission. (2011). *Systems and software engineering—Systems and software quality requirements and evaluation (SQuaRE)—System and software quality models* (ISO/IEC Standard No. 25010:2011). https://www.iso.org/standard/35733.html`,
  `International Organization for Standardization & International Electrotechnical Commission. (2023). *Systems and software engineering—Systems and software quality requirements and evaluation (SQuaRE)—Product quality model* (ISO/IEC Standard No. 25010:2023). https://www.iso.org/standard/78176.html`,
  `Javier, B. S., Paliuanan, L. P., Agpalza, J. K. A., & Agoto, J. S. (2022). MangngalApp: An integrated package of technology for COVID-19 response and rural development: Acceptability and usability using TAM. *Journal of Biodiversity and Environmental Sciences, 21*(4), 109–117. https://arxiv.org/abs/2301.02893`,
  `Jones, M., Bradley, J., & Sakimura, N. (2015). *JSON Web Token (JWT)* (RFC 7519). Internet Engineering Task Force. https://doi.org/10.17487/RFC7519`,
  `Kapean.ph. (2026). *Kapean.ph* [Product listing]. Product Hunt. https://www.producthunt.com/products/kapean-ph`,
  `Kemp, S. (2025, November 5). *Digital 2026: The Philippines*. DataReportal. https://datareportal.com/reports/digital-2026-philippines`,
  `Lausa, S. M., & Algara, R. O. (2018). Mobile-based student e-handbook. *Asia Pacific Journal of Multidisciplinary Research, 6*(4), 84–89. https://www.apjmr.com/files/wp-content/uploads/2018/09/apjmr-2018-6.4.10.pdf`,
  `Likert, R. (1932). A technique for the measurement of attitudes. *Archives of Psychology, 22*(140), 5–55.`,
  `Meta Platforms, Inc. (n.d.). *Linking*. React Native. Retrieved November 4, 2026, from https://reactnative.dev/docs/linking`,
  `MongoDB, Inc. (n.d.). *Geospatial queries*. MongoDB Manual. Retrieved November 4, 2026, from https://www.mongodb.com/docs/manual/geospatial-queries/`,
  `Ocampo, A. E. M. (2024). *Beyond campus gates: Investigating customer satisfaction and revisit intentions among undergraduate UPLB students in off-campus coffee shops and co-working spaces* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/11440`,
  `Oldenburg, R. (1999). *The great good place: Cafés, coffee shops, bookstores, bars, hair salons, and other hangouts at the heart of a community*. Marlowe & Company. (Original work published 1989)`,
  `Paller, J. A. (2016). *Comparative economic analysis of coffee production in Amadeo and Indang, Cavite, 2016* [Undergraduate thesis, University of the Philippines Los Baños]. https://www.ukdr.uplb.edu.ph/etd-undergrad/5539`,
  `Pandey, S., Chawla, D., & Puri, S. (2022). Food delivery apps (FDAs) in Asia: An exploratory study across India and the Philippines. *British Food Journal, 124*(3), 657–678. https://doi.org/10.1108/BFJ-01-2020-0074`,
  `PhilAtlas. (n.d.). *Indang, Province of Cavite*. Retrieved November 18, 2026, from https://www.philatlas.com/luzon/r04a/cavite/indang.html`,
  `Quiambao, J. (2025, October 12). Marking 10 years in PH, foodpanda outlines digital, partnership plans. *Newsbytes.PH*. https://newsbytes.ph/2025/10/12/marking-10-years-in-ph-foodpanda-outlines-digital-partnership-plans/`,
  `Quito, J. (2026, May 24). Need your caffeine fix? This Pinoy-built web app helps you find coffee shops near you. *PhilSTAR Life*. https://philstarlife.com/living/906000-hanap-kape-pinoy-built-app-coffee-shops-near-you`,
  `Ramadhan, M. A., Dewi, R. K., & Akbar, M. A. (2020). Pengembangan aplikasi Android rekomendasi kafe di Kota Malang dengan Group Decision Support System (GDSS) dan Location Based Service (LBS) [Development of an Android cafe recommendation application in Malang City using a Group Decision Support System (GDSS) and Location-Based Service (LBS)]. *Jurnal Pengembangan Teknologi Informasi dan Ilmu Komputer, 4*(3). http://j-ptiik.ub.ac.id/index.php/j-ptiik/article/view/7086`,
  `Republic Act No. 10173. (2012). *An act protecting individual personal information in information and communications systems in the government and the private sector, creating for this purpose a National Privacy Commission, and for other purposes* [Data Privacy Act of 2012]. https://privacy.gov.ph/wp-content/uploads/2017/03/DPA-of-2012.pdf`,
  `Richey, R. C., & Klein, J. D. (2007). *Design and development research: Methods, strategies, and issues*. Lawrence Erlbaum Associates.`,
  `Sauro, J., & Lewis, J. R. (2016). *Quantifying the user experience: Practical statistics for user research* (2nd ed.). Morgan Kaufmann.`,
  `Schwaber, K., & Sutherland, J. (2020). *The Scrum guide: The definitive guide to Scrum: The rules of the game*. https://scrumguides.org/scrum-guide.html`,
  `United Nations. (2015). *Transforming our world: The 2030 Agenda for Sustainable Development* (A/RES/70/1). https://sdgs.un.org/2030agenda`,
  `Waxman, L. (2006). The coffee shop: Social and physical factors influencing place attachment. *Journal of Interior Design, 31*(3), 35–53. https://doi.org/10.1111/j.1939-1668.2006.tb00530.x`,
  `Weber, P., Krings, K., Schröder, L., Michel, L. K., & Ludwig, T. (2025). *Rendezfood: A design case study of a conversational location-based approach in restaurants* [Preprint]. arXiv. https://arxiv.org/abs/2501.03862`,
];
