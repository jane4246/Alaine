import { Card, CardContent } from "@/components/ui/card";
import { Users, BookOpen, Clock, Shield } from "lucide-react";

interface StatsData {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

export function StatsSection() {
  const stats: StatsData[] = [
    {
      label: "Active Students",
      value: "2,500+",
      icon: Users,
      description: "Learning with us daily",
    },
    {
      label: "Premium Topics",
      value: "10",
      icon: BookOpen,
      description: "High-quality subjects",
    },
    {
      label: "Content Protection",
      value: "100%",
      icon: Shield,
      description: "Secure viewing experience",
    },
    {
      label: "Access Duration",
      value: "1 Hour",
      icon: Clock,
      description: "Per topic purchase",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-stats-title">
            Trusted by Students Everywhere
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our secure learning platform provides premium educational content with advanced protection features.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover-elevate" data-testid={`card-stat-${index}`}>
              <CardContent className="p-6">
                <stat.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold mb-2" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="font-medium mb-1" data-testid={`text-stat-label-${index}`}>
                  {stat.label}
                </div>
                <div className="text-sm text-muted-foreground" data-testid={`text-stat-description-${index}`}>
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}