import { Link, useParams, Navigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
} from "lucide-react";
import {
  PERSONAL_INFO,
  SERVICES_LIST,
  WORK_PROCESS,
} from "../data/portfolioData";

/**
 * ServiceDetailPage Component
 * Dedicated individual page for each company/service (/services/:slug).
 * Displays the company's official logo prominently, complete overview,
 * key deliverables, ideal client profiles, delivery workflow, and
 * direct WhatsApp / Proposal CTAs.
 */
export default function ServiceDetailPage() {
  const { slug } = useParams();
  const normalizedSlug = (slug || "").toLowerCase().trim();
  const service = SERVICES_LIST.find(
    (item) => item.slug === normalizedSlug || item.id === normalizedSlug
  );

  // Redirect safely to the Services directory if an invalid slug is visited
  if (!service) {
    return <Navigate to="/services" replace />;
  }

  // Remaining companies/services shown in the bottom exploration strip
  const otherServices = SERVICES_LIST.filter((item) => item.slug !== service.slug);

  // Pre-filled WhatsApp inquiry link for this specific company/service
  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello Nilupul, I visited your "${service.companyName} — ${service.title}" page and would like to inquire.`
  )}`;

  return (
    <div>
      {/* =====================================================================
          1. COMPANY & SERVICE HEADER WITH OFFICIAL LOGO (Soft Pastel Sand)
         ===================================================================== */}
      <section className="bg-[#F8F5F0] border-b border-[#E6DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Companies &amp; Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Title, Tagline, Meta & Actions */}
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-xs font-bold uppercase tracking-wider">
                  {service.category}
                </span>
                <span className="text-sm font-bold text-[#8C6D51]">
                  {service.companyName}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight leading-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                {service.tagline}
              </p>

              {/* Quick Meta Row */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#475569] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#1E4E8C]" />
                  Timeline: {service.timeline}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#1E4E8C]" />
                  Kandy &amp; Island-Wide, Sri Lanka
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3.5 pt-2">
                <Link
                  to="/contact"
                  state={{ selectedService: service.title }}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-lg bg-[#0B1F3A] text-white text-[11.5px] sm:text-sm font-semibold hover:bg-[#1E4E8C] transition-colors whitespace-nowrap"
                >
                  Request a Proposal
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-lg bg-white border border-[#E6DFD5] text-[#0B1F3A] text-[11.5px] sm:text-sm font-semibold hover:border-[#25D366] hover:text-[#15803d] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  WhatsApp Direct
                </a>
                {service.website && (
                  <a
                    href={service.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                  >
                    Official Website
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Official Company Logo Card */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="w-full max-w-[300px] rounded-2xl bg-white border border-[#E6DFD5] p-8 flex flex-col items-center justify-center text-center overflow-hidden">
                <img
                  src={service.logo}
                  alt={`${service.companyName} official logo`}
                  className={`h-32 w-auto object-contain ${service.logoScale || ""}`}
                />
                <p className="mt-4 pt-4 border-t border-[#F8F5F0] w-full text-xs font-bold uppercase tracking-[0.16em] text-[#8C6D51]">
                  A Net&nbsp;Lanka&nbsp;Group Venture
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. OVERVIEW & KEY DELIVERABLES (Crisp Pure White)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Detailed Overview & Ideal Clients */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2.5">
                  Company &amp; Service Overview
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mb-4">
                  Practical Execution with Executive Oversight
                </h2>
                <p className="text-base text-[#475569] leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F8F5F0] border border-[#E6DFD5] p-7">
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] mb-4">
                  Who This Service Is Built For
                </h3>
                <ul className="space-y-3">
                  {service.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0B1F3A] font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Key Deliverables Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-[#E6DFD5] overflow-hidden">
                <div className="bg-[#0B1F3A] text-white px-7 py-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C2A68C]">
                    Scope of Work
                  </p>
                  <h3 className="font-display text-xl font-bold mt-1">
                    Key Deliverables
                  </h3>
                </div>
                <div className="p-7 space-y-4">
                  {service.deliverables.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-start gap-3.5 pb-4 border-b border-[#F8F5F0] last:border-b-0 last:pb-0"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#EEF4FA] text-[#1E4E8C] font-display text-xs font-extrabold flex items-center justify-center shrink-0">
                        0{idx + 1}
                      </span>
                      <p className="text-sm font-semibold text-[#0B1F3A] pt-1">
                        {item}
                      </p>
                    </div>
                  ))}

                  <div className="pt-4">
                    <Link
                      to="/contact"
                      state={{ selectedService: service.title }}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-[#0B1F3A] transition-colors"
                    >
                      Inquire About {service.companyName}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* NetIT Technology Office & Team Gallery */}
          {service.slug === "netit-technology" && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              <div className="md:col-span-4 rounded-2xl bg-white border border-[#E6DFD5] p-2 sm:p-3 shadow-sm flex flex-col">
                <div className="rounded-xl overflow-hidden bg-[#F8F5F0]">
                  <img
                    src="/img3.jpg"
                    alt="Nilupul Dissanayaka at NetIT Technology Head Office, Kandy"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="pt-2.5 sm:pt-3 pb-1 px-1.5 flex flex-wrap items-center justify-between gap-1.5">
                  <p className="font-display text-xs sm:text-sm font-bold text-[#0B1F3A]">
                    NetIT&nbsp;Technology &middot; Executive Office
                  </p>
                  <span className="text-[11px] font-semibold text-[#8C6D51] shrink-0">
                    Kandy
                  </span>
                </div>
              </div>

              <div className="md:col-span-8 rounded-2xl bg-white border border-[#E6DFD5] p-2 sm:p-3 shadow-sm flex flex-col">
                <div className="rounded-xl overflow-hidden bg-[#F8F5F0] md:relative md:flex-1">
                  <img
                    src="/img4.jpg"
                    alt="NetIT Technology Engineering & Strategy Team Meeting"
                    className="w-full h-auto md:absolute md:inset-0 md:w-full md:h-full object-contain md:object-cover object-center"
                  />
                </div>
                <div className="pt-2.5 sm:pt-3 pb-1 px-1.5 flex flex-wrap items-center justify-between gap-1.5">
                  <p className="font-display text-xs sm:text-sm font-bold text-[#0B1F3A]">
                    Leadership &amp; Team Collaboration
                  </p>
                  <span className="text-[11px] font-semibold text-[#8C6D51] shrink-0">
                    Kandy Office
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          3. DELIVERY PROCESS (Soft Pastel Sand)
         ===================================================================== */}
      <section className="py-16 lg:py-20 bg-[#F8F5F0] border-y border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A] mb-8">
            How We Deliver
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PROCESS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl bg-white border border-[#E6DFD5] p-6"
              >
                <span className="font-display text-xs font-extrabold text-[#1E4E8C]">
                  STEP {phase.step}
                </span>
                <h3 className="font-display text-base font-bold text-[#0B1F3A] mt-2 mb-1.5">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. EXPLORE OTHER GROUP COMPANIES (Crisp Pure White)
         ===================================================================== */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              Explore Other Group Companies
            </h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
            >
              View All Companies
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <article
                key={item.slug}
                className="group rounded-2xl bg-white border border-[#E6DFD5] hover:border-[#1E4E8C]/55 p-6 transition-colors flex flex-col justify-between"
              >
                <Link to={`/services/${item.slug}`} className="block">
                  <div className="h-20 rounded-xl bg-white border border-[#F0EAE0] flex items-center justify-center p-3 mb-4 overflow-hidden">
                    <img
                      src={item.logo}
                      alt={`${item.companyName} logo`}
                      className={`h-full w-auto max-w-full object-contain ${item.logoScale || ""}`}
                    />
                  </div>
                  <p className="text-xs font-bold text-[#1E4E8C] mb-1">
                    {item.companyName}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#0B1F3A] group-hover:text-[#1E4E8C] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                    {item.tagline}
                  </p>
                </Link>
                <div className="flex items-center justify-between gap-4">
                  <Link
                    to={`/services/${item.slug}`}
                    className="text-xs font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                  >
                    View Company Details
                  </Link>
                  {item.website && (
                    <a
                      href={item.website}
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
    </div>
  );
}
