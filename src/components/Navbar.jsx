import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, SERVICES_LIST } from "../data/portfolioData";
import BrandMark from "./BrandMark";

/**
 * Navbar Component
 * Clean, minimalist sticky navigation bar:
 * - Uniform top-level links (Home, About, Services, Contact) without noisy dropdown icons.
 * - Clicking "Services" opens /services (All Services).
 * - Hovering the cursor over "Services" quietly displays a clean white menu of individual services.
 * - Fully responsive mobile drawer for smaller screens.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  const isServicesActive = pathname.startsWith("/services");

  // Add a clean hairline shadow when the user scrolls down
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus cleanly after any link click
  const closeMenus = () => {
    setMobileMenuOpen(false);
    setServicesHovered(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
        isScrolled
          ? "border-[#E6DFD5] shadow-[0_2px_16px_rgba(11,31,58,0.06)]"
          : "border-[#E6DFD5]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Identity */}
          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center gap-2 sm:gap-3 group min-w-0"
            aria-label="N. Nilupul Dissanayaka — Home"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-md sm:rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center font-display font-extrabold text-xs sm:text-sm tracking-wider group-hover:bg-[#1E4E8C] transition-colors shrink-0">
              ND
            </div>
            <div className="leading-tight min-w-0">
              <span className="block font-display text-[13px] sm:text-base font-bold text-[#0B1F3A] tracking-tight truncate">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-medium text-[#8C6D51] truncate">
                Chairman &amp; Group CEO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation — Clean & Uniform */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#1E4E8C] bg-[#EEF4FA]"
                    : "text-[#0B1F3A]/80 hover:text-[#1E4E8C] hover:bg-[#F8F5F0]"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#1E4E8C] bg-[#EEF4FA]"
                    : "text-[#0B1F3A]/80 hover:text-[#1E4E8C] hover:bg-[#F8F5F0]"
                }`
              }
            >
              About
            </NavLink>

            {/* Services Link: Click goes to /services (All); Hover quietly shows individual services */}
            <div
              className="relative"
              onMouseEnter={() => setServicesHovered(true)}
              onMouseLeave={() => setServicesHovered(false)}
            >
              <Link
                to="/services"
                onClick={closeMenus}
                className={`block px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isServicesActive
                    ? "text-[#1E4E8C] bg-[#EEF4FA]"
                    : "text-[#0B1F3A]/80 hover:text-[#1E4E8C] hover:bg-[#F8F5F0]"
                }`}
              >
                Services
              </Link>

              {/* Quiet Hover Popover Menu */}
              {servicesHovered && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[340px]">
                  <div className="rounded-xl bg-white border border-[#E6DFD5] shadow-[0_14px_36px_rgba(11,31,58,0.1)] p-2">
                    <Link
                      to="/services"
                      onClick={closeMenus}
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-[#1E4E8C] hover:bg-[#EEF4FA] transition-colors"
                    >
                      <span>View All Services</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="my-1.5 border-t border-[#F8F5F0]" />

                    <div className="space-y-0.5">
                      {SERVICES_LIST.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          onClick={closeMenus}
                          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#F8F5F0] transition-colors group"
                        >
                          <BrandMark brand={service.brandKey} className="w-8 h-8" />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0B1F3A] group-hover:text-[#1E4E8C] truncate">
                              {service.shortTitle}
                            </p>
                            <p className="text-[11px] text-[#8C6D51] truncate">
                              {service.companyName}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              onClick={closeMenus}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#1E4E8C] bg-[#EEF4FA]"
                    : "text-[#0B1F3A]/80 hover:text-[#1E4E8C] hover:bg-[#F8F5F0]"
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Desktop Primary Action */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              onClick={closeMenus}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-[#0B1F3A] transition-colors"
            >
              Let&apos;s Connect
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-[#E6DFD5] text-[#0B1F3A] hover:bg-[#F8F5F0] transition-colors shrink-0"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#E6DFD5] shadow-lg max-h-[82vh] overflow-y-auto">
          <nav className="px-5 py-5 space-y-1.5" aria-label="Mobile Navigation">
            <NavLink
              to="/"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-semibold ${
                  isActive ? "bg-[#EEF4FA] text-[#1E4E8C]" : "text-[#0B1F3A]"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-semibold ${
                  isActive ? "bg-[#EEF4FA] text-[#1E4E8C]" : "text-[#0B1F3A]"
                }`
              }
            >
              About
            </NavLink>
            <NavLink
              to="/services"
              end
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-semibold ${
                  isActive ? "bg-[#EEF4FA] text-[#1E4E8C]" : "text-[#0B1F3A]"
                }`
              }
            >
              Services (All)
            </NavLink>

            {/* Clean Indented Individual Service Links on Mobile */}
            <div className="pl-4 space-y-1 pb-1">
              {SERVICES_LIST.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  onClick={closeMenus}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-[#475569] hover:bg-[#F8F5F0] hover:text-[#0B1F3A]"
                >
                  <BrandMark brand={service.brandKey} className="w-6 h-6" />
                  <span>{service.shortTitle}</span>
                </Link>
              ))}
            </div>

            <NavLink
              to="/contact"
              onClick={closeMenus}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-sm font-semibold ${
                  isActive ? "bg-[#EEF4FA] text-[#1E4E8C]" : "text-[#0B1F3A]"
                }`
              }
            >
              Contact
            </NavLink>

            <div className="pt-3">
              <Link
                to="/contact"
                onClick={closeMenus}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-[#0B1F3A] transition-colors"
              >
                Let&apos;s Connect
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
