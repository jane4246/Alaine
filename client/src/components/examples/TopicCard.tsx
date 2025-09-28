import { TopicCard } from '../TopicCard';
import topicImage from '@assets/stock_images/topic_thumbnails_for_323051e8.jpg';

export default function TopicCardExample() {
  return (
    <div className="w-80">
      <TopicCard
        id="mathematics"
        title="Advanced Mathematics"
        description="Master calculus, algebra, and complex mathematical concepts with comprehensive examples and practice problems."
        price={200}
        thumbnail={topicImage}
        difficulty="Advanced"
        onPurchase={(id) => console.log('Purchase topic:', id)}
        onAccess={(id) => console.log('Access topic:', id)}
      />
    </div>
  );
}