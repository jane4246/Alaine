import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Clock, Shield, Eye, AlertTriangle } from "lucide-react";

interface SecureContentViewerProps {
  topicId: string;
  title: string;
  content: string;
  expiresAt: Date;
  onExpire: () => void;
  userWatermark: string;
}

export function SecureContentViewer({
  topicId,
  title,
  content,
  expiresAt,
  onExpire,
  userWatermark,
}: SecureContentViewerProps) {
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isExpired, setIsExpired] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Security measures to prevent copying
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent common copy shortcuts
      if (
        (e.ctrlKey || e.metaKey) && 
        (e.key === 'c' || e.key === 'a' || e.key === 's' || e.key === 'p')
      ) {
        e.preventDefault();
        return false;
      }
      
      // Prevent F12, Ctrl+Shift+I, Ctrl+U
      if (
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') ||
        ((e.ctrlKey || e.metaKey) && e.key === 'u')
      ) {
        e.preventDefault();
        return false;
      }
    };

    const handleSelectStart = (e: Event) => {
      e.preventDefault();
      return false;
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
      return false;
    };

    // Add security event listeners
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);

    // Print screen detection (limited effectiveness)
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'PrintScreen') {
        alert('Screenshots are not allowed for this protected content.');
      }
    };
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Timer countdown
  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = expiresAt.getTime();
      const remaining = Math.max(0, Math.floor((expiry - now) / 1000));
      
      setTimeRemaining(remaining);
      
      if (remaining === 0 && !isExpired) {
        setIsExpired(true);
        onExpire();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, onExpire, isExpired]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isExpired) {
    return (
      <div className="container mx-auto p-6" data-testid="content-expired">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Your access to this content has expired. Please purchase again to continue viewing.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl" data-testid={`content-viewer-${topicId}`}>
      {/* Security Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">Protected Content</span>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="flex items-center gap-1" data-testid="timer-display">
              <Clock className="h-3 w-3" />
              {formatTime(timeRemaining)}
            </Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Eye className="h-3 w-3" />
              Viewing Mode
            </Badge>
          </div>
        </div>
        
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            This content is protected. Copying, downloading, or screenshot attempts are monitored and disabled.
          </AlertDescription>
        </Alert>
      </div>

      {/* Content Display */}
      <Card className="relative overflow-hidden">
        <CardHeader>
          <CardTitle data-testid={`text-content-title-${topicId}`}>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div 
            ref={contentRef}
            className="prose prose-slate dark:prose-invert max-w-none select-none"
            style={{
              userSelect: 'none',
              WebkitUserSelect: 'none',
              MozUserSelect: 'none',
              msUserSelect: 'none',
              WebkitTouchCallout: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
            data-testid={`text-content-body-${topicId}`}
          >
            {content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </div>
        </CardContent>
        
        {/* Watermark overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-5 select-none"
          style={{
            background: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 100px,
              rgba(0,0,0,0.1) 100px,
              rgba(0,0,0,0.1) 200px
            )`,
            fontSize: '12px',
            fontWeight: 'bold',
            color: 'currentColor',
            overflow: 'hidden',
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center transform rotate-45">
            <div className="text-center whitespace-nowrap" data-testid="watermark">
              {userWatermark} • {userWatermark} • {userWatermark}
            </div>
          </div>
        </div>
      </Card>
      
      {/* Warning when time is low */}
      {timeRemaining <= 300 && timeRemaining > 0 && (
        <Alert className="mt-4" variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Warning: Less than 5 minutes remaining! Your access will expire soon.
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}