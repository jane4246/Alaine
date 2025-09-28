import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Lock, Star } from "lucide-react";

interface TopicCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  isPurchased?: boolean;
  isExpired?: boolean;
  remainingTime?: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  onPurchase: (topicId: string) => void;
  onAccess: (topicId: string) => void;
}

export function TopicCard({
  id,
  title,
  description,
  price,
  thumbnail,
  isPurchased = false,
  isExpired = false,
  remainingTime,
  difficulty,
  onPurchase,
  onAccess,
}: TopicCardProps) {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-chart-2";
      case "Intermediate": return "bg-chart-3";
      case "Advanced": return "bg-destructive";
      default: return "bg-muted";
    }
  };

  return (
    <Card 
      className="overflow-hidden hover-elevate transition-all duration-200"
      data-testid={`card-topic-${id}`}
    >
      <div className="relative">
        <img 
          src={thumbnail} 
          alt={title}
          className="w-full h-48 object-cover"
          data-testid={`img-topic-thumbnail-${id}`}
        />
        <div className="absolute top-2 right-2">
          <Badge className={getDifficultyColor(difficulty)} data-testid={`badge-difficulty-${id}`}>
            {difficulty}
          </Badge>
        </div>
        {isPurchased && !isExpired && (
          <div className="absolute top-2 left-2">
            <Badge variant="default" className="bg-chart-2" data-testid={`badge-purchased-${id}`}>
              <Clock className="w-3 h-3 mr-1" />
              {remainingTime ? formatTime(remainingTime) : "Active"}
            </Badge>
          </div>
        )}
      </div>
      
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2" data-testid={`text-topic-title-${id}`}>
          {title}
          {!isPurchased && <Lock className="w-4 h-4 text-muted-foreground" />}
        </CardTitle>
        <CardDescription data-testid={`text-topic-description-${id}`}>
          {description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-chart-3 fill-current" />
            <span className="text-sm text-muted-foreground">Premium Content</span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold" data-testid={`text-price-${id}`}>
              {price} KSh
            </div>
            <div className="text-xs text-muted-foreground">1 hour access</div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter>
        {isPurchased && !isExpired ? (
          <Button 
            onClick={() => onAccess(id)} 
            className="w-full"
            data-testid={`button-access-${id}`}
          >
            Access Content
          </Button>
        ) : (
          <Button 
            onClick={() => onPurchase(id)} 
            className="w-full"
            disabled={isPurchased && isExpired}
            data-testid={`button-purchase-${id}`}
          >
            {isPurchased && isExpired ? "Expired - Purchase Again" : "Purchase Access"}
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}