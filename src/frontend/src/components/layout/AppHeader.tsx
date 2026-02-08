import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../../hooks/useCurrentUserProfile';
import { useQueryClient } from '@tanstack/react-query';
import { Menu, User, LogOut, BookOpen, GraduationCap, Shield } from 'lucide-react';
import PlanBadge from '../plans/PlanBadge';
import LanguageToggle from './LanguageToggle';

export default function AppHeader() {
  const { clear } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  const getRoleIcon = () => {
    switch (userProfile?.role) {
      case 'teacher':
        return <BookOpen className="h-4 w-4" />;
      case 'student':
        return <GraduationCap className="h-4 w-4" />;
      case 'admin':
        return <Shield className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img src="/assets/generated/paktest-logo.dim_512x512.png" alt="PakTest" className="h-10 w-10" />
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold leading-tight">PakTest Generator</h1>
            <p className="text-xs text-muted-foreground">Pakistan Education Boards</p>
          </div>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <LanguageToggle />
          <PlanBadge />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5 text-sm font-medium flex items-center gap-2">
                {getRoleIcon()}
                <span className="capitalize">{userProfile?.role || 'User'}</span>
              </div>
              <DropdownMenuSeparator />

              {userProfile?.role === 'teacher' && (
                <>
                  <DropdownMenuItem onClick={() => navigate({ to: '/teacher' })}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Dashboard
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate({ to: '/teacher/saved-papers' })}>
                    <BookOpen className="mr-2 h-4 w-4" />
                    Saved Papers
                  </DropdownMenuItem>
                </>
              )}

              {userProfile?.role === 'student' && (
                <DropdownMenuItem onClick={() => navigate({ to: '/student' })}>
                  <GraduationCap className="mr-2 h-4 w-4" />
                  Dashboard
                </DropdownMenuItem>
              )}

              {userProfile?.role === 'admin' && (
                <DropdownMenuItem onClick={() => navigate({ to: '/admin' })}>
                  <Shield className="mr-2 h-4 w-4" />
                  Admin Portal
                </DropdownMenuItem>
              )}

              <DropdownMenuItem onClick={() => navigate({ to: '/profile' })}>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
