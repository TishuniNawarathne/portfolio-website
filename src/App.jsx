import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";

/**
 * App Component
 * Root router and shared layout shell for N. Nilupul Dissanayaka's
 * personal portfolio website (Home, About, Services, and Contact pages).
 */
export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-white text-[#0B1F3A]">
        {/* Persistent Top Navigation */}
        <Navbar />

        {/* Active Page Content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Redirect any unknown path back to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Persistent Executive Footer */}
        <Footer />

        {/* Floating Bottom-Right WhatsApp Shortcut */}
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  );
}
