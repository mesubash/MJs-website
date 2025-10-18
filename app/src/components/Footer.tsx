import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    if (sectionId === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => scrollToSection("#contact");

  return (
    <footer className="bg-[#2C3E50] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3">
              <img src="/images/logo_plain.png" alt="MJS Logo" className="w-10 h-10 rounded-full border-2 border-white bg-white object-contain" />
              <div className="flex flex-col items-start">
                <span className="font-serif text-xl font-bold text-white" style={{fontFamily: 'Georgia, Times, serif'}}>MJs Solutions</span>
                <span className="text-xs md:text-sm font-medium italic tracking-wide mt-1 md:mt-0 md:ml-1 whitespace-nowrap" style={{letterSpacing: '0.08em', fontFamily: 'Satisfy, cursive', color: '#FF7F50'}}>
                  Ideas into Impact
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Navigation</h3>
            <nav className="space-y-3">
              <button
                onClick={() => scrollToSection("/")}
                className="block text-white/70 hover:text-white transition-colors text-sm"
                data-testid="footer-link-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("#about")}
                className="block text-white/70 hover:text-white transition-colors text-sm"
                data-testid="footer-link-about"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("#offering")}
                className="block text-white/70 hover:text-white transition-colors text-sm"
                data-testid="footer-link-offering"
              >
                Our Offering
              </button>
              <button
                onClick={scrollToContact}
                className="block text-white/70 hover:text-white transition-colors text-sm"
                data-testid="footer-link-contact"
              >
                Contact
              </button>
            </nav>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-white">Contact</h3>
            <div className="space-y-2 text-sm text-white/70">
              <p>416 887 5555</p>
              <p>123 address st.</p>
              <p>email@example.com</p>
              <p>yourwebsite.com</p>
            </div>
          </div>

          <div>
            <Button 
              onClick={scrollToContact} 
              variant="outline"
              className="w-full mb-6 border-white text-white hover:bg-white hover:text-[#2C3E50]" 
              data-testid="button-footer-contact"
            >
              Contact Us
            </Button>
            <div className="flex gap-3">
              <button
                className="w-10 h-10 rounded-full bg-white text-[#2C3E50] flex items-center justify-center hover-elevate"
                aria-label="Twitter"
                data-testid="button-twitter"
              >
                <Twitter size={18} />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-white text-[#2C3E50] flex items-center justify-center hover-elevate"
                aria-label="LinkedIn"
                data-testid="button-linkedin"
              >
                <Linkedin size={18} />
              </button>
              <button
                className="w-10 h-10 rounded-full bg-white text-[#2C3E50] flex items-center justify-center hover-elevate"
                aria-label="Instagram"
                data-testid="button-instagram"
              >
                <Instagram size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <p className="text-sm text-white/70 text-center" data-testid="text-copyright">
            Copyright MJs 2021
          </p>
        </div>
      </div>
    </footer>
  );
}
