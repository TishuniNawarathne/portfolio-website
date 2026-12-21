/* ==========================================================================
   Portfolio Data — N. Nilupul Dissanayaka
   Centralized configuration aligned with netlankagroup.com, netittechnology.com,
   and the official company logos stored in /public.
   ========================================================================== */

export const PERSONAL_INFO = {
  shortName: "Nilupul Dissanayaka",
  fullName: "N. Nilupul Kavinda Dissanayaka",
  headlineRole: "Chairman & Group CEO",
  location: "Kandy, Sri Lanka",
  officeAddress: "No. 349, 2nd Floor, Kandy Road, Ampitiya, Kandy 20000, Sri Lanka",
  phoneDisplay: "+94 71 532 5512",
  phoneRaw: "94715325512",
  groupPhoneDisplay: "+94 77 541 3010",
  groupPhoneRaw: "94775413010",
  email: "info@netlankagroup.com",
  netitEmail: "info@netittechnology.com",
  founderVision:
    "To build a trusted business ecosystem that connects technology, innovation, and opportunity—creating long-term success for businesses and communities across Sri Lanka.",
  hours: [
    { days: "Monday – Saturday", time: "8:30 AM – 5:00 PM" },
    { days: "Sunday", time: "8:30 AM – 1:30 PM" },
  ],
  socials: {
    linkedin: "https://lk.linkedin.com/in/nilupul-dissanayaka-2334653a3",
    facebook: "https://www.facebook.com/nilupul.kavinda.dissanayaka/",
    netitWebsite: "https://netittechnology.com/",
    netLankaWebsite: "https://netlankagroup.com/",
    netLankaFounder: "https://netlankagroup.com/founder-nilupul-dissanayaka/",
    netLankaTravels: "https://netlankatravels.com/",
    whatsapp:
      "https://wa.me/94715325512?text=Hello%20Nilupul%2C%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect.",
  },
};

/* Animated Hero Count-Up Metrics */
export const HERO_STATS = [
  { target: 4, suffix: "+", label: "Years of Leadership" },
  { target: 5, suffix: "+", label: "Companies & Brands" },
  { target: 75, suffix: "+", label: "Group Professionals" },
  { target: 100, suffix: "+", label: "Projects Delivered" },
];

/* Core leadership values displayed on Home and About */
export const LEADERSHIP_PILLARS = [
  {
    title: "Purposeful Innovation",
    description:
      "Building practical technology and business systems that simplify operations and unlock measurable growth.",
  },
  {
    title: "Engineering Discipline",
    description:
      "Grounded in formal software engineering education from SLIIT, London Metropolitan University, and WSO2.",
  },
  {
    title: "Long-Term Partnerships",
    description:
      "Delivering reliable value to entrepreneurs, corporate teams, and communities across Sri Lanka.",
  },
];

/* Parent & Flagship Companies for About and Overview */
export const VENTURES = [
  {
    name: "Net Lanka Group (Pvt) Ltd",
    brandKey: "netlanka",
    logo: "/netlankagroup.png",
    role: "Founder, Chairman & Group CEO",
    established: "January 2024",
    website: "https://netlankagroup.com/",
    linkedSlug: "business-registration-development",
    summary:
      "A diversified Sri Lankan business conglomerate driven by vision and powered by excellence — uniting technology, tourism & hospitality, digital marketing, and business registration services.",
    highlights: [
      "Multi-Sector Conglomerate",
      "75+ Group Professionals",
      "Headquartered in Kandy",
    ],
  },
  {
    name: "NetIT Technology",
    brandKey: "netit",
    logo: "/netitlogoo.webp",
    role: "Founder, Owner & CEO",
    established: "December 2022",
    website: "https://netittechnology.com/",
    linkedSlug: "netit-technology",
    summary:
      "A Kandy-based software engineering, web development, and digital solutions company delivering custom web applications, e-commerce platforms, mobile apps, UI/UX design, and IT support.",
    highlights: [
      "Web & Software Engineering",
      "E-Commerce & Mobile Apps",
      "UI/UX & IT Support",
    ],
  },
];

/* Category tabs for the Services & Companies Directory */
export const SERVICE_CATEGORIES = [
  "All",
  "Technology",
  "Tourism",
  "Marketing",
  "Business",
];

/* Official Portfolio of Companies & Services — powers Home, Navbar hover, /services, and /services/:slug */
export const SERVICES_LIST = [
  {
    id: "netit-technology",
    slug: "netit-technology",
    category: "Technology",
    companyName: "NetIT Technology",
    brandKey: "netit",
    logo: "/netitlogoo.webp",
    title: "Technology & Software Solutions",
    shortTitle: "NetIT Technology",
    tagline: "Modern web development, custom software systems, mobile apps, and IT support.",
    description:
      "Full-service software engineering, corporate websites, e-commerce platforms, UI/UX design, and dependable technical support for businesses across Sri Lanka and overseas.",
    longDescription:
      "Founded by N. Nilupul Dissanayaka in December 2022, NetIT Technology serves as the flagship technology arm of the group. We engineer responsive corporate websites, React and Laravel web applications, e-commerce stores, mobile applications, and reliable IT & network systems built for speed, security, and long-term scale.",
    deliverables: [
      "Corporate Websites & Custom Web Applications",
      "E-Commerce Stores & Payment Gateways",
      "Mobile App Development & UI/UX Design",
      "IT Infrastructure, Networking & Technical Support",
    ],
    idealFor: [
      "Companies establishing a modern, high-trust digital presence",
      "Organizations automating manual operations with custom software",
      "Retail and hospitality brands launching online booking or e-commerce",
    ],
    timeline: "2 – 8 Weeks",
    website: "https://netittechnology.com/",
  },
  {
    id: "net-lanka-travels",
    slug: "net-lanka-travels",
    category: "Tourism",
    companyName: "Net Lanka Travels",
    brandKey: "travels",
    logo: "/netlankatravels.webp",
    title: "Tourism & Hospitality Solutions",
    shortTitle: "Net Lanka Travels",
    tagline: "Trusted Sri Lanka round tours, private transport, and accommodation coordination.",
    description:
      "Curated Sri Lanka holiday packages, private chauffeur-driven tours, airport transfers, and vetted accommodation solutions designed for effortless travel.",
    longDescription:
      "Net Lanka Travels is the dedicated tourism and hospitality division of Net Lanka Group (Pvt) Ltd. Combining deep local expertise with dependable service standards, we coordinate customized round tours, day excursions, airport transfers, and hotel stays for international tourists and corporate guests exploring Sri Lanka.",
    deliverables: [
      "Custom Sri Lanka Round Tours & Day Trips",
      "Airport Transfers & Private Tourist Transport",
      "Trusted Hotel, Villa & Resort Coordination",
      "Corporate & Group Travel Logistics",
    ],
    idealFor: [
      "International travelers seeking safe, curated Sri Lanka itineraries",
      "Corporate groups requiring dependable island-wide transport",
      "Travelers looking for transparent, all-in-one holiday planning",
    ],
    timeline: "Custom Itineraries",
    website: "https://netlankatravels.com/",
  },
  {
    id: "net-media-hub",
    slug: "net-media-hub",
    category: "Marketing",
    companyName: "Net Media Hub",
    brandKey: "media",
    logo: "/netmedialogo.webp",
    title: "Creative Digital Marketing & Media",
    shortTitle: "Net Media Hub",
    tagline: "Creative marketing. Real results. Strategic brand visibility and social growth.",
    description:
      "Result-driven social media management, SEO, content production, paid advertising, and visual branding crafted to expand reach and generate qualified leads.",
    longDescription:
      "Net Media Hub is the creative digital marketing arm under Net Lanka Group. Guided by the principle 'Creative Marketing. Real Results.', our team manages end-to-end social media channels, brand identity systems, search engine optimization, and targeted digital campaigns that turn audience attention into measurable revenue.",
    deliverables: [
      "Social Media Management & Creative Production",
      "Search Engine Optimization (SEO) & Paid Ads",
      "Brand Identity, Graphic Design & Copywriting",
      "Monthly Growth Reporting & Campaign Strategy",
    ],
    idealFor: [
      "Growing brands seeking consistent, professional social media presence",
      "Businesses scaling qualified leads via Google and Meta campaigns",
      "New ventures establishing a strong corporate identity from launch",
    ],
    timeline: "Monthly Retainer / Campaign",
    website: "https://netlankagroup.com/",
  },
  {
    id: "business-registration-development",
    slug: "business-registration-development",
    category: "Business",
    companyName: "Net Lanka Group (Pvt) Ltd",
    brandKey: "netlanka",
    logo: "/netlankagroup.png",
    title: "Business Registration & Corporate Setup",
    shortTitle: "Business Registration",
    tagline: "Legal, efficient company registration and strategic advisory for Sri Lankan entrepreneurs.",
    description:
      "End-to-end Private Limited (Pvt Ltd) and sole proprietorship registration, corporate documentation, and startup launch guidance directly through Net Lanka Group.",
    longDescription:
      "Starting a business in Sri Lanka should be clear and stress-free. Net Lanka Group's corporate advisory division guides entrepreneurs through company name approval, legal registration, documentation, and initial digital setup — helping founders establish compliant businesses and focus on commercial growth.",
    deliverables: [
      "Private Limited (Pvt Ltd) Company Registration",
      "Sole Proprietorship & Partnership Registration",
      "Company Name Approval & Documentation Support",
      "Startup Launch & Business Development Advisory",
    ],
    idealFor: [
      "Entrepreneurs registering a new business legally in Sri Lanka",
      "Growing agencies transitioning into Private Limited companies",
      "Founders wanting one trusted partner for registration and digital launch",
    ],
    timeline: "1 – 3 Weeks",
    website: "https://netlankagroup.com/",
  },
];

/* Career history displayed on the About page */
export const CAREER_TIMELINE = [
  {
    period: "Jan 2024 – Present",
    title: "Founder, Chairman & Group CEO",
    organization: "Net Lanka Group (Pvt) Ltd",
    description:
      "Leading a diversified Sri Lankan business group of 75+ professionals spanning technology (NetIT Technology), tourism (Net Lanka Travels), digital marketing (Net Media Hub), and business registration.",
  },
  {
    period: "Dec 2022 – Present",
    title: "Founder, Owner & CEO",
    organization: "NetIT Technology — Kandy, Sri Lanka",
    description:
      "Founded and scaled a software engineering, web development, mobile app, and digital solutions company serving local and international clients.",
  },
  {
    period: "Prior Experience",
    title: "Web Application Developer",
    organization: "Envoy Media Group",
    description:
      "Engineered responsive, production-grade web applications and interactive digital platforms using modern frontend and backend workflows.",
  },
  {
    period: "Industry Training",
    title: "Software Engineering Intern",
    organization: "WSO2",
    description:
      "Gained enterprise software engineering exposure and industry best practices at Sri Lanka's leading global open-source technology company.",
  },
];

/* Academic qualifications displayed on the About page */
export const EDUCATION_HISTORY = [
  {
    degree: "BEng (Hons) in Software Engineering",
    institution: "London Metropolitan University",
    detail:
      "Honours degree focused on software architecture, engineering principles, and full-stack development.",
  },
  {
    degree: "Software Engineering Studies",
    institution: "Faculty of Computing — SLIIT",
    detail:
      "Core academic foundation in computing, algorithms, web technologies, and software engineering delivery.",
  },
  {
    degree: "Secondary Education",
    institution: "Nugawela Central College, Kandy",
    detail: "Completed secondary schooling in Kandy, Central Province.",
  },
];

/* Structured 4-stage delivery methodology */
export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand",
    description:
      "Align clearly on your business goals, audience, and operational needs.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Define a transparent roadmap, scope, and clean solution architecture.",
  },
  {
    step: "03",
    title: "Deliver",
    description:
      "Execute with engineering discipline, clean design, and full mobile responsiveness.",
  },
  {
    step: "04",
    title: "Support",
    description:
      "Launch smoothly and provide dependable ongoing support as your business grows.",
  },
];
