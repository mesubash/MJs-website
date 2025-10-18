import { Button } from "@/components/ui/button";
import heroImage from "@assets/Team_collaboration_hero_image_839a9369.png";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
          Innovative Excellence in Software Development
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Empowering businesses through cutting-edge technology solutions
        </p>
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          We transform ideas into powerful software products. From custom applications to enterprise solutions, we deliver innovation that drives growth.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("#offering")}
            className="min-w-[160px] bg-white text-[#2C3E50] hover:bg-white/90"
            data-testid="button-explore-services"
          >
            Our Services
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#contact")}
            className="min-w-[160px] bg-transparent backdrop-blur-sm border-white text-white hover:bg-white hover:text-[#2C3E50]"
            data-testid="button-get-started"
          >
            Start Your Project
          </Button>
        </div>
      </div>
    </section>
  );
}
