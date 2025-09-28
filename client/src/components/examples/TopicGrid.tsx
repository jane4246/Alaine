import { TopicGrid } from '../TopicGrid';
import topicImage1 from '@assets/stock_images/topic_thumbnails_for_323051e8.jpg';
import topicImage2 from '@assets/stock_images/topic_thumbnails_for_3511e648.jpg';
import topicImage3 from '@assets/stock_images/topic_thumbnails_for_deeb0725.jpg';
import topicImage4 from '@assets/stock_images/topic_thumbnails_for_33025b66.jpg';
import topicImage5 from '@assets/stock_images/topic_thumbnails_for_f984aad1.jpg';
import topicImage6 from '@assets/stock_images/topic_thumbnails_for_edb308f7.jpg';

export default function TopicGridExample() {
  const topics = [
    {
      id: 'mathematics',
      title: 'Advanced Mathematics',
      description: 'Master calculus, algebra, and complex mathematical concepts',
      price: 200,
      thumbnail: topicImage1,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'physics',
      title: 'Physics Fundamentals',
      description: 'Explore mechanics, thermodynamics, and quantum physics',
      price: 200,
      thumbnail: topicImage2,
      difficulty: 'Intermediate' as const,
      isPurchased: true,
      remainingTime: 2400, // 40 minutes
    },
    {
      id: 'chemistry',
      title: 'Organic Chemistry',
      description: 'Learn molecular structures and chemical reactions',
      price: 200,
      thumbnail: topicImage3,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'biology',
      title: 'Cell Biology',
      description: 'Understand cellular processes and molecular biology',
      price: 200,
      thumbnail: topicImage4,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'statistics',
      title: 'Statistics & Probability',
      description: 'Data analysis, probability theory, and statistical methods',
      price: 200,
      thumbnail: topicImage5,
      difficulty: 'Beginner' as const,
    },
    {
      id: 'geometry',
      title: 'Advanced Geometry',
      description: 'Geometric proofs, trigonometry, and spatial reasoning',
      price: 200,
      thumbnail: topicImage6,
      difficulty: 'Intermediate' as const,
      isPurchased: true,
      isExpired: true,
    },
  ];

  return (
    <div className="p-6">
      <TopicGrid
        topics={topics}
        onPurchase={(id) => console.log('Purchase topic:', id)}
        onAccess={(id) => console.log('Access topic:', id)}
      />
    </div>
  );
}