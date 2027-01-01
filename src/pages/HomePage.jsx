import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  MapPin,
} from "lucide-react";
import {
  PERSONAL_INFO,
  HERO_STATS,
  LEADERSHIP_PILLARS,
  VENTURES,
  SERVICES_LIST,
} from "../data/portfolioData";
import CountUp from "../components/CountUp";

/**
 * HomePage Component
 * Clean, professional executive portfolio landing page for N. Nilupul Dissanayaka,
 * Chairman & Group CEO of Net Lanka Group (Pvt) Ltd and Founder & CEO of NetIT Technology.
 *
 * Sections:
 * 1. Executive Hero — Clean white split layout with img1.jpg and animated CountUp stats.
 * 2. Our Companies ("Our Portfolio of Industry Leaders") — Official company logos linking
 *    directly to dedicated detail pages (/services/:slug).
 * 3. Founder's Vision & Profile — Exact Net Lanka Group vision statement with img2.png.
 * 4. Flagship Organizations — Net Lanka Group (Pvt) Ltd & NetIT Technology overview.
 * 5. Direct Consultation CTA — Deep Navy callout card.
 */
export default function HomePage() {
  return (
    <div>
      {/* =====================================================================
          1. EXECUTIVE HERO SECTION (Light Pastel Brown Canvas)
         ===================================================================== */}
      <section className="bg-[#F8F5F0] border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-9 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Executive Identity, Titles, Summary & Animated Stats */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51]">
                <span className="w-7 h-[1.5px] bg-[#1E4E8C]" />
                Chairman &amp; Group CEO &middot; Net&nbsp;Lanka&nbsp;Group
              </div>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0B1F3A] leading-[1.08] tracking-tight">
                  Nilupul Dissanayaka
                </h1>
                <p className="text-base sm:text-lg font-semibold text-[#1E4E8C]">
                  Chairman &amp; Group CEO, Net&nbsp;Lanka&nbsp;Group&nbsp;(Pvt)&nbsp;Ltd &middot; Founder &amp; CEO, NetIT&nbsp;Technology
                </p>
              </div>

              <p className="text-base text-[#475569] leading-relaxed max-w-2xl">
                Sri Lankan software engineer and entrepreneur leading a diversified
                group of over 75 professionals across technology, creative
                digital marketing, and corporate business setup from Kandy.
              </p>

              {/* Clean Primary & Secondary Action Buttons */}
              <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3.5 pt-2">
                <Link
                  to="/about"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-lg bg-[#1E4E8C] text-white text-[11.5px] sm:text-sm font-semibold hover:bg-[#0B1F3A] transition-colors whitespace-nowrap"
                >
                  Executive Profile
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
                <Link
                  to="/contact"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-lg bg-white border border-[#E6DFD5] text-[#0B1F3A] text-[11.5px] sm:text-sm font-semibold hover:border-[#1E4E8C] hover:text-[#1E4E8C] transition-colors whitespace-nowrap"
                >
                  Schedule a Discussion
                </Link>
              </div>

              {/* Animated Count-Up Executive Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 mt-4 border-t border-[#E6DFD5]">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] tracking-tight">
                      <CountUp target={stat.target} suffix={stat.suffix} />
                    </p>
                    <p className="text-xs font-medium text-[#475569] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Cleanly Framed Executive Portrait (img1.jpg) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-[430px] rounded-2xl bg-white border border-[#E6DFD5] p-3 shadow-sm">
                <div className="rounded-xl overflow-hidden bg-white">
                  <img
                    src="/img1.jpg"
                    alt="N. Nilupul Dissanayaka — Chairman and Group CEO"
                    className="w-full h-[360px] sm:h-[420px] object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#0B1F3A] truncate">
                      {PERSONAL_INFO.fullName}
                    </p>
                    <p className="text-xs text-[#8C6D51] truncate">
                      Chairman &amp; Group CEO
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#1E4E8C]" />
                    Kandy
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. OUR COMPANIES — OUR PORTFOLIO OF INDUSTRY LEADERS (Crisp White)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2.5">
                Business Ventures
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
                Companies Under My Leadership
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Specialized companies and divisions under Net&nbsp;Lanka&nbsp;Group delivering
                technology, digital marketing, and corporate setup across Sri Lanka.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors shrink-0"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Official Company Logo Cards — Each Links Directly to Its Dedicated Detail Page */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_LIST.map((service) => (
              <article
                key={service.slug}
                className="group rounded-2xl bg-white border border-[#E6DFD5] p-6 hover:border-[#1E4E8C]/60 transition-colors flex flex-col justify-between"
              >
                <Link to={`/services/${service.slug}`} className="block">
                  {/* Clean Official Company Logo Stage */}
                  <div className="h-28 rounded-xl bg-white border border-[#F0EAE0] flex items-center justify-center p-4 mb-5 overflow-hidden">
                    <img
                      src={service.logo}
                      alt={`${service.companyName} official logo`}
                      className={`h-full w-auto max-w-full object-contain ${service.logoScale || ""}`}
                    />
                  </div>

                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-[11px] font-semibold mb-2.5">
                    {service.category}
                  </span>

                  <h3 className="font-display text-lg font-bold text-[#0B1F3A] group-hover:text-[#1E4E8C] transition-colors mb-2">
                    {service.companyName}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mb-5">
                    {service.tagline}
                  </p>
                </Link>

                <div className="pt-4 border-t border-[#F8F5F0] flex items-center justify-between gap-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs font-bold text-[#1E4E8C] group-hover:text-[#0B1F3A] transition-colors"
                  >
                    View Company &amp; Services
                  </Link>
                  {service.website && (
                    <a
                      href={service.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors shrink-0"
                    >
                      Website
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. FOUNDER'S VISION & EXECUTIVE PROFILE (Deep Navy Blue)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Clean Studio Portrait (img2.png) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="w-full max-w-[390px] rounded-2xl bg-white/10 border border-white/15 p-3 shadow-sm">
                <div className="rounded-xl overflow-hidden bg-[#10294B]">
                  <img
                    src="/img3.jpg"
                    alt="Nilupul Dissanayaka — Founder's Vision Portrait"
                    className="w-full h-[380px] sm:h-[420px] object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Official Founder's Vision & Leadership Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2A68C] mb-2.5">
                  Founder&apos;s Vision
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight">
                  Driven by Vision. Powered by Excellence.
                </h2>
              </div>

              {/* Official Net Lanka Group Founder's Vision Quote */}
              <blockquote className="rounded-xl bg-white/[0.08] border-l-4 border-[#C2A68C] p-6 space-y-4">
                <p className="text-base sm:text-lg text-white font-medium leading-relaxed">
                  &ldquo;{PERSONAL_INFO.founderVision}&rdquo;
                </p>
                <footer className="flex items-center gap-3.5 pt-2 border-t border-white/15">
                  <img
                    src="/netlankagroup.png"
                    alt="Net Lanka Group Logo"
                    className="h-12 sm:h-14 w-auto rounded-lg bg-white border border-white/20 object-contain px-2 py-1 shrink-0"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-white">
                      &ndash; Nilupul Dissanayaka
                    </p>
                    <p className="text-xs font-medium text-[#EADFD3]">
                      Chairman &amp; Group CEO &middot; Net&nbsp;Lanka&nbsp;Group
                    </p>
                  </div>
                </footer>
              </blockquote>

              {/* 3 Clean Leadership Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                {LEADERSHIP_PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-white/[0.06] border border-white/12 p-5"
                  >
                    <span className="font-display text-xs font-extrabold text-[#C2A68C]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-sm font-bold text-white mt-2 mb-1.5">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#EADFD3] hover:text-white transition-colors"
                >
                  Read Full Biography &amp; Career Timeline
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. FLAGSHIP ORGANIZATIONS LED (Crisp Pure White)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-8 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2 sm:mb-2.5">
              Leadership Portfolio
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
              Flagship Companies Founded
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {VENTURES.map((venture) => (
              <article
                key={venture.name}
                className="rounded-2xl bg-white border border-[#E6DFD5] p-5 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center sm:items-start justify-between gap-2.5 sm:gap-4 mb-4 sm:mb-5">
                    <div className="h-11 sm:h-14 px-2.5 sm:px-3 rounded-lg sm:rounded-xl bg-white border border-[#E6DFD5] flex items-center justify-center shrink-0 overflow-hidden">
                      <img
                        src={venture.logo}
                        alt={`${venture.name} logo`}
                        className={`h-8 sm:h-11 w-auto object-contain ${venture.logoScale || ""}`}
                      />
                    </div>
                    <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#F8F5F0] text-[#8C6D51] text-[10px] sm:text-xs font-semibold whitespace-nowrap">
                      Est. {venture.established}
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0B1F3A] leading-snug">
                    {venture.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#1E4E8C] mt-1 mb-3 sm:mb-4">
                    {venture.role}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6">
                    {venture.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#F8F5F0] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {venture.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F8F5F0] text-[#0B1F3A] text-xs font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E8C]" />
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-4 w-full">
                    <Link
                      to={`/services/${venture.linkedSlug}`}
                      className="text-xs font-bold uppercase tracking-wider text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors"
                    >
                      Details
                    </Link>
                    <a
                      href={venture.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors shrink-0"
                    >
                      Website
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EXECUTIVE CALL-TO-ACTION BAND (Light Pastel Brown with Navy Card)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F8F5F0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-[#0B1F3A] text-white px-7 py-12 sm:px-14 sm:py-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2A68C]">
                Direct Consultation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to Discuss a Project or Partnership?
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Connect directly with Nilupul Dissanayaka and the Net&nbsp;Lanka&nbsp;Group
                team in Kandy for technology, creative marketing,
                or business registration inquiries.
              </p>
            </div>

            <div className="flex flex-nowrap sm:flex-row gap-2 sm:gap-3.5 w-full lg:w-auto shrink-0">
              <Link
                to="/contact"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 sm:gap-2 px-2.5 py-2 sm:px-7 sm:py-3.5 rounded-lg bg-white text-[#0B1F3A] text-[11px] sm:text-sm font-bold hover:bg-[#EEF4FA] transition-colors whitespace-nowrap"
              >
                Contact Office
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              </Link>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1 sm:gap-2 px-2.5 py-2 sm:px-7 sm:py-3.5 rounded-lg bg-[#1E4E8C] text-white text-[11px] sm:text-sm font-semibold hover:bg-[#25D366] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
