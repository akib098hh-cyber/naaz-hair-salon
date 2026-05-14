import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import HaircutsGallery from "@/components/HaircutsGallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhatsAppButton from "@/components/WhatsAppButton";
import { useParallax } from "@/hooks/useParallax";

export default function App() {
  useParallax();

  return (
    <div className="min-h-screen" style={{ background: "#f5eadc" }}>
      <Navbar />
      <Hero />
      <Services />
      <HaircutsGallery />
      <Booking />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
