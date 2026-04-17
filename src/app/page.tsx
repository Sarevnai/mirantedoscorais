import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

const SocialProof = dynamic(() => import("@/components/SocialProof"));
const Comparison = dynamic(() => import("@/components/Comparison"));
const Features = dynamic(() => import("@/components/Features"));
const HowItWorks = dynamic(() => import("@/components/HowItWorks"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const TargetCustomers = dynamic(() => import("@/components/TargetCustomers"));
const AmenitiesGallery = dynamic(() => import("@/components/AmenitiesGallery"));
const FloorPlans = dynamic(() => import("@/components/FloorPlans"));
const FinalCTA = dynamic(() => import("@/components/FinalCTA"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Footer = dynamic(() => import("@/components/Footer"));
const WhatsAppFloat = dynamic(() => import("@/components/WhatsAppFloat"));

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Comparison />
        <Features />
        <HowItWorks />
        <Testimonials />
        <TargetCustomers />
        <AmenitiesGallery />
        <FloorPlans />
        <FinalCTA />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
