import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

// Primary top-level routes for the portfolio website
const ROUTE_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

/**
 * Navbar Component
 * Clean, executive sticky header using React Router NavLink for active page
 * highlighting, paired with a balanced mobile drawer for smaller screens.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  // Subtle shadow transition when the user scrolls down
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top cleanly on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(11,31,58,0.06)] border-b border-[#EADFD3]"
          : "bg-white border-b border-[#EADFD3]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Executive Brand Identity */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3.5 group"
            aria-label="N. Nilupul Dissanayaka — Home"
          >
            <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] text-white flex items-center justify-center font-display font-extrabold text-sm tracking-wider group-hover:bg-[#1E4E8C] transition-colors">
              ND
            </div>
            <div className="leading-tight">
              <span className="block font-display text-[15px] sm:text-base font-bold text-[#0B1F3A] tracking-tight">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9C7D60]">
                Founder &amp; Group CEO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Main Navigation">
            {ROUTE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#1E4E8C] bg-[#EEF4FA]"
                      : "text-[#0B1F3A]/80 hover:text-[#1E4E8C] hover:bg-[#F7F2EC]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary Action Button */}
          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E4E8C] text-white text-sm font-semibold hover:bg-[#0B1F3A] transition-colors"
            >
              Let&apos;s Connect
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#EADFD3] text-[#0B1F3A] hover:bg-[#F7F2EC] transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#EADFD3] shadow-lg">
          <nav className="px-5 py-5 space-y-1.5" aria-label="Mobile Navigation">
            {ROUTE_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#EEF4FA] text-[#1E4E8C]"
                      : "text-[#0B1F3A] hover:bg-[#F7F2EC]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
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
