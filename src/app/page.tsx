// Import landing page sections
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

// Main home page
export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-white">

      {/* Top navigation */}
      <Navbar />

      {/* Hero section */}
      <Hero />

      {/* Features section */}
      <Features />

      {/* Call to action section */}
      <CTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}