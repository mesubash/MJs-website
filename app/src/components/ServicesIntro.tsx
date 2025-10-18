import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Cloud, Smartphone, Cpu, Headphones } from "lucide-react";

export default function ServicesIntro() {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored solutions built from the ground up. We transform your unique business requirements into powerful, scalable applications using modern technology stacks.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions & DevOps",
      description: "Seamless cloud migration and infrastructure management. We help you leverage AWS, Azure, and GCP to build resilient, scalable systems that grow with your business.",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences. From iOS to Android, we build apps that users love.",
    },
    {
      icon: Cpu,
      title: "IoT & Embedded Systems",
      description: "Connect your physical products to the digital world. Our IoT solutions enable smart devices, real-time monitoring, and data-driven automation.",
    },
    {
      icon: Headphones,
      title: "24/7 Technical Support",
      description: "Round-the-clock support that goes beyond deployment. Our dedicated team ensures your systems run smoothly with proactive monitoring and rapid issue resolution.",
    },
  ];

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-services-title">
            Discover our software solutions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.slice(0, 3).map((service, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-[#2C3E50]/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-[#2C3E50]" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
          {services.slice(3).map((service, index) => (
            <Card key={index + 3} className="hover-elevate" data-testid={`card-service-${index + 3}`}>
              <CardHeader>
                <div className="w-12 h-12 rounded-md bg-[#2C3E50]/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-[#2C3E50]" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            onClick={scrollToContact} 
            className="bg-[#2C3E50] text-white hover:bg-[#34495E]"
            data-testid="button-discover-more"
          >
            Discover More
          </Button>
        </div>
      </div>
    </section>
  );
}
