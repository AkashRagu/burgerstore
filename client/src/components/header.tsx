import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Utensils } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navigationItems = [
    { label: "Home", href: "home" },
    { label: "Menu", href: "menu" },
    { label: "About", href: "about" },
    { label: "Contact", href: "contact" },
  ];

  return (
    <header className="bg-card shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Utensils className="text-primary text-2xl" />
            <h1 className="text-2xl font-bold text-primary">Burger Palace</h1>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-foreground hover:text-primary transition-colors font-medium"
                data-testid={`nav-link-${item.href}`}
              >
                {item.label}
              </button>
            ))}
            <Button 
              className="cta-button text-primary-foreground px-6 py-2 rounded-full font-semibold"
              data-testid="button-order-now"
            >
              Order Now
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="text-xl" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navigationItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="text-foreground hover:text-primary transition-colors font-medium text-left py-2"
                    data-testid={`mobile-nav-link-${item.href}`}
                  >
                    {item.label}
                  </button>
                ))}
                <Button 
                  className="cta-button text-primary-foreground px-6 py-2 rounded-full font-semibold mt-4"
                  data-testid="button-mobile-order-now"
                >
                  Order Now
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
