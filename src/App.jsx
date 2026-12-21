import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ContactPage from "./pages/ContactPage";

/**
 * ScrollToTop Helper
 * Resets scroll position to the top of the viewport on every route change.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

/**
 * App Component
 * Root router and persistent layout shell for N. Nilupul Dissanayaka's
 * executive portfolio website:
 * - /                : Home Page (Executive Hero, Companies, Founder's Vision, Ventures)
 * - /about           : Executive Biography, Career Timeline & Academic Background
 * - /services        : All Companies & Services Directory with Category Filtering
 * - /services/:slug  : Dedicated Individual Company & Service Detail Page
 * - /company/:slug   : Alias route for Individual Company & Service Detail Page
 * - /contact         : Kandy Office Info & WhatsApp-Powered Inquiry Form
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
        {/* Persistent Executive Top Navigation */}
        <Navbar />

        {/* Active Route View */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/company/:slug" element={<ServiceDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Redirect unknown paths safely back to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Persistent Executive Footer */}
        <Footer />

        {/* Floating Bottom-Right WhatsApp Quick Shortcut */}
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
