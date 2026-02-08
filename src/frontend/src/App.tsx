import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useCurrentUserProfile';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AuthGate from './components/auth/AuthGate';
import RoleSelectDialog from './components/auth/RoleSelectDialog';
import AppShell from './components/layout/AppShell';
import TeacherDashboardPage from './pages/teacher/TeacherDashboardPage';
import SavedPapersPage from './pages/teacher/SavedPapersPage';
import PaperPreviewPage from './pages/teacher/PaperPreviewPage';
import StudentDashboardPage from './pages/student/StudentDashboardPage';
import PracticeTestPage from './pages/student/PracticeTestPage';
import PracticeResultsPage from './pages/student/PracticeResultsPage';
import AdminPortalPage from './pages/admin/AdminPortalPage';
import ProfilePage from './pages/ProfilePage';
import { LanguageProvider } from './context/LanguageContext';

function RootComponent() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    return <AuthGate />;
  }

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (showProfileSetup) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <RoleSelectDialog open={true} />
      </div>
    );
  }

  if (profileLoading || !isFetched) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <LanguageProvider>
      <AppShell>
        <Outlet />
      </AppShell>
    </LanguageProvider>
  );
}

const rootRoute = createRootRoute({
  component: RootComponent
});

function IndexComponent() {
  const { data: userProfile } = useGetCallerUserProfile();
  const navigate = useNavigate();

  if (userProfile?.role === 'teacher') {
    navigate({ to: '/teacher' });
  } else if (userProfile?.role === 'student') {
    navigate({ to: '/student' });
  } else if (userProfile?.role === 'admin') {
    navigate({ to: '/admin' });
  }

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Welcome to PakTest Generator</h1>
        <p className="text-muted-foreground">Redirecting to your dashboard...</p>
      </div>
    </div>
  );
}

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: IndexComponent
});

const teacherRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/teacher',
  component: TeacherDashboardPage
});

const savedPapersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/teacher/saved-papers',
  component: SavedPapersPage
});

const paperPreviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/teacher/preview/$paperId',
  component: PaperPreviewPage
});

const studentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student',
  component: StudentDashboardPage
});

const practiceTestRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student/practice/$testId',
  component: PracticeTestPage
});

const practiceResultsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/student/results/$resultId',
  component: PracticeResultsPage
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: AdminPortalPage
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: ProfilePage
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  teacherRoute,
  savedPapersRoute,
  paperPreviewRoute,
  studentRoute,
  practiceTestRoute,
  practiceResultsRoute,
  adminRoute,
  profileRoute
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
