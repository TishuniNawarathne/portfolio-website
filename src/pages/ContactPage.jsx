import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Globe,
  MessageCircle,
  ChevronDown,
  Check,
} from "lucide-react";
import { PERSONAL_INFO, SERVICES_LIST } from "../data/portfolioData";

/* Inline SVG icons for LinkedIn and Facebook */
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

/**
 * ContactPage Component
 * Dedicated Contact page featuring Kandy office details, business hours,
 * official profiles, and a validated inquiry form that sends directly
 * through WhatsApp (+94 71 532 5512).
 */
export default function ContactPage() {
  const location = useLocation();
  const initialService = location.state?.selectedService || SERVICES_LIST[0].title;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sentToWhatsApp, setSentToWhatsApp] = useState(false);
  const [serviceDropdownOpen, setServiceDropdownOpen] = useState(false);
  const serviceDropdownRef = useRef(null);

  const serviceOptions = [
    ...SERVICES_LIST.map((srv) => srv.title),
    "Business Partnership / Consulting",
    "Other",
  ];

  // Close custom service dropdown on outside click/touch or Escape key
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        serviceDropdownRef.current &&
        !serviceDropdownRef.current.contains(event.target)
      ) {
        setServiceDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setServiceDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Update controlled form inputs and clear inline field errors
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate required inputs before opening WhatsApp
  const validateForm = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Please enter a short message (at least 10 characters).";
    }
    return nextErrors;
  };

  // Build formatted WhatsApp URL from validated form data
  const buildWhatsAppUrl = () => {
    const lines = [
      "Hello Nilupul, I am contacting you via your portfolio website.",
      "",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      formData.phone.trim() ? `Phone: ${formData.phone.trim()}` : null,
      `Service / Topic: ${formData.service}`,
      "",
      `Message: ${formData.message.trim()}`,
    ].filter((line) => line !== null);

    return `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  // Validate and send the inquiry straight through WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const whatsappUrl = buildWhatsAppUrl();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSentToWhatsApp(true);
  };

  return (
    <div>
      {/* =====================================================================
          1. CLEAN PAGE HEADER (Soft Pastel Sand)
         ===================================================================== */}
      <section className="bg-[#F8F5F0] border-b border-[#E6DFD5] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8C6D51] mb-3">
              Contact Office
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F3A] tracking-tight leading-tight">
              Let&apos;s Start a Direct Conversation
            </h1>
            <p className="mt-4 text-base text-[#475569] leading-relaxed">
              Submit the form below to send your project inquiry directly via
              WhatsApp, or reach our Kandy office through any of the official
              channels listed.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. TWO-COLUMN CONTACT DETAILS & WHATSAPP FORM (Crisp White)
         ===================================================================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Direct Office & Contact Info */}
            <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E6DFD5] overflow-hidden">
              <div className="bg-[#0B1F3A] text-white px-5 py-4 sm:px-7 sm:py-6 flex items-center justify-between gap-3 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#C2A68C]">
                    Head Office · Kandy
                  </p>
                  <h2 className="font-display text-base sm:text-xl font-bold mt-0.5 sm:mt-1 leading-snug">
                    Net Lanka Group &amp; NetIT
                  </h2>
                </div>
                <img
                  src="/netlankagroup.png"
                  alt="Net Lanka Group Logo"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-white p-1 object-contain shrink-0"
                />
              </div>

              <div className="p-5 sm:p-7 space-y-5 sm:space-y-6">
                {/* Office Address */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#9C7D60]">
                      Kandy Office
                    </p>
                    <p className="text-[13px] sm:text-sm font-medium text-[#0B1F3A] mt-1 leading-relaxed break-words">
                      {PERSONAL_INFO.officeAddress}
                    </p>
                  </div>
                </div>

                {/* Phone & WhatsApp */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#8C6D51]">
                      Direct &amp; Group Office Lines
                    </p>
                    <div className="mt-1 space-y-1.5 sm:space-y-1">
                      <a
                        href={`tel:+${PERSONAL_INFO.phoneRaw}`}
                        className="text-[13px] sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors block"
                      >
                        <span className="whitespace-nowrap">{PERSONAL_INFO.phoneDisplay}</span>{" "}
                        <span className="text-xs font-normal text-[#475569] block sm:inline">
                          (Direct / WhatsApp)
                        </span>
                      </a>
                      <a
                        href={`tel:+${PERSONAL_INFO.groupPhoneRaw}`}
                        className="text-[13px] sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors block"
                      >
                        <span className="whitespace-nowrap">{PERSONAL_INFO.groupPhoneDisplay}</span>{" "}
                        <span className="text-xs font-normal text-[#475569] block sm:inline">
                          (Net Lanka Group Office)
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#8C6D51]">
                      Email Addresses
                    </p>
                    <div className="mt-1 space-y-1">
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-[13px] sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors block break-all sm:break-normal"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                      <a
                        href={`mailto:${PERSONAL_INFO.netitEmail}`}
                        className="text-[13px] sm:text-sm font-semibold text-[#0B1F3A] hover:text-[#1E4E8C] transition-colors block break-all sm:break-normal"
                      >
                        {PERSONAL_INFO.netitEmail}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#F7F2EC] text-[#9C7D60] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#9C7D60]">
                      Office Hours
                    </p>
                    <div className="mt-1 space-y-1 text-[13px] sm:text-sm text-[#42546E]">
                      {PERSONAL_INFO.hours.map((item) => (
                        <p key={item.days}>
                          <strong className="text-[#0B1F3A]">{item.days}:</strong>{" "}
                          {item.time}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Official Social Profiles */}
                <div className="pt-4 sm:pt-5 border-t border-[#F7F2EC]">
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#9C7D60] mb-3 sm:mb-3.5">
                    Official Profiles
                  </p>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5">
                    <a
                      href={PERSONAL_INFO.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-2 sm:px-3.5 rounded-lg bg-[#EEF4FA] text-[#0B1F3A] text-xs font-semibold hover:bg-[#1E4E8C] hover:text-white transition-colors"
                    >
                      <LinkedInIcon className="w-3.5 h-3.5 shrink-0" />
                      LinkedIn
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-2 sm:px-3.5 rounded-lg bg-[#EEF4FA] text-[#0B1F3A] text-xs font-semibold hover:bg-[#1E4E8C] hover:text-white transition-colors"
                    >
                      <FacebookIcon className="w-3.5 h-3.5 shrink-0" />
                      Facebook
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.netitWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-2 sm:px-3.5 rounded-lg bg-[#F7F2EC] text-[#0B1F3A] text-xs font-semibold hover:bg-[#0B1F3A] hover:text-white transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      NetIT
                    </a>
                    <a
                      href={PERSONAL_INFO.socials.netLankaWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center sm:justify-start gap-2 px-3 py-2 sm:px-3.5 rounded-lg bg-[#F7F2EC] text-[#0B1F3A] text-xs font-semibold hover:bg-[#0B1F3A] hover:text-white transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 shrink-0" />
                      Net Lanka
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: WhatsApp-Powered Inquiry Form */}
            <div className="lg:col-span-7 rounded-2xl bg-[#F7F2EC]/65 border border-[#EADFD3] p-7 sm:p-10">
              {sentToWhatsApp ? (
                /* Confirmation State After Launching WhatsApp */
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#EEF4FA] text-[#1E4E8C] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl font-extrabold text-[#0B1F3A]">
                    WhatsApp Chat Opened!
                  </h2>
                  <p className="text-sm sm:text-base text-[#42546E] max-w-md mx-auto leading-relaxed">
                    Your inquiry regarding{" "}
                    <strong className="text-[#0B1F3A]">{formData.service}</strong> has
                    been formatted and opened in WhatsApp. If the window did not open
                    automatically, click below.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1ebe5d] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Open WhatsApp Again
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSentToWhatsApp(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          service: SERVICES_LIST[0].title,
                          message: "",
                        });
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-lg bg-white border border-[#EADFD3] text-[#0B1F3A] text-sm font-semibold hover:bg-[#F7F2EC] transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                /* Main Contact Form */
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                      Send an Inquiry via WhatsApp
                    </h2>
                    <p className="text-sm text-[#42546E] mt-1.5">
                      Fill in your details below — submitting opens a pre-filled WhatsApp
                      chat directly with{" "}
                      <strong className="text-[#0B1F3A]">
                        {PERSONAL_INFO.phoneDisplay}
                      </strong>
                      .
                    </p>
                  </div>

                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2"
                      >
                        Full Name <span className="text-[#1E4E8C]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#0B1F3A] placeholder:text-[#42546E]/50 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20 transition-all ${
                          errors.name
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#EADFD3] focus:border-[#1E4E8C]"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2"
                      >
                        Email Address <span className="text-[#1E4E8C]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#0B1F3A] placeholder:text-[#42546E]/50 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20 transition-all ${
                          errors.email
                            ? "border-red-400 focus:border-red-500"
                            : "border-[#EADFD3] focus:border-[#1E4E8C]"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1.5">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Phone & Service Interest */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2"
                      >
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+94 7X XXX XXXX"
                        className="w-full px-4 py-3 rounded-lg bg-white border border-[#EADFD3] text-sm text-[#0B1F3A] placeholder:text-[#42546E]/50 focus:outline-none focus:border-[#1E4E8C] focus:ring-2 focus:ring-[#1E4E8C]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2"
                      >
                        Service / Topic
                      </label>
                      <div className="relative" ref={serviceDropdownRef}>
                        <button
                          id="contact-service"
                          type="button"
                          aria-haspopup="listbox"
                          aria-expanded={serviceDropdownOpen}
                          onClick={() => setServiceDropdownOpen((prev) => !prev)}
                          className={`w-full flex items-center justify-between gap-3 pl-4 pr-3.5 py-3 rounded-lg bg-white border text-left text-sm text-[#0B1F3A] shadow-[0_1px_2px_rgba(11,31,58,0.04)] focus:outline-none transition-all cursor-pointer ${
                            serviceDropdownOpen
                              ? "border-[#1E4E8C] ring-2 ring-[#1E4E8C]/20"
                              : "border-[#EADFD3] hover:border-[#C2A68C] focus:border-[#1E4E8C] focus:ring-2 focus:ring-[#1E4E8C]/20"
                          }`}
                        >
                          <span className="truncate">{formData.service}</span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              serviceDropdownOpen
                                ? "rotate-180 text-[#1E4E8C]"
                                : "text-[#42546E]"
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {serviceDropdownOpen && (
                          <ul
                            role="listbox"
                            aria-labelledby="contact-service"
                            className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-y-auto rounded-xl bg-white border border-[#EADFD3] shadow-lg py-1.5"
                          >
                            {serviceOptions.map((option) => {
                              const isSelected = formData.service === option;
                              return (
                                <li key={option} role="option" aria-selected={isSelected}>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setFormData((prev) => ({
                                        ...prev,
                                        service: option,
                                      }));
                                      setServiceDropdownOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between gap-2.5 px-4 py-2.5 text-left text-sm leading-snug transition-colors cursor-pointer ${
                                      isSelected
                                        ? "bg-[#EEF4FA] text-[#1E4E8C] font-semibold"
                                        : "text-[#0B1F3A] hover:bg-[#F7F2EC]"
                                    }`}
                                  >
                                    <span className="break-words">{option}</span>
                                    {isSelected && (
                                      <Check
                                        className="w-4 h-4 shrink-0 text-[#1E4E8C]"
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Project Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#0B1F3A] mb-2"
                    >
                      Your Message <span className="text-[#1E4E8C]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your project requirements, business goals, or inquiry details..."
                      className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#0B1F3A] placeholder:text-[#42546E]/50 focus:outline-none focus:ring-2 focus:ring-[#1E4E8C]/20 transition-all resize-none ${
                        errors.message
                          ? "border-red-400 focus:border-red-500"
                          : "border-[#EADFD3] focus:border-[#1E4E8C]"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  {/* Primary WhatsApp Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-lg bg-[#1E4E8C] text-white text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      Send Message via WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
