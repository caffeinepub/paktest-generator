import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { useIsCallerAdmin } from '../../hooks/useCurrentUserProfile';
import { Shield, BookOpen, HelpCircle, BarChart3, Users } from 'lucide-react';
import SyllabusManagementTab from './SyllabusManagementTab';
import QuestionBankTab from './QuestionBankTab';
import UsageMonitoringTab from './UsageMonitoringTab';
import PlansUsersTab from './PlansUsersTab';

export default function AdminPortalPage() {
  const { data: isAdmin, isLoading } = useIsCallerAdmin();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Loading admin portal...</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <Card className="p-12 text-center">
        <Shield className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
        <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
        <p className="text-muted-foreground">You do not have permission to access the admin portal.</p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Shield className="h-8 w-8" />
          Admin Portal
        </h1>
        <p className="text-muted-foreground mt-1">Manage syllabus, questions, and monitor system usage</p>
      </div>

      <Tabs defaultValue="syllabus" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
          <TabsTrigger value="syllabus" className="gap-2">
            <BookOpen className="h-4 w-4" />
            <span className="hidden sm:inline">Syllabus</span>
          </TabsTrigger>
          <TabsTrigger value="questions" className="gap-2">
            <HelpCircle className="h-4 w-4" />
            <span className="hidden sm:inline">Questions</span>
          </TabsTrigger>
          <TabsTrigger value="usage" className="gap-2">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Usage</span>
          </TabsTrigger>
          <TabsTrigger value="plans" className="gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden sm:inline">Plans</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="syllabus">
          <SyllabusManagementTab />
        </TabsContent>

        <TabsContent value="questions">
          <QuestionBankTab />
        </TabsContent>

        <TabsContent value="usage">
          <UsageMonitoringTab />
        </TabsContent>

        <TabsContent value="plans">
          <PlansUsersTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
