import React, { useEffect } from "react";

// Layout
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

// Sections
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Services from "./components/sections/Services";
import EventGallery from "./components/sections/EventGallery";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import EnhancedContent from "./components/sections/EnhancedContent";
import ContactSection from "./components/sections/ContactSection";

// UI
import WhatsAppButton from "./components/ui/WhatsAppButton";

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -80px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section");

    sections.forEach((section) => {
      section.classList.add("reveal-up");
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="
        min-h-screen
        w-full
        overflow-x-hidden
        bg-black
        text-white
        selection:bg-yellow-500
        selection:text-black
      "
    >
      <Header />

      <main className="w-full overflow-x-hidden">
        <Hero />
        <About />
        <Services />
        <EventGallery />
        <WhyChooseUs />
        <EnhancedContent />
        <ContactSection />
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}

export default App;