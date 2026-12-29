import { Link } from "react-router-dom";
import {
  Briefcase,
  GraduationCap,
  CheckCircle2,
  ArrowUpRight,
  Compass,
  Code2,
  Users,
  ArrowRight,
  MapPin,
  Building2,
  Award,
  BookOpen,
} from "lucide-react";
import {
  PERSONAL_INFO,
  LEADERSHIP_PILLARS,
  VENTURES,
  SERVICES_LIST,
  CAREER_TIMELINE,
  EDUCATION_HISTORY,
} from "../data/portfolioData";

/* Icons mapped to the three executive leadership pillars */
const PILLAR_ICONS = [Compass, Code2, Users];

/* Visual metadata for each academic credential tier */
const EDUCATION_META = [
  { label: "Honours Degree", Icon: Award },
  { label: "University Studies", Icon: GraduationCap },
  { label: "Secondary Education", Icon: BookOpen },
];

/* Complete portfolio of companies founded and led under N. Nilupul Dissanayaka */
const SUBSIDIARY_COMPANIES = [
  {
    name: "Net Media Hub",
    logo: "/netmedialogo.webp",
    badge: "Creative & Digital Media",
    role: "Chairman & Group CEO · Net Lanka Group Subsidiary",
    website: PERSONAL_INFO.socials.netLankaWebsite,
    linkedSlug: "net-media-hub",
    summary:
      SERVICES_LIST.find((s) => s.slug === "net-media-hub")?.description ||
      "Result-driven social media management, SEO, content production, paid advertising, and visual branding for growing businesses.",
    highlights: [
      "Social Media & Content",
      "SEO & Paid Campaigns",
      "Corporate Brand Identity",
    ],
  },
];

/* Unified 4-company leadership roster combining flagship ventures and subsidiaries */
const LEADERSHIP_COMPANIES = [
  ...VENTURES.map((venture) => ({
    ...venture,
    badge: `Est. ${venture.established}`,
  })),
  ...SUBSIDIARY_COMPANIES,
];

/**
 * AboutPage Component
 * Complete executive biography, company portfolio, career timeline,
 * and academic credentials for N. Nilupul Dissanayaka.
 *
 * Sections:
 * 1. Executive Page Header — Positioning statement and key profile highlights.
 * 2. Executive Biography — Framed portrait (/img1.jpg), narrative, Founder's Vision, and pillars.
 * 3. Companies Founded & Led — Complete 4-company portfolio with official logos.
 * 4. Career Journey — Dedicated executive timeline from enterprise engineering to CEO.
 * 5. Education & Qualifications — Dedicated academic credentials and closing CTA.
 */
export default function AboutPage() {
  return (
    <div>
      {/* =====================================================================
          1. EXECUTIVE PAGE HEADER (Soft Pastel Sand)
         ===================================================================== */}
      <section className="bg-[#F8F5F0] border-b border-[#E6DFD5] py-7 sm:py-9 lg:py-11">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
              <span className="w-6 sm:w-7 h-[1.5px] bg-[#1E4E8C]" />
              Executive Biography
            </div>

            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F3A] tracking-tight leading-[1.15]">
              Engineering Discipline Meets Entrepreneurial Leadership
            </h1>

            <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
              The biography, multi-sector enterprises, career milestones, and
              academic foundation of{" "}
              <strong className="text-[#0B1F3A] font-semibold">
                {PERSONAL_INFO.fullName}
              </strong>{" "}
              — building modern technology and diversified businesses from Kandy,
              Sri Lanka.
            </p>

            {/* Compact Executive Key Facts Strip */}
            <div className="mt-4 pt-3.5 border-t border-[#E6DFD5] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#475569]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A]">
                <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E4E8C]" />
                {PERSONAL_INFO.headlineRole}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A]">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E4E8C]" />
                {PERSONAL_INFO.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B1F3A]">
                <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#1E4E8C]" />
                BEng (Hons) Software Engineering
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EXECUTIVE BIOGRAPHY, VISION & LEADERSHIP PILLARS (Crisp Pure White)
         ===================================================================== */}
      <section className="py-14 sm:py-16 lg:py-24 bg-white border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Framed Executive Portrait (img1.jpg) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="max-w-[400px] mx-auto lg:mx-0 rounded-2xl bg-[#F8F5F0] border border-[#E6DFD5] p-3 shadow-sm">
                <div className="rounded-xl overflow-hidden bg-white">
                  <img
                    src="/img1.jpg"
                    alt="N. Nilupul Dissanayaka — Executive Portrait"
                    className="w-full h-[320px] sm:h-[420px] object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-bold text-[#0B1F3A] truncate">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#8C6D51] mt-0.5 truncate">
                      Chairman &amp; Group CEO &middot; Net Lanka Group
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#1E4E8C] shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#1E4E8C]" />
                    Kandy
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Executive Biography, Founder's Vision & Leadership Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
                  Biography
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                  From Software Engineering to Group Leadership
                </h2>
              </div>

              <div className="space-y-4 text-[#475569] text-sm sm:text-base leading-relaxed text-justify">
                <p>
                  <strong className="text-[#0B1F3A] font-semibold">
                    Nilupul Dissanayaka
                  </strong>{" "}
                  is a Sri Lankan entrepreneur, software engineer, and corporate
                  leader based in Kandy. He serves as the{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Founder, Owner &amp; CEO
                  </strong>{" "}
                  of{" "}
                  <strong className="text-[#1E4E8C] font-semibold">
                    NetIT Technology
                  </strong>{" "}
                  (established December 2021) and the{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Founder, Chairman &amp; Group CEO
                  </strong>{" "}
                  of{" "}
                  <strong className="text-[#1E4E8C] font-semibold">
                    Net Lanka Group (Pvt) Ltd
                  </strong>{" "}
                  (established January 2024), overseeing subsidiaries including{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Net Media Hub
                  </strong>
                  .
                </p>
                <p>
                  Following his secondary education at{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Nugawela Central College, Kandy
                  </strong>
                  , he studied Software Engineering at the{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Faculty of Computing, SLIIT
                  </strong>{" "}
                  and earned a{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    BEng (Hons) in Software Engineering
                  </strong>{" "}
                  from London Metropolitan University.
                </p>
                <p>
                  Prior to launching his own companies, he gained enterprise
                  industry experience completing a software engineering
                  internship at{" "}
                  <strong className="text-[#0B1F3A] font-semibold">WSO2</strong>{" "}
                  and working as a Web Application Developer at{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    Envoy Media Group
                  </strong>
                  . Today, he leads a multidisciplinary workforce of over 75
                  professionals — including{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    40 skilled professionals
                  </strong>{" "}
                  at{" "}
                  <strong className="text-[#1E4E8C] font-semibold">
                    NetIT Technology
                  </strong>
                  , which has rapidly grown to deliver{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    2,840+ projects
                  </strong>{" "}
                  for{" "}
                  <strong className="text-[#0B1F3A] font-semibold">
                    2,245+ happy clients
                  </strong>{" "}
                  across Sri Lanka and international markets.
                </p>
              </div>

              {/* Official Founder's Vision Statement */}
              <blockquote className="rounded-xl bg-[#F8F5F0] border border-[#E6DFD5] border-l-4 border-l-[#1E4E8C] px-5 py-4 sm:px-6 sm:py-5 space-y-2.5">
                <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#8C6D51]">
                  Founder&apos;s Vision
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#0B1F3A] leading-relaxed">
                  &ldquo;{PERSONAL_INFO.founderVision}&rdquo;
                </p>
                <p className="text-[11px] sm:text-xs font-bold text-[#1E4E8C]">
                  &ndash; Nilupul Dissanayaka &middot; Chairman &amp; Group CEO,
                  Net Lanka Group
                </p>
              </blockquote>

              {/* Three Core Leadership Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {LEADERSHIP_PILLARS.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[index];
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl bg-white border border-[#E6DFD5] p-4 sm:p-5 hover:border-[#1E4E8C]/40 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center mb-3">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-sm font-bold text-[#0B1F3A] mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-[#475569] leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Leadership & Team Collaboration Photo */}
              <div className="rounded-2xl bg-white border border-[#E6DFD5] p-2 sm:p-3 shadow-sm">
                <div className="rounded-xl overflow-hidden bg-[#F8F5F0]">
                  <img
                    src="/img4.jpg"
                    alt="Nilupul Dissanayaka — Executive Leadership & Team Meeting"
                    className="w-full h-auto sm:h-[340px] object-contain sm:object-cover object-center"
                  />
                </div>
                <div className="pt-2.5 sm:pt-3 pb-1 px-1.5 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                  <p className="font-display text-xs sm:text-sm font-bold text-[#0B1F3A]">
                    Leadership &amp; Team Collaboration
                  </p>
                  <span className="text-[11px] font-semibold text-[#8C6D51] shrink-0">
                    Kandy Office
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. COMPANIES FOUNDED & LED — COMPLETE PORTFOLIO (Soft Pastel Sand)
         ===================================================================== */}
      <section className="py-14 sm:py-16 lg:py-24 bg-[#F8F5F0] border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
                Ownership &amp; Governance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                Companies Founded &amp; Led
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                Parent group, flagship technology enterprise, and specialized
                subsidiaries operating under his executive leadership.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors shrink-0"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Complete 3-Company Grid (Net Lanka Group, NetIT Technology, Net Media Hub) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {LEADERSHIP_COMPANIES.map((company) => (
              <article
                key={company.name}
                className="rounded-2xl bg-white border border-[#E6DFD5] p-5 sm:p-7 flex flex-col justify-between hover:border-[#1E4E8C]/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2.5 sm:gap-4 mb-3.5 sm:mb-5">
                    <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                      <div className="h-11 sm:h-14 w-14 sm:w-20 px-1.5 sm:px-2 rounded-lg sm:rounded-xl bg-white border border-[#E6DFD5] flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={company.logo}
                          alt={`${company.name} official logo`}
                          className={`h-8 sm:h-11 w-auto max-w-full object-contain ${company.logoScale || ""}`}
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-[9.5px] sm:text-[11px] font-semibold mb-1 whitespace-nowrap">
                          {company.badge}
                        </span>
                        <h3 className="font-display text-[15px] sm:text-xl font-bold text-[#0B1F3A] leading-tight sm:leading-snug">
                          {company.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-semibold text-[#8C6D51] mb-2.5">
                    {company.role}
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-5">
                    {company.summary}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-[#F0EAE0]">
                    {company.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#F8F5F0] text-[#0B1F3A] text-[11px] sm:text-xs font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E8C] shrink-0" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-3 border-t border-[#F0EAE0]">
                    <Link
                      to={`/services/${company.linkedSlug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors"
                    >
                      Company Details
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                    >
                      Website
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CAREER JOURNEY — DEDICATED EXECUTIVE TIMELINE (Crisp Pure White)
         ===================================================================== */}
      <section className="py-14 sm:py-16 lg:py-24 bg-white border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
                Executive Track Record
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                Career Journey
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                A progression from enterprise software engineering into founding
                and leading diversified businesses across Sri Lanka.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C6D51] shrink-0">
              <Briefcase className="w-4 h-4 text-[#1E4E8C]" />
              <span>{CAREER_TIMELINE.length} Key Milestones</span>
            </div>
          </div>

          {/* Structured Executive Career Timeline */}
          <div className="space-y-4 sm:space-y-5">
            {CAREER_TIMELINE.map((item, index) => {
              const isCurrent = item.period.toLowerCase().includes("present");
              const stepNumber = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={`${item.title}-${item.organization}`}
                  className={`group relative rounded-2xl bg-[#F8F5F0]/75 hover:bg-[#F8F5F0] border border-[#E6DFD5] border-l-4 ${
                    isCurrent
                      ? "border-l-[#1E4E8C]"
                      : "border-l-[#0B1F3A]/25 hover:border-l-[#1E4E8C]/70"
                  } transition-colors p-5 sm:p-7`}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
                    {/* Period & Milestone Index Column */}
                    <div className="lg:col-span-3 flex flex-wrap lg:flex-col items-center lg:items-start justify-between lg:justify-start gap-2.5">
                      <div className="inline-flex items-center gap-2.5">
                        <span
                          className={`inline-flex items-center justify-center w-7 h-7 rounded-md font-display text-[11px] font-extrabold tracking-wider ${
                            isCurrent
                              ? "bg-[#0B1F3A] text-white"
                              : "bg-[#EEF4FA] text-[#1E4E8C]"
                          }`}
                        >
                          {stepNumber}
                        </span>
                        <span className="text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#0B1F3A]">
                          {item.period}
                        </span>
                      </div>

                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-[11px] font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1E4E8C]" />
                          Active Leadership
                        </span>
                      )}
                    </div>

                    {/* Role Details Column */}
                    <div className="lg:col-span-9 lg:border-l lg:border-[#E6DFD5] lg:pl-8">
                      <h3 className="font-display text-base sm:text-xl font-bold text-[#0B1F3A] group-hover:text-[#1E4E8C] transition-colors">
                        {item.title}
                      </h3>

                      <div className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1E4E8C]">
                        <Building2 className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.organization}</span>
                      </div>

                      <p className="mt-2.5 sm:mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-3xl">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EDUCATION & QUALIFICATIONS — DEDICATED CREDENTIALS (Soft Sand)
         ===================================================================== */}
      <section className="py-14 sm:py-16 lg:py-24 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
                Academic Foundation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                Education &amp; Qualifications
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                Formal academic qualifications in software engineering and
                computing supporting technical governance and business strategy.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#8C6D51] shrink-0">
              <GraduationCap className="w-4 h-4 text-[#1E4E8C]" />
              <span>Academic Credentials</span>
            </div>
          </div>

          {/* Three-Column Academic Credential Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {EDUCATION_HISTORY.map((edu, index) => {
              const meta = EDUCATION_META[index] || {
                label: "Qualification",
                Icon: GraduationCap,
              };
              const Icon = meta.Icon;

              return (
                <article
                  key={edu.institution}
                  className="rounded-2xl bg-white border border-[#E6DFD5] border-t-2 border-t-[#1E4E8C]/80 p-5 sm:p-7 flex flex-col justify-between hover:border-[#1E4E8C]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-5">
                      <div
                        className={`w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl text-white flex items-center justify-center shrink-0 ${
                          index === 0 ? "bg-[#0B1F3A]" : "bg-[#1E4E8C]"
                        }`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-[#EEF4FA] text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wide sm:tracking-wider text-[#1E4E8C] whitespace-nowrap">
                        {meta.label}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1F3A] leading-snug">
                      {edu.degree}
                    </h3>

                    <p className="text-xs sm:text-sm font-semibold text-[#1E4E8C] mt-1.5">
                      {edu.institution}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mt-4 pt-4 border-t border-[#F0EAE0]">
                    {edu.detail}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Clean Executive Next-Step Strip */}
          <div className="mt-10 sm:mt-12 rounded-2xl bg-[#0B1F3A] text-white px-6 py-7 sm:px-10 sm:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C2A68C]">
                Next Step
              </p>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight mt-1">
                Explore the Companies &amp; Services
              </h3>
              <p className="text-xs sm:text-sm text-white/75 mt-1.5 leading-relaxed">
                Discover how Net Lanka Group and NetIT Technology partner with
                organizations across technology, marketing, and business
                setup.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3 shrink-0">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-white text-[#0B1F3A] text-xs sm:text-sm font-bold hover:bg-[#EEF4FA] transition-colors whitespace-nowrap"
              >
                Explore Services
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 py-2.5 sm:px-6 sm:py-3 rounded-lg bg-[#1E4E8C] text-white text-xs sm:text-sm font-semibold hover:bg-[#1E4E8C]/85 transition-colors whitespace-nowrap"
              >
                Get in Touch
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
