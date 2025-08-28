import { Button } from "@/components/ui/button";
import { Utensils, MapPin } from "lucide-react";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative h-screen flex items-center justify-center hero-section"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="text-center text-white z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Crafted to <span className="text-secondary">Perfection</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
          Experience the ultimate burger journey with our premium ingredients and signature recipes
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            className="cta-button text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold"
            onClick={() => scrollToSection('menu')}
            data-testid="button-order-online"
          >
            <Utensils className="mr-2 h-5 w-5" />
            Order Online
          </Button>
          <Button 
            variant="outline"
            className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-foreground transition-all"
            onClick={() => scrollToSection('contact')}
            data-testid="button-find-location"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Find Location
          </Button>
        </div>
      </div>
    </section>
  );
}
