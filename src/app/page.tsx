import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ClientsMarquee from "@/components/ClientsMarquee";
import MetricsSection from "@/components/MetricsSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import HorizontalShowcase from "@/components/HorizontalShowcase";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactFooter from "@/components/ContactFooter";
import CustomCursor from "@/components/CustomCursor";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-white selection:text-black overflow-x-clip cursor-default">
      {/* Custom Mouse Cursor & Project Hover Follower */}
      <CustomCursor />

      {/* Floating Header */}
      <Header />

      {/* Main Sections */}
      <main className="w-full flex flex-col">
        <HeroSection />
        <ClientsMarquee />
        <MetricsSection />
        <ServicesSection />
        <ProjectsGrid />
        <HorizontalShowcase />
        <AboutSection />
        <TestimonialsSection />
        <ContactFooter />
      </main>

      {/* Floating Scroll To Top Button */}
      <ScrollToTop />
    </div>
  );
}
