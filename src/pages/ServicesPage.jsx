import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, ArrowUpRight, MessageCircle, Clock } from "lucide-react";
import {
  PERSONAL_INFO,
  SERVICE_CATEGORIES,
  SERVICES_LIST,
  WORK_PROCESS,
} from "../data/portfolioData";

/**
 * ServicesPage Component
 * Complete Companies & Services directory displaying all group offerings
 * under Net Lanka Group (Pvt) Ltd and NetIT Technology.
 * - Displays "All" companies & services by default with clean sector filters.
 * - Showcases each company's official logo from /public.
 * - Every card links cleanly to its dedicated detail page (/services/:slug).
 */
export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter services based on the selected category tab
  const filteredServices =
    activeCategory === "All"
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === activeCategory);

  // Build a pre-filled WhatsApp inquiry link for a specific company/service
  const buildServiceWhatsAppLink = (companyName, serviceTitle) => {
    const msg = `Hello Nilupul, I would like to inquire about "${serviceTitle}" (${companyName}).`;
    return `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div>
      {/* =====================================================================
          1. CLEAN PAGE HEADER & CATEGORY FILTERS (Soft Pastel Sand)
         ===================================================================== */}
      <section className="bg-[#F8F5F0] border-b border-[#E6DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-3">
              Our Companies &amp; Services
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight leading-tight">
              Our Portfolio of Industry Leaders
            </h1>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Explore every company and service under{" "}
              <strong className="text-[#0B1F3A] whitespace-nowrap">Net Lanka Group (Pvt) Ltd</strong>{" "}
              and <strong className="text-[#0B1F3A] whitespace-nowrap">NetIT Technology</strong>.
              Click any company below to open its dedicated page with full details
              and deliverables.
            </p>
          </div>

          {/* Minimal Sector Filter Tabs */}
          <div
            className="mt-8 flex flex-nowrap sm:flex-wrap gap-1.5 sm:gap-2"
            role="tablist"
            aria-label="Filter companies and services by sector"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`flex-1 sm:flex-none px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-lg text-[11px] sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap text-center ${
                    isSelected
                      ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                      : "bg-white text-[#0B1F3A] border-[#E6DFD5] hover:border-[#1E4E8C] hover:text-[#1E4E8C]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. COMPANIES & SERVICES DIRECTORY GRID (Crisp Pure White)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredServices.map((service) => (
              <article
                key={service.slug}
                className="group rounded-2xl bg-white border border-[#E6DFD5] hover:border-[#1E4E8C]/55 transition-colors p-5 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Top Row: Official Company Logo & Sector Pill */}
                  <div className="flex items-center sm:items-start justify-between gap-2.5 sm:gap-4 mb-5 sm:mb-6">
                    <Link
                      to={`/services/${service.slug}`}
                      className="w-28 sm:w-40 h-16 sm:h-20 px-2.5 sm:px-4 rounded-xl bg-white border border-[#E6DFD5] flex items-center justify-center shrink-0 overflow-hidden"
                    >
                      <img
                        src={service.logo}
                        alt={`${service.companyName} official logo`}
                        className={`h-11 sm:h-14 w-auto max-w-full sm:max-w-[160px] object-contain ${service.logoScale || ""}`}
                      />
                    </Link>
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#EEF4FA] text-[#1E4E8C] text-[11px] sm:text-xs font-semibold shrink-0 whitespace-nowrap">
                      {service.category}
                    </span>
                  </div>

                  {/* Company Name & Service Heading */}
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8C6D51] mb-1">
                    {service.companyName}
                  </p>
                  <Link to={`/services/${service.slug}`}>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1F3A] group-hover:text-[#1E4E8C] transition-colors mb-2.5">
                      {service.title}
                    </h2>
                  </Link>

                  <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Key Deliverables Checklist */}
                  <ul className="space-y-2.5 pt-5 border-t border-[#F8F5F0] mb-6">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-[#0B1F3A]"
                      >
                        <Check className="w-4 h-4 text-[#1E4E8C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Actions */}
                <div className="pt-4 border-t border-[#F8F5F0] flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs sm:text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                  >
                    View Full Details
                  </Link>

                  <div className="flex flex-wrap items-center justify-between sm:justify-end gap-x-3 gap-y-2 w-full sm:w-auto">
                    {service.website && (
                      <a
                        href={service.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="order-1 sm:order-none inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
                      >
                        Website
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    )}
                    <span className="order-3 basis-full sm:order-none sm:basis-auto inline-flex items-center gap-1 text-[11px] sm:text-xs text-[#8C6D51] whitespace-nowrap">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      {service.timeline}
                    </span>
                    <a
                      href={buildServiceWhatsAppLink(service.companyName, service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="order-2 sm:order-none inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-[#EEF4FA] text-[#0B1F3A] text-xs font-semibold hover:bg-[#25D366] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. DELIVERY METHODOLOGY (Soft Pastel Sand)
         ===================================================================== */}
      <section className="py-16 lg:py-20 bg-[#F8F5F0] border-t border-[#E6DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-2">
              How We Work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              Structured Delivery from Strategy to Launch
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PROCESS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl bg-white border border-[#E6DFD5] p-6"
              >
                <span className="font-display text-xs font-extrabold tracking-wider text-[#1E4E8C]">
                  STEP {phase.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] mt-2 mb-2">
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
    </div>
  );
}
