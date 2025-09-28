import { useState } from "react";
import { Header } from "@/components/Header";
import { TopicGrid } from "@/components/TopicGrid";
import { MpesaPaymentModal } from "@/components/MpesaPaymentModal";
import { SecureContentViewer } from "@/components/SecureContentViewer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

// Mock data //todo: remove mock functionality
import topicImage1 from '@assets/stock_images/topic_thumbnails_for_323051e8.jpg';
import topicImage2 from '@assets/stock_images/topic_thumbnails_for_3511e648.jpg';
import topicImage3 from '@assets/stock_images/topic_thumbnails_for_deeb0725.jpg';

export default function Home() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'content'>('dashboard');
  const [selectedTopic, setSelectedTopic] = useState<any>(null);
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

  // Mock user data //todo: remove mock functionality
  const mockUser = {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
  };

  // Mock purchased topics //todo: remove mock functionality
  const topics = [
    {
      id: 'mathematics',
      title: 'Advanced Mathematics',
      description: 'Master calculus, algebra, and complex mathematical concepts',
      price: 200,
      thumbnail: topicImage1,
      difficulty: 'Advanced' as const,
      isPurchased: true,
      remainingTime: 2400, // 40 minutes
    },
    {
      id: 'physics',
      title: 'Physics Fundamentals',
      description: 'Explore mechanics, thermodynamics, and quantum physics',
      price: 200,
      thumbnail: topicImage2,
      difficulty: 'Intermediate' as const,
    },
    {
      id: 'chemistry',
      title: 'Organic Chemistry',
      description: 'Learn molecular structures and chemical reactions',
      price: 200,
      thumbnail: topicImage3,
      difficulty: 'Advanced' as const,
      isPurchased: true,
      isExpired: true,
    },
  ];

  const sampleContent = `Advanced Mathematics - Calculus Fundamentals

Welcome to this comprehensive lesson on calculus fundamentals. This session covers essential concepts that form the foundation of mathematical analysis.

Introduction to Limits
The concept of limits is fundamental to calculus. A limit describes the behavior of a function as its input approaches a particular value.

Definition: The limit of f(x) as x approaches a is L if we can make f(x) arbitrarily close to L by making x sufficiently close to a.

Key Properties of Limits:
• Limit of a sum equals sum of limits
• Limit of a product equals product of limits
• Limit of a quotient equals quotient of limits (when denominator ≠ 0)

Derivatives and Their Applications
The derivative represents the instantaneous rate of change of a function. It's defined as the limit of the difference quotient as the increment approaches zero.

f'(x) = lim[h→0] [f(x+h) - f(x)]/h

Common Derivative Rules:
• Power Rule: d/dx[x^n] = n·x^(n-1)
• Product Rule: d/dx[f(x)g(x)] = f'(x)g(x) + f(x)g'(x)
• Chain Rule: d/dx[f(g(x))] = f'(g(x))·g'(x)

Practical Applications
Derivatives are used extensively in:
- Optimization problems
- Related rates
- Motion analysis
- Economics and business applications

Practice Problems
1. Find the derivative of f(x) = 3x² + 2x - 5
2. Use the chain rule to differentiate h(x) = sin(2x + 1)
3. Find the critical points of g(x) = x³ - 6x² + 9x + 2

Remember: Understanding these fundamental concepts is crucial for success in advanced mathematics. Take time to practice each concept thoroughly.`;

  const handleLogout = () => {
    console.log('Logout clicked'); //todo: remove mock functionality
    // Will redirect to /api/logout in real implementation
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
    const topic = topics.find(t => t.id === topicId);
    if (topic && topic.isPurchased && !topic.isExpired) {
      setSelectedTopic(topic);
      setCurrentView('content');
    }
  };

  const handlePayment = (phoneNumber: string) => {
    console.log('M-Pesa payment initiated:', phoneNumber, paymentModal.topicId); //todo: remove mock functionality
    // Will handle real M-Pesa payment in backend
    setPaymentModal(prev => ({ ...prev, isOpen: false }));
  };

  const handleContentExpire = () => {
    console.log('Content access expired'); //todo: remove mock functionality
    setCurrentView('dashboard');
    setSelectedTopic(null);
  };

  const activeTopics = topics.filter(t => t.isPurchased && !t.isExpired).length;

  if (currentView === 'content' && selectedTopic) {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-background">
          <Header
            user={mockUser}
            isAuthenticated={true}
            activeTopics={activeTopics}
            onLogin={() => {}}
            onLogout={handleLogout}
          />
          
          <div className="container mx-auto px-4 py-6">
            <Button 
              variant="ghost" 
              onClick={() => setCurrentView('dashboard')}
              className="mb-4"
              data-testid="button-back-to-dashboard"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>

          <SecureContentViewer
            topicId={selectedTopic.id}
            title={selectedTopic.title}
            content={sampleContent}
            expiresAt={new Date(Date.now() + (selectedTopic.remainingTime || 3600) * 1000)}
            onExpire={handleContentExpire}
            userWatermark={mockUser.email}
          />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header
          user={mockUser}
          isAuthenticated={true}
          activeTopics={activeTopics}
          onLogin={() => {}}
          onLogout={handleLogout}
        />
        
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" data-testid="text-welcome-title">
              Welcome back, {mockUser.name}!
            </h1>
            <p className="text-muted-foreground">
              Continue your learning journey with our premium educational content.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6" data-testid="text-your-topics">
              Your Topics
            </h2>
            <TopicGrid
              topics={topics}
              onPurchase={handlePurchase}
              onAccess={handleAccess}
            />
          </div>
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