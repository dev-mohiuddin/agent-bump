import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "@/components/home/navbar";
import FeaturesSection from "@/components/home/features";
import HeroSection from "@/components/home/hero";
import HowItWorksSection from "@/components/home/how-to-works";
import AboutSection from "@/components/home/about";
import TestimonialsSection from "@/components/home/testimonial";
import PricingSection from "@/components/home/pricing";
import ContactSection from "@/components/home/contact";
import FAQSection from "@/components/home/faq";
import FooterSection from "@/components/home/footer";

function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.authUser);

  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
}

export default Home;
