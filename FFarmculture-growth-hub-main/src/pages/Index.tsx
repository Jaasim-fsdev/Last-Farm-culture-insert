import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Infrastructure from "@/components/Infrastructure";
import GlobalPresence from "@/components/GlobalPresence";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// FARMCULTURE landing page — main entry
const Index = () => (
  <div className="min-h-screen">
    <Navbar />
    <Hero />
    <Features />
    <About />
    <Products />
    <Testimonials />
    <Infrastructure />
    <GlobalPresence />
    <Contact />
    <Footer />
    <WhatsAppButton />
  </div>
);

export default Index;
