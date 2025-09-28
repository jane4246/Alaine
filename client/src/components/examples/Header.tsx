import { Header } from '../Header';

export default function HeaderExample() {
  const mockUser = {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    profileImageUrl: undefined, // Will show initials
  };

  return (
    <div>
      {/* Authenticated Header */}
      <Header
        user={mockUser}
        isAuthenticated={true}
        activeTopics={2}
        onLogin={() => console.log('Login clicked')}
        onLogout={() => console.log('Logout clicked')}
      />
      
      {/* Spacing for demonstration */}
      <div className="h-8" />
      
      {/* Non-authenticated Header */}
      <Header
        isAuthenticated={false}
        onLogin={() => console.log('Login clicked')}
        onLogout={() => console.log('Logout clicked')}
      />
    </div>
  );
}