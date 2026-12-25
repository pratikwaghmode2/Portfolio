import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Blog from "@/components/Blog";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative dot-pattern">
      {/* Background ambient accent */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-brand-cyan/5 to-transparent pointer-events-none z-0" />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Experience & Education Section */}
        <Experience />

        {/* Projects Section (Dynamic SQL Filter & Project Cards Grid) */}
        <Projects />

        {/* Certifications Section */}
        <Certifications />

        {/* Achievements Section */}
        <Achievements />

        {/* Career Updates / Stories Section */}
        <Blog />

        {/* Skills & Contact Section */}
        <ContactForm />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
