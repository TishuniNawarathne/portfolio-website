/* ==========================================================================
   Portfolio Data — N. Nilupul Dissanayaka
   Centralized content configuration for Home, About, Services, and Contact.
   ========================================================================== */

export const PERSONAL_INFO = {
  shortName: "Nilupul Dissanayaka",
  fullName: "N. Nilupul Kavinda Dissanayaka",
  headlineRole: "Tech Entrepreneur & Group CEO",
  subHeadline:
    "Founder, Owner & CEO of NetIT Technology and Founder, Chairman & Group CEO of Net Lanka Group (Pvt) Ltd — building purposeful digital solutions and multi-sector ventures from Kandy, Sri Lanka.",
  tagline: "Beyond ideas, into scalable digital reality.",
  location: "Kandy, Central Province, Sri Lanka",
  officeAddress: "No. 349, 2nd Floor, Kandy Road, Kandy 20000, Sri Lanka",
  phoneDisplay: "+94 71 532 5512",
  phoneRaw: "94715325512",
  email: "info@netittechnology.com",
  hours: [
    { days: "Monday – Saturday", time: "8:30 AM – 5:00 PM" },
    { days: "Sunday", time: "8:30 AM – 1:30 PM" },
  ],
  socials: {
    linkedin: "https://lk.linkedin.com/in/nilupul-dissanayaka-2334653a3",
    facebook: "https://www.facebook.com/nilupul.kavinda.dissanayaka/",
    netitWebsite: "https://netittechnology.com/",
    netLankaWebsite: "https://netlankagroup.com/founder-nilupul-dissanayaka/",
    whatsapp:
      "https://wa.me/94715325512?text=Hello%20Nilupul%2C%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect.",
  },
};

export const HERO_STATS = [
  { value: "4+", label: "Years Building Ventures" },
  { value: "3+", label: "Companies & Brands Led" },
  { value: "100+", label: "Digital Solutions Delivered" },
  { value: "Kandy", label: "Headquartered in Sri Lanka" },
];

export const LEADERSHIP_PILLARS = [
  {
    title: "Purposeful Innovation",
    description:
      "Crafting technology that simplifies operations, connects people, and unlocks real commercial growth.",
  },
  {
    title: "Engineering Rigor",
    description:
      "Grounded in software engineering discipline from SLIIT, London Metropolitan University, and WSO2.",
  },
  {
    title: "Client-First Strategy",
    description:
      "Partnering closely with founders, enterprises, and hospitality leaders from discovery to long-term scale.",
  },
];

export const VENTURES = [
  {
    name: "NetIT Technology",
    role: "Founder, Owner & CEO",
    established: "December 2022",
    location: "No. 349, 2nd Floor, Kandy Road, Kandy",
    website: "https://netittechnology.com/",
    summary:
      "A Kandy-based software engineering, web design, and digital solutions company helping businesses build modern web applications, e-commerce platforms, tourism portals, and intuitive user experiences.",
    highlights: ["React, WordPress & Laravel", "E-Commerce & Tourism Web", "UI/UX Design & SEO"],
  },
  {
    name: "Net Lanka Group (Pvt) Ltd",
    role: "Founder, Chairman & Group CEO",
    established: "January 2024",
    location: "Kandy, Sri Lanka",
    website: "https://netlankagroup.com/",
    summary:
      "A diversified Sri Lankan parent conglomerate uniting technology services, digital marketing (Net Media Hub), tourism and hospitality (Net Lanka Travels), and business registration consulting.",
    highlights: ["Multi-Sector Conglomerate", "Net Lanka Travels", "Business Development"],
  },
];

export const CAREER_TIMELINE = [
  {
    period: "Jan 2024 – Present",
    title: "Founder, Chairman & Group CEO",
    organization: "Net Lanka Group (Pvt) Ltd & Net Lanka Travels",
    type: "leadership",
    description:
      "Steering group strategy across IT services, digital marketing, tourism & hospitality, and enterprise business registration.",
  },
  {
    period: "Dec 2022 – Present",
    title: "Founder, Owner & CEO",
    organization: "NetIT Technology — Kandy, Sri Lanka",
    type: "leadership",
    description:
      "Founded and scaled a full-service web development, mobile app, UI/UX, and digital transformation agency serving local and international clients.",
  },
  {
    period: "Prior Experience",
    title: "Web Application Developer",
    organization: "Envoy Media Group",
    type: "experience",
    description:
      "Engineered responsive, production-grade web applications and interactive digital products with modern frontend and backend workflows.",
  },
  {
    period: "Industry Training",
    title: "Software Engineering Intern",
    organization: "WSO2",
    type: "experience",
    description:
      "Gained enterprise software engineering exposure and best practices at one of Sri Lanka's leading global open-source technology companies.",
  },
];

export const EDUCATION_HISTORY = [
  {
    degree: "BEng (Hons) in Software Engineering",
    institution: "London Metropolitan University",
    detail: "Honours degree focused on software architecture, engineering principles, and full-stack systems.",
  },
  {
    degree: "Software Engineering Studies",
    institution: "Faculty of Computing — SLIIT",
    detail: "Strong academic foundation in computing, algorithms, web technologies, and software project delivery.",
  },
  {
    degree: "Secondary Education",
    institution: "Nugawela Central College, Kandy",
    detail: "Completed secondary schooling in Kandy, Central Province, building early leadership and analytical skills.",
  },
];

export const SERVICES_LIST = [
  {
    id: "web-dev",
    category: "Technology & Web",
    title: "Custom Web Design & Development",
    description:
      "High-performance, responsive websites and web applications built with React, WordPress, and Laravel — engineered for speed, clarity, and conversion.",
    deliverables: ["Corporate & Portfolio Websites", "React & Laravel Web Apps", "Speed & Mobile Optimization"],
    iconName: "Globe",
  },
  {
    id: "ecommerce-tourism",
    category: "Technology & Web",
    title: "E-Commerce & Tourism Solutions",
    description:
      "End-to-end online stores and specialized hospitality/tourism booking platforms with secure payment gateways and seamless customer checkout flows.",
    deliverables: ["Online Storefronts & Catalogs", "Tourism & Hotel Portals", "Payment Gateway Integration"],
    iconName: "ShoppingBag",
  },
  {
    id: "mobile-apps",
    category: "Technology & Web",
    title: "Mobile App Development",
    description:
      "Intuitive, reliable mobile applications tailored around everyday user experience and smooth cross-device performance for growing businesses.",
    deliverables: ["Cross-Platform Mobile Apps", "API & Cloud Integration", "App Store Readiness"],
    iconName: "Smartphone",
  },
  {
    id: "ui-ux",
    category: "Technology & Web",
    title: "UI/UX Design & Brand Identity",
    description:
      "Clean wireframes, interactive prototypes, visual identities, and brand systems that make products effortless to use and memorable to trust.",
    deliverables: ["UI/UX Wireframes & Prototypes", "Logo & Visual Guidelines", "Design Systems"],
    iconName: "Palette",
  },
  {
    id: "custom-software",
    category: "Group & Business",
    title: "Custom Software & IT Consulting",
    description:
      "Tailor-made business software, technical infrastructure advisory, hosting, and ongoing maintenance designed around your unique operational workflow.",
    deliverables: ["Workflow Automation Systems", "IT Infrastructure Support", "Hosting & Maintenance"],
    iconName: "Cpu",
  },
  {
    id: "growth-registration",
    category: "Group & Business",
    title: "Digital Marketing, SEO & Business Setup",
    description:
      "Strategic SEO, social media growth, and practical business registration guidance through Net Lanka Group to help entrepreneurs launch with confidence.",
    deliverables: ["SEO & Digital Campaigns", "Social Media Management", "Business Registration Guidance"],
    iconName: "TrendingUp",
  },
];

export const WORK_PROCESS = [
  {
    step: "01",
    title: "Understand",
    description: "Deep-dive into your business goals, audience, and operational challenges.",
  },
  {
    step: "02",
    title: "Design",
    description: "Craft clear, purposeful interfaces and scalable technical architecture.",
  },
  {
    step: "03",
    title: "Build",
    description: "Develop clean, tested, mobile-responsive solutions with care and precision.",
  },
  {
    step: "04",
    title: "Evolve",
    description: "Launch smoothly and continuously optimize as your business grows.",
  },
];

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];
