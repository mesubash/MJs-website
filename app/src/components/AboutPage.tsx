import { Button } from "@/components/ui/button";
import aboutImage from "@assets/Development_workspace_environment_3a9343bb.png";

export default function AboutPage() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-24 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-about-title">
            Software to empower your team
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-about-subtitle">
              Our Mission: Driving Digital Transformation
            </h3>
            <p className="text-lg text-muted-foreground mb-4" data-testid="text-about-description">
              At MJS Solutions, we're more than just a software company—we're your technology partner in innovation. Founded with a vision to democratize enterprise-grade technology, we help businesses of all sizes harness the power of modern software solutions.
            </p>
            <p className="text-base text-muted-foreground">
              Our team of expert developers, designers, and consultants work collaboratively to deliver solutions that are not just technically excellent, but truly transformative for your business.
            </p>
          </div>

          <div className="relative rounded-lg overflow-hidden mb-12">
            <img
              src={aboutImage}
              alt="About MJS Solutions"
              className="w-full h-96 object-cover"
              data-testid="image-about"
            />
          </div>

          <div className="bg-card rounded-lg p-12 text-center">
            <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-about-cta-title">
              Why Choose MJS Solutions?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left">
              <div>
                <h4 className="font-semibold text-lg mb-2">Innovation First</h4>
                <p className="text-sm text-muted-foreground">
                  We leverage the latest technologies and methodologies to keep you ahead of the curve.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Client-Centric</h4>
                <p className="text-sm text-muted-foreground">
                  Your success is our success. We build solutions tailored to your unique needs.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Quality Assured</h4>
                <p className="text-sm text-muted-foreground">
                  Rigorous testing and quality control ensure robust, reliable software delivery.
                </p>
              </div>
            </div>
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
              data-testid="button-about-contact"
            >
              Start Your Project Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
