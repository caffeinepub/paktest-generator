import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Crown, Building2, Users } from 'lucide-react';

export default function PlansUsersTab() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            User Plans Management
          </CardTitle>
          <CardDescription>View and manage user subscription plans</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 border rounded-lg">
              <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                <Users className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Free Users</p>
                <p className="text-sm text-muted-foreground">Basic access with limited features</p>
              </div>
              <p className="text-2xl font-bold">-</p>
            </div>

            <div className="flex items-center gap-3 p-4 border rounded-lg">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Crown className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Premium Users</p>
                <p className="text-sm text-muted-foreground">Full access to all features</p>
              </div>
              <p className="text-2xl font-bold">-</p>
            </div>

            <div className="flex items-center gap-3 p-4 border rounded-lg">
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium">School & Academy</p>
                <p className="text-sm text-muted-foreground">Institutional access</p>
              </div>
              <p className="text-2xl font-bold">-</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Plan Management</CardTitle>
          <CardDescription>User plan management features will be available here</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Admin can view user plans and manage subscriptions. Contact system administrator for plan upgrades and institutional
            access.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
