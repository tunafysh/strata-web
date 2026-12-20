import FeaturesSection from "@/components/layout/features-section";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/layout/hero-section";
import Navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <Footer />
    </div>
  );
}
