import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Globe,
  ShoppingBag,
  Smartphone,
  Palette,
  Cpu,
  TrendingUp,
  Check,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { PERSONAL_INFO, SERVICES_LIST, WORK_PROCESS } from "../data/portfolioData";

const SERVICE_ICONS = {
  Globe,
  ShoppingBag,
  Smartphone,
  Palette,
  Cpu,
  TrendingUp,
};

const CATEGORIES = ["All", "Technology & Web", "Group & Business"];

/**
 * ServicesPage Component
 * Dedicated Services page highlighting all digital, engineering, and
 * business-setup capabilities delivered through NetIT Technology and
 * Net Lanka Group, with clear deliverable highlights and WhatsApp inquiry links.
 */
export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === activeCategory);

  // Build a quick WhatsApp message pre-populated with the chosen service title
  const buildServiceWhatsAppLink = (serviceTitle) => {
    const msg = `Hello Nilupul, I would like to inquire about your "${serviceTitle}" service.`;
    return `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div>
      {/* =====================================================================
          1. PAGE HEADER BANNER (Soft Pastel Light Brown)
         ===================================================================== */}
      <section className="bg-[#F7F2EC] border-b border-[#EADFD3] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9C7D60] mb-3">
                Services &amp; Solutions
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight leading-tight">
                Focused Solutions Built for Measurable Business Growth
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#42546E] leading-relaxed">
                From custom web engineering and tourism e-commerce to corporate branding
                and business registration — delivered through NetIT Technology &amp; Net
                Lanka Group.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="inline-flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border border-[#EADFD3] self-start lg:self-auto"
              role="tablist"
              aria-label="Filter services by category"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#0B1F3A] text-white"
                        : "text-[#0B1F3A]/75 hover:text-[#1E4E8C] hover:bg-[#F7F2EC]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. HIGHLIGHTED SERVICES GRID (Crisp Pure White)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.iconName] || Globe;
              const numberLabel = String(idx + 1).padStart(2, "0");

              return (
                <article
                  key={service.id}
                  className="group rounded-2xl bg-white border border-[#EADFD3] p-8 shadow-[0_6px_26px_rgba(11,31,58,0.04)] hover:border-[#1E4E8C]/50 hover:shadow-[0_12px_32px_rgba(11,31,58,0.08)] transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Icon + Number + Category */}
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center group-hover:bg-[#1E4E8C] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-display text-2xl font-extrabold text-[#EADFD3] group-hover:text-[#C2A68C] transition-colors">
                        {numberLabel}
                      </span>
                    </div>

                    <span className="inline-block px-3 py-1 rounded-md bg-[#F7F2EC] text-[#9C7D60] text-[11px] font-bold uppercase tracking-wider mb-3">
                      {service.category}
                    </span>

                    <h2 className="font-display text-xl font-bold text-[#0B1F3A] mb-3 group-hover:text-[#1E4E8C] transition-colors">
                      {service.title}
                    </h2>

                    <p className="text-sm text-[#42546E] leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Highlighted Key Deliverables Box */}
                    <div className="rounded-xl bg-[#F7F2EC]/75 border border-[#EADFD3]/80 p-4 mb-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9C7D60] mb-3">
                        Key Deliverables
                      </p>
                      <ul className="space-y-2">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#0B1F3A]"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#1E4E8C] text-white flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Direct Service Action Links */}
                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#F7F2EC]">
                    <Link
                      to="/contact"
                      state={{ selectedService: service.title }}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E4E8C] hover:text-[#0B1F3A] transition-colors"
                    >
                      Request Quote
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={buildServiceWhatsAppLink(service.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EEF4FA] text-[#0B1F3A] text-xs font-semibold hover:bg-[#25D366] hover:text-white transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. WORKING METHODOLOGY STRIP (Soft Pastel Light Brown)
         ===================================================================== */}
      <section className="py-20 lg:py-24 bg-[#F7F2EC] border-t border-[#EADFD3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9C7D60] mb-2">
              Our Approach
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B1F3A]">
              Structured Delivery from Strategy to Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORK_PROCESS.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl bg-white border border-[#EADFD3] p-7 shadow-sm"
              >
                <span className="inline-block px-3 py-1 rounded-md bg-[#EEF4FA] text-[#1E4E8C] font-display text-xs font-extrabold tracking-wider mb-4">
                  STEP {phase.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0B1F3A] mb-2">
                  {phase.title}
                </h3>
                <p className="text-sm text-[#42546E] leading-relaxed">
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
