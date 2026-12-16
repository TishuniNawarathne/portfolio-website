import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Globe,
  ShoppingBag,
  TrendingUp,
  CheckCircle2,
  Building2,
  MessageCircle,
} from "lucide-react";
import { PERSONAL_INFO, VENTURES, SERVICES_LIST } from "../data/portfolioData";

// Highlighted flagship services displayed on the Home page
const FEATURED_SERVICES = [
  { ...SERVICES_LIST[0], number: "01", Icon: Globe },
  { ...SERVICES_LIST[1], number: "02", Icon: ShoppingBag },
  { ...SERVICES_LIST[5], number: "03", Icon: TrendingUp },
];

// Core executive metrics shown in the Navy introduction band
const EXECUTIVE_METRICS = [
  { value: "4+", label: "Years Building & Scaling Ventures" },
  { value: "3+", label: "Companies & Brands Under Leadership" },
  { value: "100+", label: "Web, Software & Digital Projects Delivered" },
];

/**
 * HomePage Component
 * Primary landing page featuring:
 * 1. Light editorial hero with centered transparent portrait cutout (img2-cutout.png)
 *    layered cleanly over bold display typography.
 * 2. Deep Navy executive introduction band with img1.jpg and key milestones.
 * 3. Ventures & Companies overview (NetIT Technology & Net Lanka Group).
 * 4. Highlighted core services preview and executive call-to-action.
 */
export default function HomePage() {
  return (
    <div>
      {/* =====================================================================
          1. EDITORIAL HERO SECTION (Light White & Pastel Light Brown Canvas)
         ===================================================================== */}
      <section className="relative z-20 bg-gradient-to-b from-[#F7F2EC] via-[#F7F2EC]/80 to-white pt-10 sm:pt-14 overflow-x-clip">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Top Executive Eyebrow & Subtitle */}
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#9C7D60]">
              <span className="w-6 h-[1.5px] bg-[#C2A68C]" />
              N. Nilupul Dissanayaka · Kandy, Sri Lanka
              <span className="w-6 h-[1.5px] bg-[#C2A68C]" />
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#42546E] font-medium">
              Founder, Owner &amp; CEO of{" "}
              <span className="text-[#0B1F3A] font-semibold">NetIT Technology</span>{" "}
              &amp; Group CEO of{" "}
              <span className="text-[#0B1F3A] font-semibold">Net Lanka Group</span>
            </p>
          </div>

          {/* Centered Cutout Portrait & Architectural Typography Stage */}
          <div className="relative flex flex-col items-center justify-end min-h-[380px] sm:min-h-[470px] lg:min-h-[540px]">
            {/* Subtle Static Pastel Light Brown Architectural Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 w-[290px] sm:w-[400px] lg:w-[460px] h-[78%] rounded-t-[240px] bg-gradient-to-b from-[#EADFD3]/70 to-[#EADFD3]/20 border-x border-t border-[#EADFD3]"
            />

            {/* Layer 1 (Back): Bold Display Typography Behind the Cutout Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-[18%] sm:top-[16%] lg:top-[15%] z-0 text-center leading-[0.94] tracking-[-0.03em]"
            >
              <span className="flex items-center justify-center gap-6 sm:gap-20 md:gap-28 lg:gap-40 font-display font-black uppercase text-[40px] sm:text-[70px] md:text-[88px] lg:text-[110px] text-[#0B1F3A]">
                <span className="-translate-x-2 sm:-translate-x-6 lg:-translate-x-10">
                  FOUNDER
                </span>
                <span className="-translate-x-5 sm:-translate-x-12 md:-translate-x-16 lg:-translate-x-24">
                  &amp; CEO
                </span>
              </span>
              <span className="block font-display font-black uppercase text-[38px] sm:text-[68px] md:text-[86px] lg:text-[108px] text-[#1E4E8C] mt-1 sm:mt-2">
                TECH LEADER
              </span>
            </div>

            {/* Layer 2 (Middle): Transparent Cutout Portrait — Only the Person */}
            <div className="relative z-10 flex justify-center w-full">
              <img
                src="/img2-cutout.png"
                alt="N. Nilupul Dissanayaka — Founder and Group CEO"
                className="w-[260px] sm:w-[330px] md:w-[370px] lg:w-[410px] h-auto object-contain object-bottom drop-shadow-[0_20px_32px_rgba(11,31,58,0.16)] select-none"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/img2.png";
                }}
              />
            </div>

            {/* Layer 3 (Front): Subtle Hollow Outline Stroke for Editorial Depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-[18%] sm:top-[16%] lg:top-[15%] z-20 text-center leading-[0.94] tracking-[-0.03em]"
            >
              <span className="block font-display font-black uppercase text-[42px] sm:text-[74px] md:text-[92px] lg:text-[116px] opacity-0">
                FOUNDER &amp; CEO
              </span>
              <span className="block font-display font-black uppercase text-[38px] sm:text-[68px] md:text-[86px] lg:text-[108px] editorial-stroke-text mt-1 sm:mt-2">
                TECH LEADER
              </span>
            </div>

            {/* Clean Circular Executive Emblem Seated at the Seam */}
            <div className="relative z-30 -mb-10 mt-0">
              <div className="w-20 h-20 rounded-full bg-[#0B1F3A] border-4 border-white shadow-xl flex flex-col items-center justify-center text-center">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#C2A68C]">
                  EST.
                </span>
                <span className="font-display text-sm font-extrabold text-white leading-none mt-0.5">
                  2022
                </span>
                <span className="text-[8px] font-semibold uppercase tracking-[0.14em] text-white/75 mt-0.5">
                  KANDY
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. EXECUTIVE INTRO BAND (Deep Navy Blue — Paired Seamlessly Below Hero)
         ===================================================================== */}
      <section className="bg-[#0B1F3A] text-white pt-20 pb-20 lg:pt-24 lg:pb-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column: Executive Summary & 3 Key Metrics */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2A68C]">
                  Executive Profile
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight tracking-tight">
                  I&apos;M NILUPUL DISSANAYAKA
                </h1>
              </div>

              <p className="text-base text-white/80 leading-relaxed max-w-2xl">
                A Sri Lankan software engineer turned entrepreneur, leading{" "}
                <strong className="text-white font-semibold">NetIT Technology</strong> and{" "}
                <strong className="text-white font-semibold">
                  Net Lanka Group (Pvt) Ltd
                </strong>{" "}
                from Kandy. Combining engineering discipline from SLIIT, London
                Metropolitan University, and WSO2 with practical business leadership to
                build impactful digital platforms and multi-sector enterprises.
              </p>

              {/* 3 Clean Horizontal Metric Rows */}
              <div className="space-y-4 pt-2">
                {EXECUTIVE_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center gap-4 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-[#C2A68C] shrink-0" />
                    <span className="font-display text-2xl sm:text-3xl font-extrabold text-white min-w-[78px]">
                      {metric.value}
                    </span>
                    <span className="text-sm sm:text-base text-white/75 font-medium">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-white hover:text-[#0B1F3A] transition-colors"
                >
                  Full Background &amp; Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#C2A68C]/50 text-[#EADFD3] text-sm font-semibold hover:bg-white/10 transition-colors"
                >
                  Schedule a Discussion
                </Link>
              </div>
            </div>

            {/* Right Column: Executive Desk Portrait (img1.jpg) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[390px]">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 w-full h-full rounded-2xl border border-[#C2A68C]/40"
                />
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-[#10294B]">
                  <img
                    src="/img1.jpg"
                    alt="N. Nilupul Dissanayaka at his office desk"
                    className="w-full h-[360px] sm:h-[420px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. VENTURES & LEADERSHIP (Crisp Pure White Section)
         ===================================================================== */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C7D60] mb-3">
                Leadership Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
                Companies &amp; Ventures Led
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
            >
              View Complete Career Timeline
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VENTURES.map((venture) => (
              <article
                key={venture.name}
                className="rounded-2xl bg-white border border-[#EADFD3] p-8 sm:p-9 shadow-[0_6px_28px_rgba(11,31,58,0.04)] hover:border-[#1E4E8C]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#F7F2EC] text-[#9C7D60] text-xs font-semibold">
                      Est. {venture.established}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    {venture.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#1E4E8C] mt-1 mb-4">
                    {venture.role}
                  </p>
                  <p className="text-sm sm:text-[15px] text-[#42546E] leading-relaxed mb-6">
                    {venture.summary}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#F7F2EC] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {venture.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#F7F2EC] text-[#0B1F3A] text-xs font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#1E4E8C]" />
                        {item}
                      </span>
                    ))}
                  </div>
                  <a
                    href={venture.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                  >
                    Website
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. HIGHLIGHTED SERVICES PREVIEW (Soft Pastel Light Brown Surface)
         ===================================================================== */}
      <section className="py-20 lg:py-28 bg-[#F7F2EC] border-y border-[#EADFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C7D60] mb-3">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0B1F3A] tracking-tight">
                How We Help Businesses Grow
              </h2>
              <p className="mt-3 text-base text-[#42546E]">
                Focused technology, design, and business solutions delivered with
                engineering precision.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#1E4E8C] transition-colors self-start md:self-auto"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_SERVICES.map(({ id, number, title, description, deliverables, Icon }) => (
              <article
                key={id}
                className="rounded-2xl bg-white border border-[#EADFD3] p-8 shadow-sm hover:shadow-md hover:border-[#1E4E8C]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#EADFD3]">
                      {number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0B1F3A] mb-3">
                    {title}
                  </h3>
                  <p className="text-sm text-[#42546E] leading-relaxed mb-6">
                    {description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-5 border-t border-[#F7F2EC]">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0B1F3A]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E4E8C] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EXECUTIVE CALL-TO-ACTION BAND (Crisp White with Navy Card)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-3xl bg-[#0B1F3A] text-white px-7 py-12 sm:px-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C2A68C]">
                Direct Consultation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                Ready to Discuss Your Next Venture or Digital Platform?
              </h2>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Connect directly with N. Nilupul Dissanayaka for web &amp; software
                development, tourism solutions, or business partnerships in Sri Lanka.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-white hover:text-[#0B1F3A] transition-colors"
              >
                Contact Me
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={PERSONAL_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-[#25D366] hover:border-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Direct
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
