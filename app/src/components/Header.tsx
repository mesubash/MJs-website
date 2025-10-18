import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Our Offering", href: "#offering" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      let found = 0;
      navLinks.forEach((nav, idx) => {
        if (nav.href.startsWith('#')) {
          const section = document.querySelector(nav.href);
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 80 && rect.bottom > 80) {
              found = idx;
            }
          }
        } else if (nav.href === '/' && window.location.pathname === '/') {
          found = idx;
        }
      });
      setActiveIndex(found);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navLinks]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#2C3E50]/95 backdrop-blur-md border-b border-white/10" : "bg-[#2C3E50]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer" data-testid="link-home">
              <img src="/images/logo_white_in_black.png" alt="MJS Logo" className="w-12 h-12 rounded-full border-2 border-white bg-white object-contain" />
              <div className="flex flex-col items-start">
                <span className="font-serif text-xl font-bold text-white" style={{fontFamily: 'Georgia, Times, serif'}}>MJs Solutions</span>
                <span className="text-xs md:text-sm font-medium italic tracking-wide mt-1 md:mt-0 md:ml-1 whitespace-nowrap" style={{letterSpacing: '0.08em', fontFamily: 'Satisfy, cursive', color: '#FF7F50'}}>
                  Ideas into Impact
                </span>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, idx) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="relative text-white/80 hover:text-white transition-colors text-sm font-medium px-3 py-2 group"
                data-testid={`link-${link.name.toLowerCase().replace(' ', '-')}`}
              >
                {link.name}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-0.5 rounded bg-white transition-all duration-300
                    ${activeIndex === idx ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
                    group-hover:scale-x-100 group-hover:opacity-100`
                  }
                  style={{ transformOrigin: 'left' }}
                />
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection("#contact")}
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#2C3E50]"
              data-testid="button-contact-header"
            >
              Contact Us
            </Button>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4 border-t border-white/10 pt-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-white/80 hover:text-white transition-colors text-sm font-medium text-left"
                data-testid={`mobile-link-${link.name.toLowerCase().replace(" ", "-")}`}
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("#contact")}
              variant="outline"
              className="w-full border-white text-white hover:bg-white hover:text-[#2C3E50]"
              data-testid="button-contact-mobile"
            >
              Contact Us
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
