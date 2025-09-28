import { TopicCard } from "./TopicCard";

export interface Topic {
  id: string;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  isPurchased?: boolean;
  isExpired?: boolean;
  remainingTime?: number;
}

interface TopicGridProps {
  topics: Topic[];
  onPurchase: (topicId: string) => void;
  onAccess: (topicId: string) => void;
}

export function TopicGrid({ topics, onPurchase, onAccess }: TopicGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-topics">
      {topics.map((topic) => (
        <TopicCard
          key={topic.id}
          {...topic}
          onPurchase={onPurchase}
          onAccess={onAccess}
        />
      ))}
    </div>
  );
}