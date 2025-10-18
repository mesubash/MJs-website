import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import maleDevImage from "@assets/Male_developer_team_member_ef417953.png";
import femaleDevImage from "@assets/Female_developer_team_member_2c0bd8ef.png";
import seniorDevImage from "@assets/Senior_developer_team_member_2cf6e251.png";

export default function Team() {
  const teamMembers = [
    {
      name: "John Smith",
      role: "Lead Developer",
      image: maleDevImage,
      bio: "10+ years crafting scalable enterprise applications. Specializes in cloud architecture and microservices design.",
    },
    {
      name: "Jane Doe",
      role: "UX/UI Designer",
      image: femaleDevImage,
      bio: "Award-winning designer passionate about creating intuitive interfaces that users love. Expert in design systems and accessibility.",
    },
    {
      name: "Mukhuldev Tudu",
      role: "Tech Lead & Co-Founder",
      image: seniorDevImage,
      bio: "Visionary technologist with expertise in AI/ML and distributed systems. Leading innovation at MJS Solutions.",
    },
  ];

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4" data-testid="text-team-title">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Talented professionals dedicated to delivering exceptional software solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="text-center hover-elevate" data-testid={`card-team-${index}`}>
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={member.image} alt={member.name} />
                    <AvatarFallback>{member.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-xl">{member.name}</CardTitle>
                <CardDescription className="text-sm font-medium text-primary">
                  {member.role}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
