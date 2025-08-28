import { Utensils, MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYelp } from "react-icons/fa";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { label: "Home", href: "home" },
    { label: "Menu", href: "menu" },
    { label: "About", href: "about" },
    { label: "Contact", href: "contact" },
    { label: "Catering", href: "#" },
  ];

  const socialLinks = [
    { Icon: FaFacebookF, href: "#", label: "Facebook" },
    { Icon: FaInstagram, href: "#", label: "Instagram" },
    { Icon: FaTwitter, href: "#", label: "Twitter" },
    { Icon: FaYelp, href: "#", label: "Yelp" },
  ];

  return (
    <footer className="bg-foreground text-card py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Utensils className="text-primary text-2xl" />
                <h3 className="text-2xl font-bold text-card">Burger Palace</h3>
              </div>
              <p className="text-gray-300 mb-6 max-w-md">
                Crafting the perfect burger experience since 2010. Come taste the difference 
                that passion and quality ingredients make.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a 
                    key={label}
                    href={href} 
                    className="text-gray-300 hover:text-primary transition-colors"
                    data-testid={`link-social-${label.toLowerCase()}`}
                  >
                    <Icon className="text-xl" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-card">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('#') ? (
                      <a 
                        href={link.href} 
                        className="text-gray-300 hover:text-primary transition-colors"
                        data-testid={`footer-link-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="text-gray-300 hover:text-primary transition-colors"
                        data-testid={`footer-link-${link.label.toLowerCase()}`}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-card">Contact Info</h4>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center space-x-2">
                  <MapPin className="text-primary h-4 w-4" />
                  <span className="text-sm" data-testid="footer-address">123 Burger St, Downtown CA</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="text-primary h-4 w-4" />
                  <span className="text-sm" data-testid="footer-phone">(555) 123-BURGER</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="text-primary h-4 w-4" />
                  <span className="text-sm" data-testid="footer-email">hello@burgerpalace.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-300">
              &copy; 2024 Burger Palace. All rights reserved. | 
              <a href="#" className="text-primary hover:underline ml-1" data-testid="link-privacy">Privacy Policy</a> | 
              <a href="#" className="text-primary hover:underline ml-1" data-testid="link-terms">Terms of Service</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
