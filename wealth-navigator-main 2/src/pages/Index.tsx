import Navbar from "@/components/Navbar";
import HeroContent from "@/components/HeroContent";
import FeaturesGrid from "@/components/FeaturesGrid";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectsSection from "@/components/ProjectsSection";
import WhyUsSection from "@/components/WhyUsSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative bg-background min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-left-top origin-top-left scale-150 pointer-events-none"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260207_050933_33e2620d-09cd-43a2-80ef-4cdbb42f4194.mp4" type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-background/60" />

        <Navbar />
        <HeroContent />
        <FeaturesGrid />
      </section>

      {/* Remaining Sections */}
      <ServicesSection />
      <ProcessSection />
      <ProjectsSection />
      <WhyUsSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
