import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./ThemeToggle";
import { GraduationCap, LogOut, User, Wallet, Clock } from "lucide-react";

interface HeaderProps {
  user?: {
    name: string;
    email: string;
    profileImageUrl?: string;
  };
  isAuthenticated: boolean;
  activeTopics?: number;
  onLogin: () => void;
  onLogout: () => void;
}

export function Header({ 
  user, 
  isAuthenticated, 
  activeTopics = 0,
  onLogin, 
  onLogout 
}: HeaderProps) {
  const initials = user ? 
    user.name.split(' ').map(n => n[0]).join('').toUpperCase() : 
    '';

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2" data-testid="brand-logo">
          <GraduationCap className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-xl font-bold">EduSecure</h1>
            <p className="text-xs text-muted-foreground">Premium Learning Platform</p>
          </div>
        </div>

        {/* Center - Active Topics (when authenticated) */}
        {isAuthenticated && activeTopics > 0 && (
          <div className="hidden md:flex items-center gap-2">
            <Badge variant="secondary" className="flex items-center gap-1" data-testid="badge-active-topics">
              <Clock className="h-3 w-3" />
              {activeTopics} Active Topic{activeTopics !== 1 ? 's' : ''}
            </Badge>
          </div>
        )}

        {/* Right Side - User Actions */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="relative h-10 w-10 rounded-full"
                  data-testid="button-user-menu"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.profileImageUrl} alt={user.name} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center gap-2 p-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.profileImageUrl} alt={user.name} />
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none" data-testid="text-user-name">
                      {user.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground" data-testid="text-user-email">
                      {user.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem data-testid="menu-profile">
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem data-testid="menu-purchases">
                  <Wallet className="mr-2 h-4 w-4" />
                  Purchase History
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={onLogout}
                  className="text-destructive"
                  data-testid="button-logout"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button onClick={onLogin} data-testid="button-login">
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}