import { useState } from "react";
import { Header } from "@/components/Header";
import { LandingHero } from "@/components/LandingHero";
import { TopicGrid } from "@/components/TopicGrid";
import { StatsSection } from "@/components/StatsSection";
import { MpesaPaymentModal } from "@/components/MpesaPaymentModal";
import { ThemeProvider } from "@/components/ThemeProvider";

// Mock data for topics //todo: remove mock functionality
import topicImage1 from '@assets/stock_images/topic_thumbnails_for_323051e8.jpg';
import topicImage2 from '@assets/stock_images/topic_thumbnails_for_3511e648.jpg';
import topicImage3 from '@assets/stock_images/topic_thumbnails_for_deeb0725.jpg';
import topicImage4 from '@assets/stock_images/topic_thumbnails_for_33025b66.jpg';
import topicImage5 from '@assets/stock_images/topic_thumbnails_for_f984aad1.jpg';
import topicImage6 from '@assets/stock_images/topic_thumbnails_for_edb308f7.jpg';
import topicImage7 from '@assets/stock_images/topic_thumbnails_for_4d459c8c.jpg';
import topicImage8 from '@assets/stock_images/topic_thumbnails_for_2d38d73b.jpg';

export default function Landing() {
  const [paymentModal, setPaymentModal] = useState<{
    isOpen: boolean;
    topicId: string;
    topicTitle: string;
    topicPrice: number;
  }>({
    isOpen: false,
    topicId: '',
    topicTitle: '',
    topicPrice: 0,
  });

  // Mock topics data //todo: remove mock functionality
  const topics = [
    {
      id: 'mathematics',
      title: 'Advanced Mathematics',
      description: 'Master calculus, algebra, and complex mathematical concepts with step-by-step solutions.',
      price: 200,
      thumbnail: topicImage1,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'physics',
      title: 'Physics Fundamentals',
      description: 'Explore mechanics, thermodynamics, electromagnetism, and quantum physics principles.',
      price: 200,
      thumbnail: topicImage2,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'chemistry',
      title: 'Organic Chemistry',
      description: 'Learn molecular structures, chemical reactions, and organic synthesis techniques.',
      price: 200,
      thumbnail: topicImage3,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'biology',
      title: 'Cell Biology',
      description: 'Understand cellular processes, molecular biology, and genetic mechanisms.',
      price: 200,
      thumbnail: topicImage4,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'statistics',
      title: 'Statistics & Probability',
      description: 'Master data analysis, probability theory, and statistical inference methods.',
      price: 200,
      thumbnail: topicImage5,
      difficulty: 'Beginner' as const,
    },
    {
      id: 'geometry',
      title: 'Advanced Geometry',
      description: 'Explore geometric proofs, trigonometry, and spatial reasoning concepts.',
      price: 200,
      thumbnail: topicImage6,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'calculus',
      title: 'Differential Calculus',
      description: 'Learn derivatives, limits, and their applications in real-world problems.',
      price: 200,
      thumbnail: topicImage7,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'algebra',
      title: 'Linear Algebra',
      description: 'Master matrices, vector spaces, and linear transformations.',
      price: 200,
      thumbnail: topicImage8,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'discrete',
      title: 'Discrete Mathematics',
      description: 'Study logic, set theory, combinatorics, and graph theory fundamentals.',
      price: 200,
      thumbnail: topicImage1,
      difficulty: 'Advanced' as const,
    },
    {
      id: 'numerical',
      title: 'Numerical Analysis',
      description: 'Learn computational methods for solving mathematical problems numerically.',
      price: 200,
      thumbnail: topicImage2,
      difficulty: 'Advanced' as const,
    },
  ];

  const handleLogin = () => {
    console.log('Login clicked'); //todo: remove mock functionality
    // Will redirect to /api/login in real implementation
  };

  const handlePurchase = (topicId: string) => {
    const topic = topics.find(t => t.id === topicId);
    if (topic) {
      setPaymentModal({
        isOpen: true,
        topicId: topic.id,
        topicTitle: topic.title,
        topicPrice: topic.price,
      });
    }
  };

  const handleAccess = (topicId: string) => {
    console.log('Access topic:', topicId); //todo: remove mock functionality
    // Will navigate to content viewer in real implementation
  };

  const handlePayment = (phoneNumber: string) => {
    console.log('M-Pesa payment initiated:', phoneNumber, paymentModal.topicId); //todo: remove mock functionality
    // Will handle real M-Pesa payment in backend
    setPaymentModal(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header
          isAuthenticated={false}
          onLogin={handleLogin}
          onLogout={() => {}}
        />
        
        <main>
          <LandingHero onGetStarted={handleLogin} />
          
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4" data-testid="text-topics-title">
                  Choose Your Learning Path
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Access premium educational content with secure, timed viewing. Each topic provides 
                  comprehensive materials for focused learning sessions.
                </p>
              </div>
              
              <TopicGrid
                topics={topics}
                onPurchase={handlePurchase}
                onAccess={handleAccess}
              />
            </div>
          </section>
          
          <StatsSection />
        </main>

        <MpesaPaymentModal
          isOpen={paymentModal.isOpen}
          onClose={() => setPaymentModal(prev => ({ ...prev, isOpen: false }))}
          topicTitle={paymentModal.topicTitle}
          topicPrice={paymentModal.topicPrice}
          onPayment={handlePayment}
        />
      </div>
    </ThemeProvider>
  );
}