import { Link } from "react-router-dom";
import { ArrowUpRight, Globe } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

/* Inline SVG brand icons for LinkedIn and Facebook */
const LinkedInIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const FacebookIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

const FOOTER_ROUTES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About & Background" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact Me" },
];

/**
 * Footer Component
 * Executive Deep Navy Blue footer with clean spacing, page links,
 * venture websites, and direct contact information.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Executive Brand Overview */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#1E4E8C] text-white flex items-center justify-center font-display font-extrabold text-sm tracking-wider">
                ND
              </div>
              <div>
                <p className="font-display text-base font-bold tracking-tight">
                  {PERSONAL_INFO.shortName}
                </p>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C2A68C]">
                  Founder &amp; Group CEO
                </p>
              </div>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              Founder, Owner &amp; CEO of NetIT Technology and Founder, Chairman &amp;
              Group CEO of Net Lanka Group (Pvt) Ltd — headquartered in Kandy, Sri Lanka.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#1E4E8C] transition-colors"
              >
                <LinkedInIcon />
              </a>
              <a
                href={PERSONAL_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Profile"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#1E4E8C] transition-colors"
              >
                <FacebookIcon />
              </a>
              <a
                href={PERSONAL_INFO.socials.netitWebsite}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NetIT Technology Website"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#1E4E8C] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Site Pages */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C2A68C] mb-5">
              Pages
            </h3>
            <ul className="space-y-3">
              {FOOTER_ROUTES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-white/80 hover:text-[#EADFD3] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Companies & Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#C2A68C] mb-5">
              Ventures &amp; Office
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={PERSONAL_INFO.socials.netitWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#EADFD3] transition-colors"
                >
                  NetIT Technology
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C2A68C]" />
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.socials.netLankaWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#EADFD3] transition-colors"
                >
                  Net Lanka Group (Pvt) Ltd
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C2A68C]" />
                </a>
              </li>
              <li className="pt-1 text-white/70">{PERSONAL_INFO.officeAddress}</li>
              <li>
                <a
                  href={`tel:+${PERSONAL_INFO.phoneRaw}`}
                  className="hover:text-[#EADFD3] transition-colors"
                >
                  {PERSONAL_INFO.phoneDisplay}
                </a>
                {" · "}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="hover:text-[#EADFD3] transition-colors"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
          </p>
          <p>Kandy, Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}
