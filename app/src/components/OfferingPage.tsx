import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import productEngImage from "@assets/Technology_abstract_background_c286f84c.png";
import iotImage from "@assets/Development_workspace_environment_3a9343bb.png";
import helpdeskImage from "@assets/Coding_workspace_detail_shot_c16499c8.png";

export default function OfferingPage() {
  const offerings = [
    {
      title: "Product Engineering",
      description: "Transform your vision into reality with our end-to-end product development services. We use agile methodologies and cutting-edge technologies to build robust, scalable solutions that align perfectly with your business objectives.",
      image: productEngImage,
      imagePosition: "right" as const,
    },
    {
      title: "Internet of Things (IoT)",
      description: "Unlock the power of connected devices with our IoT expertise. From smart sensors to comprehensive IoT platforms, we design and implement solutions that provide real-time insights and automation for your business.",
      image: iotImage,
      imagePosition: "left" as const,
    },
    {
      title: "Enterprise Support Services",
      description: "Your success is our priority. Our dedicated support team provides 24/7 assistance, proactive monitoring, and rapid issue resolution to ensure your systems operate at peak performance around the clock.",
      image: helpdeskImage,
      imagePosition: "right" as const,
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="offering" className="py-24 bg-background scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6" data-testid="text-offering-title">
            Discover our software solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-offering-subtitle">
            MJS Solutions is a forward-thinking tech startup based in Kageshwori Manohara, delivering innovative software solutions that empower businesses to thrive in the digital age.
          </p>
        </div>

        <div className="space-y-16">
          {offerings.map((offering, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${
                offering.imagePosition === "left" ? "md:flex-row-reverse" : ""
              }`}
              data-testid={`section-offering-${index}`}
            >
              <div className={offering.imagePosition === "left" ? "md:order-2" : ""}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-2xl">{offering.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base leading-relaxed mb-4">
                      {offering.description}
                    </CardDescription>
                    <Button
                      variant="default"
                      onClick={scrollToContact}
                      className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
                      data-testid={`button-contact-${index}`}
                    >
                      Contact Us
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <div className={offering.imagePosition === "left" ? "md:order-1" : ""}>
                <div className="rounded-lg overflow-hidden">
                  <img
                    src={offering.image}
                    alt={offering.title}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-card rounded-lg p-12 text-center">
          <h3 className="font-serif text-3xl md:text-4xl font-bold mb-6" data-testid="text-offering-cta">
            Software for real life
          </h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover innovative software products to enhance your business and improve efficiencies.
          </p>
          <Button 
            size="lg" 
            onClick={scrollToContact}
            className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
            data-testid="button-offering-contact"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
}
