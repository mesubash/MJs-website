import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";

export default function AboutCTA() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const achievements = [
    "50+ Projects Delivered",
    "15+ Enterprise Clients",
    "98% Client Satisfaction",
    "24/7 Support Available",
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-about-cta-title">
            Leading Software Innovation in Kageshwori Manohara
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            We're a dynamic tech startup passionate about building enterprise-grade software solutions that drive real business value. Our team combines deep technical expertise with a commitment to excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="flex items-center justify-center gap-2 p-4 bg-card rounded-lg">
              <CheckCircle className="w-5 h-5 text-[#2C3E50] flex-shrink-0" />
              <span className="text-sm font-medium">{achievement}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
            data-testid="button-learn-more"
          >
            Partner With Us
          </Button>
        </div>
      </div>
    </section>
  );
}
