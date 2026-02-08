import { type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useGetCallerUserProfile } from '../../hooks/useCurrentUserProfile';
import { PlanType } from '../../backend';
import { Lock, Crown, Building2, Check } from 'lucide-react';

interface LockedFeatureProps {
  children: ReactNode;
  feature: string;
  requiredPlan?: 'premium' | 'school';
}

export default function LockedFeature({ children, feature, requiredPlan = 'premium' }: LockedFeatureProps) {
  const { data: userProfile } = useGetCallerUserProfile();

  const hasAccess =
    userProfile?.planType === PlanType.premium ||
    userProfile?.planType === PlanType.school;

  if (hasAccess) {
    return <>{children}</>;
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div className="relative">
          <div className="pointer-events-none opacity-50">{children}</div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock className="h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Crown className="h-5 w-5 text-primary" />
            Upgrade to {requiredPlan === 'school' ? 'School' : 'Premium'}
          </DialogTitle>
          <DialogDescription>Unlock {feature} and more premium features</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Full Syllabus Access</p>
                <p className="text-sm text-muted-foreground">All boards, classes, and subjects</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">PDF Downloads</p>
                <p className="text-sm text-muted-foreground">Export papers in professional format</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">Past Paper Patterns</p>
                <p className="text-sm text-muted-foreground">Access board exam patterns</p>
              </div>
            </div>
            {requiredPlan === 'school' && (
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium">School & Academy Plans</p>
                  <p className="text-sm text-muted-foreground">Bulk access for institutions</p>
                </div>
              </div>
            )}
          </div>

          <Button className="w-full" size="lg">
            Upgrade Now
          </Button>

          <p className="text-xs text-center text-muted-foreground">
            Contact us for school and academy pricing
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
