import { PERSONAL_INFO } from "../data/portfolioData";

/**
 * WhatsAppButton Component
 * Floating bottom-right WhatsApp action button with official WhatsApp SVG logo
 * and a subtle hover tooltip for instant direct messaging.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={PERSONAL_INFO.socials.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with N. Nilupul Dissanayaka"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 group flex items-center gap-2.5"
    >
      {/* Hover Tooltip Label (Desktop) */}
      <span className="hidden sm:inline-block px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold shadow-lg opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
        Chat on WhatsApp
      </span>

      {/* Circular WhatsApp Icon Button with Gentle Pulse Ring */}
      <span className="relative whatsapp-pulse w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/35 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform">
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.564-1.722A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.434a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-3.896 1.022 1.04-3.798-.252-.4a10.605 10.605 0 0 1-1.63-5.748c0-5.864 4.77-10.634 10.634-10.634 5.864 0 10.634 4.77 10.634 10.634 0 5.864-4.77 10.634-10.634 10.634zm5.834-7.964c-.32-.16-1.89-.932-2.182-1.038-.294-.108-.506-.16-.72.16-.214.32-.826 1.038-1.012 1.252-.186.214-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.986-2.374-.26-.624-.524-.54-.72-.55h-.614c-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.444 5.466 4.83.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.126.614-.092 1.89-.772 2.156-1.52.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374z" />
        </svg>
      </span>
    </a>
  );
}
