import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import codingImage from "@assets/Coding_workspace_detail_shot_c16499c8.png";
import techImage from "@assets/Technology_abstract_background_c286f84c.png";
import workspaceImage from "@assets/Development_workspace_environment_3a9343bb.png";

export default function Portfolio() {
  const projects = [
    {
      title: "Enterprise Resource Planning System",
      description: "Custom ERP solution for a manufacturing company, streamlining operations across 5 departments and reducing processing time by 60%.",
      image: techImage,
      tags: ["React", "Node.js", "PostgreSQL", "AWS"],
    },
    {
      title: "Smart Home IoT Platform",
      description: "Connected device management system serving 10,000+ users with real-time monitoring and automated control features.",
      image: codingImage,
      tags: ["IoT", "Python", "MongoDB", "MQTT"],
    },
    {
      title: "Healthcare Management Portal",
      description: "HIPAA-compliant patient management system with appointment scheduling, electronic health records, and telemedicine capabilities.",
      image: workspaceImage,
      tags: ["Vue.js", "Django", "Redis", "Docker"],
    },
  ];

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-portfolio-title">
            Proven Track Record of Success
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've delivered transformative solutions across various industries, helping businesses achieve their digital goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="hover-elevate overflow-hidden" data-testid={`card-project-${index}`}>
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed mb-4">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
