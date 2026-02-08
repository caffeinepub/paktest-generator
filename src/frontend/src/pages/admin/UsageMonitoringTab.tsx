import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetGeneratedPapersCount, useGetPracticeAttemptsCount } from '../../hooks/useQueries';
import { FileText, Users, TrendingUp } from 'lucide-react';

export default function UsageMonitoringTab() {
  const { data: papersCount = BigInt(0), isLoading: papersLoading } = useGetGeneratedPapersCount();
  const { data: attemptsCount = BigInt(0), isLoading: attemptsLoading } = useGetPracticeAttemptsCount();

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-primary" />
            Generated Papers
          </CardTitle>
          <CardDescription>Total papers created</CardDescription>
        </CardHeader>
        <CardContent>
          {papersLoading ? (
            <p className="text-2xl font-bold text-muted-foreground">Loading...</p>
          ) : (
            <p className="text-4xl font-bold">{papersCount.toString()}</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Users className="h-5 w-5 text-primary" />
            Practice Attempts
          </CardTitle>
          <CardDescription>Total student attempts</CardDescription>
        </CardHeader>
        <CardContent>
          {attemptsLoading ? (
            <p className="text-2xl font-bold text-muted-foreground">Loading...</p>
          ) : (
            <p className="text-4xl font-bold">{attemptsCount.toString()}</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingUp className="h-5 w-5 text-primary" />
            System Health
          </CardTitle>
          <CardDescription>Overall status</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-green-600">Active</p>
        </CardContent>
      </Card>
    </div>
  );
}
