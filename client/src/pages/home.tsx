import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import FeaturedItems from "@/components/featured-items";
import MenuSection from "@/components/menu-section";
import AboutSection from "@/components/about-section";
import LocationSection from "@/components/location-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturedItems />
        <MenuSection />
        <AboutSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
